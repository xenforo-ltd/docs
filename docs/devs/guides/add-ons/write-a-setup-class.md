---
title: Write a Setup class
description: Split an add-on's install, upgrade and uninstall work into numbered steps with the step runner traits, and run a single step from the command line.
type: how-to
covers:
  - extension-point:XF:setup-class
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A Setup class holds the code that XenForo runs when an administrator installs, upgrades or uninstalls your [add-on](../../../manual/concepts/board/add-ons.md). As an add-on developer, write one when your add-on creates database tables, adds columns to XenForo's tables, or needs starting data. You don't need one for options, permissions, templates, phrases and other data in your [development output](../../concepts/add-ons/development-output.md): XenForo adds and removes those itself.

## Before you start

- [Create an add-on](./create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Use a development board. Setup steps change its database, and uninstall steps delete data.

## Steps

### Create the class

`xf-addon:create` can create this file for you. Otherwise, create `Setup.php` in your add-on's folder:

```php
<?php

namespace Demo\Example;

use XF\AddOn\AbstractSetup;
use XF\AddOn\StepRunnerInstallTrait;
use XF\AddOn\StepRunnerUninstallTrait;
use XF\AddOn\StepRunnerUpgradeTrait;
use XF\Db\Schema\Alter;
use XF\Db\Schema\Create;

class Setup extends AbstractSetup
{
    use StepRunnerInstallTrait;
    use StepRunnerUpgradeTrait;
    use StepRunnerUninstallTrait;
}
```

The three traits run your methods in order, by the numbers in their names. Number steps from 1 with no gaps, because XenForo skips the steps after a missing number. If another guide shows a step whose number your class already uses, give it the next free number.

Make one change in each step. If a step fails, installing or upgrading again starts from that step, and doesn't repeat the ones before it.

### Add install steps

Name them `installStep1()`, `installStep2()` and so on. A new install runs only these, never the upgrade steps, so they must always create the latest version of your tables.

```php
public function installStep1()
{
    $this->schemaManager()->createTable('demo_category', function (Create $table)
    {
        $table->addColumn('category_id', 'int')->autoIncrement();
        $table->addColumn('title', 'varchar', 100);
        $table->addColumn('item_count', 'int')->setDefault(0);
    });
}
```

[Create and alter database tables](./create-database-tables.md) covers the column types and indexes.

### Add upgrade steps

Put the [version ID](../../concepts/add-ons/add-on-lifecycle.md) that needs the change in the name: `upgrade<version ID>Step<number>()`. If version 1.1.0 (`1010070`) added the `item_count` column:

```php
public function upgrade1010070Step1()
{
    $this->schemaManager()->alterTable('demo_category', function (Alter $table)
    {
        $table->addColumn('item_count', 'int')->setDefault(0);
    });
}
```

XenForo runs the steps of every version above the installed one, lowest first. Each version's steps start again from 1.

### Add uninstall steps

Remove everything your other steps created:

```php
public function uninstallStep1()
{
    $this->schemaManager()->dropTable('demo_category');
}
```

If your add-on has its own [content types](../../concepts/data/content-types.md), also call `$this->uninstallContentTypeData(['demo_item'])`. It removes their alerts, reactions, reports and similar records. An uninstall that failed starts again from step 1, so each step must be safe to run twice.

### Split a slow step into batches

In the admin control panel, each step runs in its own web request, which can time out on a large board. Return an array to have XenForo run the same step again, with that array in `$stepParams`. Return nothing when the step is done.

```php
public function upgrade1020070Step1(array $stepParams)
{
    $position = $stepParams['position'] ?? 0;

    $db = $this->db();
    $ids = $db->fetchAllColumn($db->limit(
        'SELECT category_id FROM demo_category WHERE category_id > ? ORDER BY category_id',
        500
    ), $position);
    if (!$ids)
    {
        return null;
    }

    // Update the rows with these IDs here

    return ['position' => end($ids)];
}
```

### Run code after the add-on's data is imported

Install and upgrade steps run before XenForo imports the add-on's options, permissions, phrases and other data. While they run, your [class extensions](../../concepts/architecture/class-extensions.md) and [code event listeners](../../concepts/architecture/code-events.md) are off. For work that needs any of these, override a method that runs afterward:

| Method | Runs after |
| --- | --- |
| `postInstall(array &$stateChanges)` | An install |
| `postUpgrade($previousVersion, array &$stateChanges)` | An upgrade. `$previousVersion` is the version ID the board had before |
| `postRebuild()` | A rebuild |
| `onActiveChange($newActive, array &$jobList)` | The add-on is enabled or disabled |

For slow work in these methods, start a [job](../../concepts/data/job-queue.md).

## Run a step on your development board

Your add-on is already installed on the board you created it on, so run each new step yourself as you write it. Give the add-on ID, then the version ID for an upgrade step, then the step number. In the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-addon:install-step Demo/Example 1
php cmd.php xf-addon:upgrade-step Demo/Example 1010070 1
```

The output is `Running Setup class method installStep1()... done.`, and the same for the upgrade step.

## Check that it worked

Test the whole process on a development board before you release. Use the command line: in [development mode](../../concepts/add-ons/development-mode.md) it installs the add-on from your development output, while the admin control panel installs it from the XML files you last [exported](./build-a-release.md).

:::danger
Uninstalling deletes your add-on's tables and settings from this board. This can't be undone.
:::

1. Uninstall the add-on, then install it again. Enter `y` when asked to confirm.

   ```bash
   php cmd.php xf:addon-uninstall Demo/Example
   php cmd.php xf:addon-install Demo/Example
   ```

   Both finish without an error, and the database has your tables again.

2. To test an upgrade, start with the old version installed. Raise `version_id` and `version_string` in [`addon.json`](./addon-json.md) by hand, because the commands that sync or bump the version skip your upgrade steps. Then run:

   ```bash
   php cmd.php xf:addon-upgrade Demo/Example
   ```

   Confirm the upgrade. The output shows `Complete.` even if XenForo found no step to run, so check that the change is in the database.

## Undo the change

To reverse one install step on your development board, run the uninstall step that matches it.

:::danger
An uninstall step deletes the tables or columns it names, with everything in them. This can't be undone.
:::

```bash
php cmd.php xf-addon:uninstall-step Demo/Example 1
```

## Related

- [Create and alter database tables](./create-database-tables.md)
- [Declare add-on requirements](./declare-requirements.md): the Setup class can also check the board before an install
- [Add a permission](../options-and-permissions/add-a-permission.md): grant it to user groups in `postInstall()`
- [xf-addon commands](../../reference/commands/xf-addon.md)
- [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)
