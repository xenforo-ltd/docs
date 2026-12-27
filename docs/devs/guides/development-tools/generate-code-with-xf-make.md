---
title: Generate code with xf-make
description: Scaffold classes and add-on data such as entities, controllers, routes, options and phrases with the `xf-make` commands, and customize their stubs.
type: how-to
covers:
  - extension-point:XF:xf-make-commands
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The `xf-make` commands create the parts of an [add-on](../../../manual/concepts/board/add-ons.md) for you: PHP classes such as [entities](../../concepts/data/entities-finders-repositories.md) and controllers, and add-on data such as [routes](../../concepts/architecture/routing.md), [options](../../../manual/concepts/board/options.md) and [phrases](../../../manual/concepts/styles-and-languages/phrases.md). As an add-on developer, use them instead of copying files or filling in forms. Add-on data goes into the database and the add-on's [development output](../../concepts/add-ons/development-output.md) at the same time.

## Before you start

- To replace something that exists with `--force`, commit your add-on to version control first.
- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an add-on](../add-ons/create-an-add-on.md), and install it. The examples use the add-on ID `Demo/Example`.

## Steps

Run the commands in the board's root directory, where `cmd.php` is.

### Create something

1. List the commands:

   ```bash
   php cmd.php list xf-make
   ```

2. Read the options of the one you need:

   ```bash
   php cmd.php xf-make:entity --help
   ```

3. Run it. Put the add-on ID and a colon before the name, or use `--addon`. This creates an entity, with a finder and a repository:

   ```bash
   php cmd.php xf-make:entity Demo/Example:Category --table=demo_category --all
   ```

   It writes `Entity/Category.php`, `Finder/CategoryFinder.php` and `Repository/CategoryRepository.php` in `src/addons/Demo/Example`, and lists each one.

4. Replace the placeholder code with your own. In a new entity, for example, change the columns. The command doesn't create the database table: see [Create and alter database tables](../add-ons/create-database-tables.md).

If you leave out something the command needs, it asks for it. In a script, pass every value, and add `--no-interaction` so that it stops instead of waiting for an answer.

### Create related parts together

Some commands also create what goes with the item, such as a [template](../../../manual/concepts/styles-and-languages/templates.md), a [navigation entry](../../../manual/concepts/board/public-navigation.md), an [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md), a [style property](../../../manual/concepts/styles-and-languages/style-properties.md) or an [API scope](../api-and-webhooks/add-an-api-scope.md):

| Command | What else it can create |
| --- | --- |
| `xf-make:entity` | A finder with `--finder`, a repository with `--repository`, or both with `--all` |
| `xf-make:route` | A controller, and a template for a public or admin route, unless you add `--no-controller`. A navigation entry for a public or admin route with `--navigation-title`. An admin permission for an admin route with `--admin-permission` |
| `xf-make:controller` | An admin permission for an admin controller with `--admin-permission`. An API controller also gets a read scope |
| `xf-make:option` | The option group, with `--group-title` |
| `xf-make:permission` | The interface group, with `--create-interface-group` |
| `xf-make:style-property` | The style property group, with `--group-title` |

For example, this creates a public route, its controller and the template `demo_category_index`:

```bash
php cmd.php xf-make:route Demo/Example:demo-categories --controller=DemoCategoryController
```

### Replace something that exists

A command stops if the item already exists. An item that belongs to another add-on is never replaced.

:::danger
For a class such as an entity, `--force` overwrites the whole file, including the code you added. Commit your work first.
:::

To replace an item of your own add-on, run the command again with `--force` added.

### Change the code the commands write

Each class is written from a stub: a text file with placeholders such as `{{ namespace }}` and `{{ class }}`. Your add-on can have its own versions, for example to add a license comment to every class.

1. List the stubs and their placeholders:

   ```bash
   php cmd.php xf-make:stub-publish --list
   ```

2. Copy one into your add-on:

   ```bash
   php cmd.php xf-make:stub-publish entity --addon=Demo/Example
   ```

   This writes `src/addons/Demo/Example/_stubs/entity.stub`. To copy them all, use `--all` instead of a name.

3. Edit the copy, and keep the placeholders you need. From then on, `xf-make` uses it for this add-on.

The `_stubs` folder isn't included when you build a release.

## Check that it worked

Each command prints a success message. Check the new files in version control: a class is in the add-on's folder, and add-on data is in its `_output` folder. You don't need to import anything.

## Undo the change

- **A class:** delete its file. If `--force` replaced it, restore the file from version control.
- **Add-on data**, such as a route or a phrase: delete it in the admin control panel, which also deletes its file in `_output`. If `--force` replaced it, restore its files in `_output` from version control, then [import them](./import-and-export-development-output.md). Routes, for example, are at **Development > Navigation > Routes**. For the others, see [Development pages in the admin control panel](../../reference/admin-control-panel-pages.md).
- **A stub:** delete it from `_stubs` to go back to XenForo's version.

## Related

- [xf-make commands](../../reference/commands/xf-make.md): every command, with its arguments and options
- [Create an entity](../data/create-an-entity.md)
- [Add a public page](../controllers-and-routes/add-a-public-page.md)
- [Import and export development output](./import-and-export-development-output.md): for files you edit by hand
