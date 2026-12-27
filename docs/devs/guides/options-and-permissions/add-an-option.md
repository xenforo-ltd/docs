---
title: Add an option
description: Define a board-wide setting with a data type, edit format and default value, and read it in code with `\XF::options()`.
type: how-to
covers:
  - extension-point:XF:option
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An [option](../../../manual/concepts/board/options.md) is a board-wide setting that administrators change under **Setup > Options** in the admin control panel. Add one when your add-on needs a setting that's the same for everyone, such as how many items to list on a page. You need to be an add-on developer working on a board in [development mode](../../concepts/add-ons/development-mode.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Choose the option group the option belongs to. To give your options their own page, [add an option group](./add-an-option-group.md) first. The examples use a group with the ID `demoExample`.
- To use the admin control panel, you need the **Manage options** admin permission.

## Steps

Choose the edit format and data type from the [table below](#edit-formats-and-data-types), then add the option in the admin control panel or from the command line.

### In the admin control panel

1. Go to **Setup > Options** and select your option group.
2. Select **Add option**.
3. In **Option ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demoExampleItemsPerPage`. IDs are shared by every add-on on the board, so start yours with something unique.
4. In **Add-on**, select your add-on.
5. Enter a **Title** and an **Explanation**, which administrators see beside the option.
6. Choose an **Edit format**, and enter its **Format parameters**, one per line.
7. Choose a **Data type**, and enter a **Default value**. For an array, enter the default as JSON, such as `{"enabled":"1","days":"7"}`.
8. For an array, list its keys in **Array sub-options**, one per line. A line containing only `*` allows any key.
9. Under **Display in groups**, select at least one group, and enter the option's position in it. XenForo draws a line between options each time the position reaches another multiple of 100.
10. To hide the option from administrators who haven't chosen to [show advanced options](../../../manual/running/system/admin-control-panel/show-advanced-options.md), select **Show in advanced mode only**.
11. Select **Save**.

### From the command line

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:option Demo/Example:demoExampleItemsPerPage \
  --title="Items per page" \
  --explain="How many items to list on each page." \
  --type=positive_integer --format=spinbox --format-params="min=1" \
  --default=20 --group=demoExample --group-order=10
```

To pass several format parameters, put each on its own line inside the quotes.

The output ends with `Option 'demoExampleItemsPerPage' created successfully.`

## Read the value

XenForo returns the value in the option's data type. The second part of this example reads an array option, `demoExampleLimit`, that has the sub-options `enabled` and `days`:

```php
$perPage = \XF::options()->demoExampleItemsPerPage;

// An array option with the sub-options "enabled" and "days"
$limit = \XF::options()->demoExampleLimit;
$days = $limit['enabled'] ? $limit['days'] : 0;
```

In a [template](../../../manual/concepts/styles-and-languages/template-syntax.md), use `$xf.options`:

```html
<xf:if is="$xf.options.demoExampleItemsPerPage > 50">...</xf:if>
```

## Edit formats and data types

The edit format is the control the administrator sees. The data type is what's stored.

| Edit format | Command-line value | Data type | Format parameters |
| --- | --- | --- | --- |
| **Text box** | `textbox` | Any except **Array** | Optional: `rows=4` for a box with several lines |
| **Number box** | `spinbox` | A number type | Optional: `min`, `max`, `step`, `units` |
| **On/off check box** | `onoff` | **Boolean** | None |
| **On/off check box with text box** | `onofftextbox` | **Array** | `onoff` and `value`: the sub-options that hold the check box and the text. Optional: `type=spinbox` or `type=textarea` |
| **Radio buttons** | `radio` | Any except **Array** | `value=Label` for each choice |
| **Select menu** | `select` | Any except **Array** | `value=Label` for each choice |
| **Check boxes** | `checkbox` | **Array** | `key=Label` for each check box. List each key as a sub-option |
| **Username input** | `username` | **String** for a username, **Integer** for a user ID, **Array** for several user IDs | None |
| **Named template** | `template` | Any | A template name: see [Write option callbacks](./write-option-callbacks.md) |
| **PHP callback** | `callback` | Any | A class and method: see [Write option callbacks](./write-option-callbacks.md) |

A label can be a [phrase](../../../manual/concepts/styles-and-languages/phrases.md), so that it can be translated. For example, this gives the choice with the value `list` a translated label: `list={{ phrase('demo_example_list') }}`.

The number types are **Integer**, **Unsigned integer** (0 or more), **Positive integer** (1 or more), **Numeric** (decimals allowed) and **Unsigned numeric**. XenForo raises a value that's below the type's minimum to that minimum.

## Check that it worked

Go to **Setup > Options** and select the group. The option is listed with its default value. Change it, select **Save**, and confirm that your code reads the new value.

Changing **Default value** later doesn't change the stored value on boards that already have the option.

## Undo the change

Remove the code that reads the option first.

:::danger
Deleting an option also deletes the value set for it. This can't be undone.
:::

Go to **Setup > Options**, select the group, select **Edit** beside the option, then select **Delete** and confirm.

## Related

- [Add an option group](./add-an-option-group.md)
- [Write option callbacks](./write-option-callbacks.md): custom controls and validation
- [Change an option](../../../manual/running/system/admin-control-panel/change-an-option.md): what administrators do with it
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:option`
- [Set up IDE helpers](../development-tools/set-up-ide-helpers.md)
