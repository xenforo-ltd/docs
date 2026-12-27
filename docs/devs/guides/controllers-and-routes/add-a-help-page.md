---
title: Add a help page to your add-on
description: Ship a page that explains your add-on in the board's Help section, and fill it with data from PHP if you need to.
type: how-to
covers:
  - extension-point:XF:help-page
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

To explain your add-on to a board's members, ship a page in the board's [**Help** section](../../../manual/using/getting-around/help-pages.md). It needs no route or controller of your own. This guide is for add-on developers. To write a page for one board only, see [Create a help page](../../../manual/running/system/board-settings/create-a-help-page.md).

Guests and banned members can read help pages, even while the board is closed, so don't put anything private on one.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use the admin control panel, you need the **Manage help** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Add the page in the admin control panel

1. Go to **Communication > Help > Help pages**, then select **Add help page**.
2. In **URL portion**, enter the last part of the page's URL, such as `demo-example`. It must be unique on the board.
3. Enter a **Title** and a **Description**. XenForo saves them as phrases, so they can be translated.
4. Enter a **Display order**. XenForo's own pages use 10 to 60.
5. In **Page content**, enter the page, in [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md).
6. To build the page's layout yourself, select **Advanced mode**. Otherwise XenForo puts the content in a block.
7. In **Add-on**, select your add-on, then select **Save**.

So that the text can be translated, [use phrases](../templates/add-a-phrase.md) in the content:

```html
<p>{{ phrase('demo_example_help_intro') }}</p>
<p><a href="{{ link('demo-categories') }}">{{ phrase('demo_example_view_categories') }}</a></p>
```

### Add the page from the command line

Put the content in a file, then run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:help-page Demo/Example:demo_example --title="Example categories" --description="How categories work" --content-file=help.html --order=100
```

The output includes `Help page 'demo_example' created.` The page's URL portion is the ID with hyphens in place of underscores, here `demo-example`.

### Fill the page from PHP

To show data on the page, write a method that adds it to the [reply](../../concepts/architecture/controller-replies.md). This one lists categories, using the [entity](../data/create-an-entity.md) `Demo\Example:Category`:

```php
<?php

namespace Demo\Example\Help;

use Demo\Example\Entity\Category;
use XF\Mvc\Controller;
use XF\Mvc\Reply\View;

class Categories
{
    public static function renderPage(Controller $controller, View &$response)
    {
        $categories = \XF::finder(Category::class)->order('title')->fetch();
        $response->setParam('categories', $categories);
    }
}
```

Edit the page in the admin control panel. In **PHP callback**, enter the class `Demo\Example\Help\Categories` and the method `renderPage`. The page's content can then use `$categories`.

### Link to the page

In a template, use:

```html
<a href="{{ link('help', {'page_name': 'demo-example'}) }}">{{ phrase('demo_example_help') }}</a>
```

## Check that it worked

Open **Help** on the board. Your page is in the list, and it opens at `help/demo-example/`. Log out and open it again, to check that it makes sense to a guest.

On other boards, administrators can change only the page's display order and whether it's enabled. An upgrade of your add-on keeps both.

## Related

- [Add a public page](./add-a-public-page.md): for pages that need permissions, forms or more than one URL
- [Templates in code](../../concepts/systems/templates.md)
- [Phrases in code](../../concepts/systems/phrases.md)
- [`xf-make` commands](../../reference/commands/xf-make.md)
