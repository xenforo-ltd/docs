---
title: Define and fire a custom code event
description: Define a code event so other add-ons can extend yours, and fire it with `\XF::fire()` or `$app->fire()`.
type: how-to
covers:
  - extension-point:XF:custom-code-event
  - acp-navigation:XF:codeEvents
  - route:XF:admin:code-events
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [code event](../../concepts/architecture/code-events.md) of your own lets other add-ons run code at a point you choose in your add-on, without a [class extension](../../concepts/architecture/class-extensions.md) of your classes. As an add-on developer, add one where others are likely to want to add data, change a value or react to something. This example lets other add-ons add to the statistics that your add-on shows for a category.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Decide what to pass to listeners. Later changes to the arguments can break other people's add-ons, so pass whole objects rather than single values.

## Steps

Define the event with a command or in the admin control panel, then fire it from your code.

### From the command line

Run this in the board's root directory, where `cmd.php` is. Repeat `--argument` for each argument, as its name, type and description, separated by commas. If the description contains a comma, put double quotes around the description. Use single quotes, so that your shell leaves the `$` alone:

```bash
php cmd.php xf-make:code-event Demo/Example:demo_example_category_stats \
  --description='Lets add-ons add to the statistics shown for a category.' \
  --argument='$category,\Demo\Example\Entity\Category,The category' \
  --argument='&$stats,array,Statistics to show by name'
```

The output includes `Code event 'demo_example_category_stats' created.`

If you'll pass a hint when you [fire the event](#fire-the-event), add `--hint-description` to say what it holds.

### In the admin control panel

1. Go to **Development > Execution manipulation > Code events**, then select **Add code event**.
2. In **Event ID**, enter an ID of up to 50 letters, numbers and underscores. Start it with your add-on's name, because every add-on on a board shares the same list: `demo_example_category_stats`.
3. In **Description**, say when the event fires and what listeners can do with it. Developers see this when they choose the event for a listener.
4. In **Arguments**, enter a name, type and description for each argument, in the order you'll pass them. Start the name with `&` if listeners can change the value: `&$stats`.
5. If you'll pass a hint (see below), say what it holds in **Hint description**.
6. In **Add-on**, select your add-on.
7. Select **Save**.

### Fire the event

Call `\XF::fire()`, here from a [repository](../../concepts/data/entities-finders-repositories.md), with the event ID and an array of the arguments. Put `&` before each variable that listeners can change:

```php
<?php

namespace Demo\Example\Repository;

use Demo\Example\Entity\Category;
use XF\Mvc\Entity\Repository;

class CategoryRepository extends Repository
{
    public function getCategoryStats(Category $category): array
    {
        $stats = ['items' => $category->item_count];

        \XF::fire('demo_example_category_stats', [$category, &$stats]);

        return $stats;
    }
}
```

In a class that holds the app object, such as a [service](../data/create-a-service.md), `$this->app->fire()` does the same.

Two more things are optional:

- **A hint** lets a listener run only for the cases it needs. Pass it as the third argument, for example the type of the category. Listeners registered with that exact hint run, and so do those without a hint.
- **A way to stop.** `fire()` returns `false` if a listener returned `false`, and `true` otherwise. To let listeners cancel an action, check the result, and say so in the event's description.

XenForo doesn't compare the call with the definition, so keep the arguments in the two the same.

## Check that it worked

[Add a listener](./listen-to-a-code-event.md) for the event to your own add-on:

```bash
php cmd.php xf-make:listener Demo/Example:demo_example_category_stats
```

The new method, `demoExampleCategoryStats()`, has the arguments you defined. Add `$stats['test'] = 1;` to it, then open the page that uses the statistics. The extra value is there. Delete the listener when you've finished.

## Undo the change

Remove the `fire()` call. Then go to **Development > Execution manipulation > Code events**, and delete the event. That also deletes every listener registered for it on the board, including other add-ons'.

## Related

- [Code events](../../reference/code-events/index.md): the events that XenForo fires, as examples to follow
- [Create a repository](../data/create-a-repository.md)
- [Build an add-on release](../add-ons/build-a-release.md): packages the event's definition with your add-on
