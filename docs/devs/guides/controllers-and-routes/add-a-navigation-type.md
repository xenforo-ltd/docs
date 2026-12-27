---
title: Add a navigation type
description: Write and register a handler that gives administrators another choice, with its own fields, when they add an entry to the public navigation.
type: how-to
covers:
  - extension-point:XF:navigation-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Every entry in the [public navigation](../../../manual/concepts/board/public-navigation.md) has a type: **Basic**, **Node** or **Callback**. As an add-on developer, add a type of your own when administrators should be able to add your kind of link themselves. The example adds a **Category** type, which links to a category that the administrator picks from a menu.

If your add-on needs only one or two fixed links, [ship navigation entries](./add-a-navigation-entry.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- [Add a public page](./add-a-public-page.md) to link to. The examples use the entity `Demo\Example:Category`, with a [`canView()` method](../options-and-permissions/add-content-permissions.md), and the route prefix `demo-categories`.
- To test the type, you need the **Manage navigation** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Write the handler

Create `src/addons/Demo/Example/Navigation/CategoryType.php`:

```php
<?php

namespace Demo\Example\Navigation;

use Demo\Example\Entity\Category;
use XF\Entity\Navigation;
use XF\Navigation\AbstractType;
use XF\Navigation\CompiledEntry;
use XF\Navigation\Compiler;

class CategoryType extends AbstractType
{
    public function getTitle()
    {
        return \XF::phrase('demo_example_category');
    }

    protected function getExtraEditParams(Navigation $nav, array $config)
    {
        return [
            'categories' => \XF::finder(Category::class)->order('title')->fetch(),
        ];
    }

    public function validateConfigInput(Navigation $nav, array $config, Compiler $compiler, &$error = null, &$errorField = null)
    {
        $input = \XF::app()->inputFilterer()->filterArray($config, [
            'category_id' => 'uint',
        ]);

        if (!\XF::em()->find(Category::class, $input['category_id']))
        {
            $error = \XF::phrase('demo_example_please_select_valid_category');
            $errorField = 'category_id';
            return false;
        }

        return $input;
    }

    public function compileCode(Navigation $nav, Compiler $compiler)
    {
        $callback = '[' . $compiler->getStringCode('\\' . self::class) . ", 'getEntry']";
        $categoryId = (int) $nav->type_config['category_id'];
        $title = '\XF::phrase(' . $compiler->getStringCode($nav->getPhraseName()) . ')';

        return new CompiledEntry(
            $nav->navigation_id,
            "is_callable($callback) ? call_user_func($callback, $categoryId, $title) : null"
        );
    }

    public static function getEntry($categoryId, $title)
    {
        if (!\XF::isAddOnActive('Demo/Example'))
        {
            return null;
        }

        $category = \XF::em()->find(Category::class, $categoryId);
        if (!$category || !$category->canView())
        {
            return null;
        }

        return [
            'title' => $title,
            'href' => \XF::app()->router('public')->buildLink('demo-categories', $category),
            'attributes' => [],
        ];
    }
}
```

- `validateConfigInput()` checks what the administrator entered, and returns the settings to save.
- `compileCode()` returns PHP code as text. XenForo saves it with the entry and runs it on every page that shows the navigation. Put only values you have made safe in it: here, an integer and strings from `getStringCode()`.
- `getEntry()` is this example's own method, which the compiled code calls. It returns the link, or `null` to hide the entry. Entries that administrators added stay when the add-on is disabled or uninstalled. The `isAddOnActive()` check hides them, and the `is_callable()` check does the same if the add-on's files are removed.

### Add the form fields

[Add a template](../templates/add-a-template.md) of the type `admin`, named `navigation_edit_type_` and then the type's ID. Here that's `navigation_edit_type_demo_category`:

```html
<xf:selectrow name="{$formPrefix}[category_id]" value="{$config.category_id}"
    label="{{ phrase('demo_example_category') }}">

    <xf:option value="0">&nbsp;</xf:option>
    <xf:foreach loop="$categories" value="$category">
        <xf:option value="{$category.category_id}">{$category.title}</xf:option>
    </xf:foreach>
</xf:selectrow>
```

Every field name starts with `{$formPrefix}`. Then [add the phrases](../templates/add-a-phrase.md) `demo_example_category` and `demo_example_please_select_valid_category`.

### Register the type

Types are rows in the `xf_navigation_type` table, and have no form or command. Add these steps to your Setup class, with the next free step numbers:

```php
public function installStep2()
{
    $this->db()->insert('xf_navigation_type', [
        'navigation_type_id' => 'demo_category',
        'handler_class' => 'Demo\Example:CategoryType',
        'display_order' => 200,
    ], false, 'handler_class = VALUES(handler_class)');
}

public function uninstallStep2()
{
    $this->db()->delete('xf_navigation_type', 'navigation_type_id = ?', 'demo_category');
}
```

`Demo\Example:CategoryType` is the handler's [short class name](../../concepts/architecture/class-names.md). The ID can have up to 25 characters. The display order places the type in the list: **Basic** is 10, **Node** is 100 and **Callback** is 1000.

If your add-on is already installed anywhere, also call `installStep2()` from an upgrade step. [Run the step](../add-ons/write-a-setup-class.md) on your development board.

### Rebuild entries when the code changes

An entry keeps the code it was saved with. If a later version of your add-on changes `compileCode()`, rebuild the entries in the Setup class:

```php
public function postUpgrade($previousVersion, array &$stateChanges)
{
    \XF::repository(\XF\Repository\NavigationRepository::class)->rebuildNavigationEntries();
}
```

## Check that it worked

1. Go to **Setup > Navigation > Public navigation**, then select **Add navigation**. **Category** is one of the choices in **Type**.
2. Choose it, pick a category, fill in the rest of the form and select **Save**.
3. Open the board. The entry links to the category. Someone who can't view the category doesn't see the entry.

If the type is missing, the handler's class wasn't found. Check its name and the row's `handler_class`.

## Related

- [Class names](../../concepts/architecture/class-names.md)
- [Database access](../../concepts/data/database.md)
- [Add a navigation entry to your add-on](./add-a-navigation-entry.md)
- [Add or edit a navigation entry](../../../manual/running/appearance/navigation-and-widgets/add-a-navigation-entry.md)
