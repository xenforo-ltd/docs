---
title: Create an importer
description: Write an importer that moves data from another platform into XenForo in steps, and register it with `import_importer_classes`.
type: how-to
covers:
  - extension-point:XF:importer
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An importer is a class that reads another platform's database and writes its members and content into XenForo, one step for each kind of data. As an add-on developer, write one to move a community from software that the official XenForo Importers add-on doesn't support. [The import system](../../concepts/systems/import-system.md) explains what happens while it runs.

## Before you start

- Use a development board that you can restore, and [back it up](../../../manual/installing/back-up-and-move/back-up.md). An import can't be removed afterward, and you'll run yours many times.
- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Put a copy of the old platform's database where your board can reach it.
- To run the importer, you need to be an administrator with the **Import data** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

The example imports from a made-up platform called Old Forum. Its `members` table has the columns `id`, `name`, `email`, `joined`, `password_hash` and `salt`. Its `wall_posts` table, which becomes XenForo's profile posts, has `id`, `wall_member_id`, `author_id`, `posted` and `message`. Dates are Unix timestamps.

## Steps

### Write the importer class

Create `src/addons/Demo/Example/Import/Importer/OldForum.php`. Importers must be in the `Import\Importer` namespace of your add-on:

```php
<?php

namespace Demo\Example\Import\Importer;

use XF\Db\Exception;
use XF\Db\Mysqli\Adapter;
use XF\Import\Data\ProfilePost;
use XF\Import\Data\User;
use XF\Import\Importer\AbstractForumImporter;
use XF\Import\StepState;
use XF\Timer;

class OldForum extends AbstractForumImporter
{
    /**
     * @var Adapter
     */
    protected $sourceDb;

    public static function getListInfo()
    {
        return [
            'target' => 'XenForo',
            'source' => 'Old Forum 1.x',
        ];
    }

    protected function getBaseConfigDefault()
    {
        return [
            'db' => [
                'host' => '',
                'username' => '',
                'password' => '',
                'dbname' => '',
                'port' => 3306,
            ],
        ];
    }

    public function renderBaseConfigOptions(array $vars)
    {
        return $this->app->templater()->renderTemplate('admin:demo_example_import_config', $vars);
    }

    public function validateBaseConfig(array &$baseConfig, array &$errors)
    {
        $config = array_replace_recursive($this->getBaseConfigDefault(), $baseConfig);

        try
        {
            $db = new Adapter($config['db'], true);
            $db->fetchOne('SELECT id FROM members LIMIT 1');
        }
        catch (Exception $e)
        {
            $errors[] = \XF::phrase('source_database_connection_details_not_correct_x', [
                'message' => $e->getMessage(),
            ]);
        }

        return !$errors;
    }

    protected function getStepConfigDefault()
    {
        return [];
    }

    public function renderStepConfigOptions(array $vars)
    {
        return '';
    }

    public function validateStepConfig(array $steps, array &$stepConfig, array &$errors)
    {
        return true;
    }

    protected function doInitializeSource()
    {
        $this->sourceDb = new Adapter($this->baseConfig['db'], true);
    }

    public function getSteps()
    {
        return [
            'users' => [
                'title' => \XF::phrase('users'),
            ],
            'profilePosts' => [
                'title' => \XF::phrase('profile_posts'),
                'depends' => ['users'],
            ],
        ];
    }

    // Add the step methods here
}
```

- **`getListInfo()`** names the importer in the list that an administrator chooses from. Add `'beta' => true` to mark it as beta.
- **The base config** is the connection details, and anything else the whole import needs, such as the path of the old attachments folder.
- **The step config** holds settings for single steps. This importer has none.
- **`getSteps()`** lists the steps in the order they run. When an administrator selects a step, XenForo also selects the steps in its `depends`. To make a step always bring a later one with it, such as threads and their posts, name the later one in `force`.

`AbstractForumImporter` supplies the remaining methods. It decides whether [old IDs can be kept](../../../manual/official-add-ons/importers/content-ids.md), and lists the [jobs](../jobs-and-commands/create-a-job.md) that rebuild counts and permissions at the end.

### Add the configuration form

[Create an admin template](../templates/add-a-template.md) named `demo_example_import_config`. XenForo has macros for the database fields, so the template only needs these:

```html
<xf:macro id="import_config_macros::db_host" />
<xf:macro id="import_config_macros::db_port" />
<xf:macro id="import_config_macros::db_username" />
<xf:macro id="import_config_macros::db_password" />
<xf:macro id="import_config_macros::db_dbname" />
```

To add a field of your own, name it `config[<key>]`, and add the key to `getBaseConfigDefault()`.

### Add the step methods

XenForo calls `step` followed by the step's ID, again and again, until the step is complete. Each call has about eight seconds, so read a batch, stop when the time is up, and record the last ID in `$state->startAfter`. For each old row, `newHandler()` creates a data object, which you fill in and save to write one row to XenForo:

```php
public function getStepEndUsers()
{
    return $this->sourceDb->fetchOne('SELECT MAX(id) FROM members') ?: 0;
}

public function stepUsers(StepState $state, array $stepConfig, $maxTime)
{
    $timer = new Timer($maxTime);

    $members = $this->sourceDb->fetchAllKeyed('
        SELECT *
        FROM members
        WHERE id > ? AND id <= ?
        ORDER BY id
        LIMIT 500
    ', 'id', [$state->startAfter, $state->end]);
    if (!$members)
    {
        return $state->complete();
    }

    foreach ($members AS $oldId => $member)
    {
        $state->startAfter = $oldId;

        $import = $this->newHandler(User::class);
        $import->username = $member['name'];
        $import->email = $member['email'];
        $import->register_date = $member['joined'];
        $import->user_group_id = \XF\Entity\User::GROUP_REG;
        $import->setPasswordData('XF:NoPassword', []);

        if ($this->importUser($oldId, $import, $stepConfig))
        {
            $state->imported++;
        }

        if ($timer->limitExceeded())
        {
            break;
        }
    }

    return $state->resumeIfNeeded();
}
```

`complete()` ends the step. `resumeIfNeeded()` ends it if `startAfter` has reached `end`. Otherwise, XenForo calls the method again.

`getStepEndUsers()` is optional. It provides the last ID, which XenForo uses to show progress and to split the step between processes on the command line. That only works if the query stays between `startAfter` and `end`, as this one does. Without the method, `$state->end` is `null`, and this query finds nothing.

`importUser()` handles a [username or email address that's already in use](../../../manual/official-add-ons/importers/imported-users-and-passwords.md). Every member needs password data, or the import stops with an error. With `XF:NoPassword`, members have to reset their password. To let them keep the old one, [add a password authentication scheme](./add-an-authentication-scheme.md).

The second step has to turn old member IDs into new ones, which `lookupId()` does from the import log:

```php
public function getStepEndProfilePosts()
{
    return $this->sourceDb->fetchOne('SELECT MAX(id) FROM wall_posts') ?: 0;
}

public function stepProfilePosts(StepState $state, array $stepConfig, $maxTime)
{
    $timer = new Timer($maxTime);

    $posts = $this->sourceDb->fetchAllKeyed('
        SELECT wall_posts.*, members.name
        FROM wall_posts
        LEFT JOIN members ON (members.id = wall_posts.author_id)
        WHERE wall_posts.id > ? AND wall_posts.id <= ?
        ORDER BY wall_posts.id
        LIMIT 500
    ', 'id', [$state->startAfter, $state->end]);
    if (!$posts)
    {
        return $state->complete();
    }

    // load all the IDs in one query, so that lookupId() doesn't need one each
    $this->lookup('user', array_merge(
        array_column($posts, 'wall_member_id'),
        array_column($posts, 'author_id')
    ));

    foreach ($posts AS $oldId => $post)
    {
        $state->startAfter = $oldId;

        $profileUserId = $this->lookupId('user', $post['wall_member_id']);
        if ($profileUserId)
        {
            $import = $this->newHandler(ProfilePost::class);
            $import->profile_user_id = $profileUserId;
            $import->user_id = $this->lookupId('user', $post['author_id'], 0);
            $import->username = $post['name'];
            $import->post_date = $post['posted'];
            $import->message = $post['message'];

            if ($import->save($oldId))
            {
                $state->imported++;
            }
        }

        if ($timer->limitExceeded())
        {
            break;
        }
    }

    return $state->resumeIfNeeded();
}
```

`save($oldId)` writes the row and logs its new ID. If the log already has that old ID, it does nothing, so a step can safely repeat rows after an interruption.

Write the other steps in the same way, with the classes in `src/XF/Import/Data`, such as `Forum`, `Thread` and `Post`. A small table doesn't need batches: import every row, then return `$state->complete()`. Messages must be [BB code](../../../manual/concepts/content/bb-code.md), XenForo's formatting markup, so convert other markup first. `\XF\Html\Renderer\BbCode::renderFromHtml()` converts HTML.

### Register the importer

Add a [listener](../extending/listen-to-a-code-event.md) for the `import_importer_classes` event, with this method:

```php
public static function importImporterClasses(
    \XF\SubContainer\Import $container,
    \XF\Container $parentContainer,
    array &$importers
): void
{
    $importers = array_merge(
        $importers,
        \XF\Import\Manager::getImporterShortNamesForType('Demo/Example')
    );
}
```

It registers every class in your `Import/Importer` folder, except those whose names start with `Abstract` or end with `Interface`.

## Check that it worked

1. Go to **Tools > Data maintenance > Import data**. **Old Forum 1.x** is in the list.
2. [Run the import](../../../manual/official-add-ons/importers/run-an-import.md). If a step throws an error, fix your code, then [resume the import](../../../manual/official-add-ons/importers/resume-or-restart-an-import.md).
3. On the **Finalize import** page, compare **Import totals** with the old tables.
4. [Finalize the import](../../../manual/official-add-ons/importers/finalize-an-import.md).
5. Open an imported member's profile.

## Undo the change

[Restore the backup](../../../manual/installing/back-up-and-move/restore.md) to remove imported data. To remove the importer, delete its class, its template and the listener.

## Related

- [Import an add-on's data](./import-add-on-data.md): a second importer for your add-on's content
- [Add-on, entity and user code events](../../reference/code-events/add-ons-entities-and-users.md): the arguments of `import_importer_classes`
