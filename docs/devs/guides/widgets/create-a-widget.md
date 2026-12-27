---
title: Create a widget definition
description: Write a widget class with options and a template, so administrators can place your content anywhere widgets can go.
type: how-to
covers:
  - extension-point:XF:widget-definition
  - acp-navigation:XF:widgetDefinitions
  - route:XF:admin:widgets/definitions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A widget definition is a kind of [widget](../../../manual/concepts/board/widgets.md), such as **New posts**, that administrators can place around the board. As an add-on developer, create one to show your add-on's content on other pages, such as a list of its newest items in the forum list's sidebar.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have something to show. The example lists an [entity](../../concepts/data/entities-finders-repositories.md) called `Demo\Example:Item`, which has a `title`, an `item_date`, a `canView()` method and a public page at the [route](../../concepts/architecture/routing.md) `demo-items`. [Build pages for your content](../controllers-and-routes/build-content-pages.md) adds the last two.
- To see the widget pages in the admin control panel, you need the **Manage widgets** admin permission.

## Steps

### Write the widget class

Create a class that extends `XF\Widget\AbstractWidget`, in your add-on's `Widget` folder. The class must be in a `Widget` namespace, as here, or XenForo can't load it.

```php
<?php

namespace Demo\Example\Widget;

use XF\Http\Request;
use XF\Widget\AbstractWidget;

class NewItems extends AbstractWidget
{
    protected $defaultOptions = [
        'limit' => 5,
    ];

    public function render()
    {
        $limit = $this->options['limit'];

        $items = $this->finder('Demo\Example:Item')
            ->order('item_date', 'DESC')
            ->fetch($limit * 2)
            ->filterViewable()
            ->slice(0, $limit);

        return $this->renderer('demo_example_widget_new_items', [
            'items' => $items,
        ]);
    }

    public function verifyOptions(Request $request, array &$options, &$error = null)
    {
        $options = $request->filter([
            'limit' => 'uint',
        ]);

        if ($options['limit'] < 1)
        {
            $error = \XF::phrase('demo_example_enter_a_limit_of_at_least_1');
            return false;
        }

        return true;
    }
}
```

- `$defaultOptions` lists the widget's options. A value the administrator saved replaces the default.
- `render()` returns the widget's content. Check the visitor's permissions here, and return an empty string to show nothing.
- `verifyOptions()` receives the submitted options. Always replace `$options` with [filtered values](../../concepts/architecture/input-filtering.md), because the array starts out as unfiltered input. To reject the form, set `$error` to a [phrase](../templates/add-a-phrase.md) and return `false`. Without an `$error`, the widget is saved anyway.

### Add the templates

1. [Add a public template](../templates/add-a-template.md) with the name you passed to `renderer()`, here `demo_example_widget_new_items`:

   ```html
   <xf:if is="$items is not empty">
       <div class="block"{{ widget_data($widget) }}>
           <div class="block-container">
               <h3 class="block-minorHeader">{$title}</h3>
               <ul class="block-body">
                   <xf:foreach loop="$items" value="$item">
                       <li class="block-row">
                           <a href="{{ link('demo-items', $item) }}">{$item.title}</a>
                       </li>
                   </xf:foreach>
               </ul>
           </div>
       </div>
   </xf:if>
   ```

   XenForo provides `$title` (the title the administrator entered, or the definition's own), `$options`, `$context` and `$widget`. `widget_data()` adds the widget's ID and key to the HTML.

2. Add an admin template for the options. Its name is `widget_def_options_` followed by the definition ID you'll use in the next step, here `widget_def_options_demo_example_new_items`:

   ```html
   <hr class="formRowSep" />

   <xf:numberboxrow name="options[limit]" value="{$options.limit}" min="1"
       label="{{ phrase('maximum_entries') }}" />
   ```

   If the widget has no options, skip this template, `$defaultOptions` and `verifyOptions()`, and add a `getOptionsTemplate()` method that returns `null`.

### Register the definition

In the admin control panel:

1. Go to **Development > Widget definitions** and select **Add widget definition**.
2. In **Definition ID**, enter an ID of up to 25 letters, numbers and underscores, such as `demo_example_new_items`. IDs are shared by every add-on on the board, so start yours with something unique.
3. Enter a **Title** and a **Description**, which administrators see when they add a widget.
4. In **Definition class**, enter the full class name, `Demo\Example\Widget\NewItems`.
5. In **Add-on**, select your add-on.
6. Select **Save**.

Or run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:widget-definition Demo/Example:demo_example_new_items \
  --class='Demo\Example\Widget\NewItems' \
  --title="New items" --description="Lists the newest items."
```

The output includes `Widget definition 'demo_example_new_items' created.`

### Use the page the widget is on

A position can pass data about its page, called context. For example, the positions in a thread pass `thread`. Read it from `$this->contextParams`, and allow for it to be missing, because an administrator can put the widget anywhere:

```php
$thread = $this->contextParams['thread'] ?? null;
```

### Place a widget when your add-on is installed

To save administrators a step, create a widget in the `postInstall()` method of your [Setup class](../add-ons/write-a-setup-class.md):

```php
public function postInstall(array &$stateChanges)
{
    $this->createWidget('demo_example_forum_list', 'demo_example_new_items', [
        'positions' => ['forum_list_sidebar' => 60],
        'options' => ['limit' => 5],
    ]);
}
```

The arguments are a unique widget key, the definition ID, and the widget's settings. In `positions`, the number after each position ID is the widget's display order in that position.

## Check that it worked

1. Go to **Development > Widget definitions** and select **Add widget** beside your definition. The form shows your options at the bottom.
2. [Set up the widget](../../../manual/running/appearance/navigation-and-widgets/set-up-a-widget.md) in a position, and select **Save**.
3. Open a page with that position. The widget lists the items that you have permission to view.

## Undo the change

:::danger
Deleting a widget definition also deletes every widget that administrators created from it. This can't be undone.
:::

Go to **Development > Widget definitions**, select the delete icon beside the definition, and confirm. Then delete the class and the two templates.

## Related

- [Add a widget position](./add-a-widget-position.md): give widgets a place on your own pages
- [The widget system](../../concepts/systems/widgets.md)
- [Widget definitions](../../../manual/reference/widgets.md): the ones XenForo includes
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:widget-definition`
