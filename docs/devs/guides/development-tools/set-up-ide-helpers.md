---
title: Set up IDE helpers
description: Generate type hints for entities, a PhpStorm metadata file and an options stub, and check that XenForo's own classes load with `xf-dev:class-lint`.
type: how-to
covers:
  - extension-point:XF:ide-helpers
replaces:
  - /devs/appendix/vscode
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

XenForo works out many types while it runs, so a code editor can't see them: which columns an [entity](../../concepts/data/entities-finders-repositories.md) has, or what type an [option](../../../manual/concepts/board/options.md) is. These commands write that information down, so your editor can complete names and warn you about mistakes. They're for [add-on](../../../manual/concepts/board/add-ons.md) developers, in any editor that reads PHPDoc comments, such as Visual Studio Code with a PHP extension. One of them is only for PhpStorm.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- Open the board's root directory, where `cmd.php` is, as the project in your editor, not only your add-on's folder. Your editor then finds XenForo's own classes.
- Commit your entity classes to version control. Adding type hints replaces the whole comment above each class, including anything you wrote there.

## Steps

Run the commands in the board's root directory. The examples use the add-on ID `Demo/Example`.

### Add type hints to your entities

1. Run the command with your add-on's ID:

   ```bash
   php cmd.php xf-dev:entity-class-properties Demo/Example
   ```

   For one entity, use its [short name](../../concepts/architecture/class-names.md) (the add-on's namespace, a colon and the class), with a backslash and in quotation marks:

   ```bash
   php cmd.php xf-dev:entity-class-properties 'Demo\Example:Category'
   ```

The comment lists the entity's columns, getters and relations:

```php
/**
 * COLUMNS
 * @property int|null $category_id
 * @property string $title
 *
 * RELATIONS
 * @property-read \XF\Entity\User|null $User
 */
class Category extends Entity
```

Run it again whenever you change the entity's structure. A getter's type comes from its method's `@return` comment or return type, and is `mixed` if it has neither. Columns that an add-on adds to another add-on's entity aren't included.

### Add type hints for options

:::warning[Unconfirmed]
Whether code editors suggest option names from this file hasn't been confirmed. Many read only `.php` files as PHP, and this one ends in `.stub`.
:::

This writes a file that describes each option as a property of `XF\Options`, the class that `\XF::options()` returns:

```bash
php cmd.php xf-dev:generate-options-stub --addon=XF --addon=Demo/Example
```

The file is `Options.stub`, in the board's root directory. To use another name or place, add the path to the end of the command. Without `--addon`, it has only XenForo's own options.

The file is for tools to read, so never include it in your code. If you use PHPStan, add it to `stubFiles` in your PHPStan configuration.

### Add class hints for PhpStorm

PhpStorm can read a file that says which class a method returns for a short name, such as `\XF::app()->find('Demo\Example:Category', 1)`. Generate it, and again after you add classes:

```bash
php cmd.php xf-dev:generate-phpstorm-meta
```

This writes `.phpstorm.meta.php` in the board's root directory, covering XenForo and every add-on on the board.

You need this only for code that uses short names. When you pass a class name instead, such as `\XF::repository(CategoryRepository::class)`, XenForo's own comments already give your editor the type.

### Check that XenForo's classes load

This loads every class in `src/XF`:

```bash
php cmd.php xf-dev:class-lint
```

If they all load, it prints nothing. If one conflicts with its parent class or can't be loaded, PHP's error names the file. It doesn't check add-ons, so use it when you change PHP version or edit XenForo's files, not to test your own classes.

## Check that it worked

In a PHP file in your add-on, type a variable that holds one of your entities, followed by `->`. Your editor should suggest the entity's columns, with their types. If it doesn't, have it index the project again.

## Undo the change

Delete `Options.stub` and `.phpstorm.meta.php`. Restore the entity classes from version control.

## Related

- [Create an entity](../data/create-an-entity.md)
- [Create a finder](../data/create-a-finder.md): `xf-dev:generate-finders` writes finder classes with type hints for your entities
- [Debug an add-on](./debug-an-add-on.md)
- [Other xf-dev commands](../../reference/commands/xf-dev/other.md)
