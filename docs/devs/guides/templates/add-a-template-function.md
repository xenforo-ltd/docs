---
title: Add a template function or filter
description: Register your own function or filter for template syntax with a `templater_setup` listener, and control how its output is escaped.
type: how-to
covers:
  - extension-point:XF:template-functions-filters
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md) has functions, such as `{{ link('forums') }}`, and filters, which change a value: `{$count|number}`. As an add-on developer, you can register your own, and use them in any public, admin or email [template](../../../manual/concepts/styles-and-languages/templates.md). Add one when several templates need the same formatting or the same small piece of HTML.

For data that one page needs, pass it from the [controller](../../concepts/architecture/controller-replies.md). For a single call in one template, [call PHP from the template](./call-php-from-a-template.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Check the built-in [functions](../../../manual/reference/templates/functions/index.md) and [filters](../../../manual/reference/templates/filters.md) first.

## Steps

The example adds a function that draws a progress bar, and a filter that estimates how many minutes a text takes to read.

1. Create a class with a method for each function and filter:

   ```php
   <?php

   namespace Demo\Example\Template;

   use XF\Template\Templater;

   class TemplaterSetup
   {
       public function fnProgress(Templater $templater, &$escape, $value, $max = 100)
       {
           $escape = false;

           return '<progress value="' . intval($value) . '" max="' . intval($max) . '"></progress>';
       }

       public function filterReadingTime(Templater $templater, $value, &$escape, $wordsPerMinute = 200)
       {
           $words = preg_split('/\s+/u', trim((string) $value), -1, PREG_SPLIT_NO_EMPTY);

           return max(1, (int) ceil(count($words) / $wordsPerMinute));
       }
   }
   ```

   The order of the first arguments differs. The template's own arguments come after them:

   - A function receives the templater (the object that renders templates), then `&$escape`.
   - A filter receives the templater, the value being filtered, then `&$escape`.

2. Add a listener for the `templater_setup` [code event](../../concepts/architecture/code-events.md). Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:listener Demo/Example:templater_setup --description="Add template functions"
   ```

   This adds a `templaterSetup()` method to `src/addons/Demo/Example/Listener.php`, and creates that class if you don't have it. To use the admin control panel instead, see [Listen to a code event](../extending/listen-to-a-code-event.md).

3. Register the function and the filter in that method:

   ```php
   public static function templaterSetup(\XF\Container $container, \XF\Template\Templater &$templater): void
   {
       $class = \XF::extendClass(\Demo\Example\Template\TemplaterSetup::class);
       $setup = new $class();

       $templater->addFunction('demo_example_progress', [$setup, 'fnProgress']);
       $templater->addFilter('demo_example_reading_time', [$setup, 'filterReadingTime']);
   }
   ```

   Write the names in lowercase: XenForo converts the name used in a template to lowercase before it looks it up. Start them with something unique, because registering a name that's already used replaces the existing function or filter. `\XF::extendClass()` lets other add-ons [extend your class](../extending/extend-a-class.md).

4. Use them in a template:

   ```html
   {{ demo_example_progress($completed, $total) }}
   {$post.message|demo_example_reading_time}
   {{ $post.message|demo_example_reading_time(250) }}
   ```

XenForo sets up the templater on most requests, so only register functions in the listener. Do any other work, such as a query, inside the function itself.

### Escape the output

XenForo escapes what your method returns, so that text can't be treated as HTML. To return HTML, set `$escape` to `false`, as `fnProgress()` does.

:::warning
When you turn escaping off, you're responsible for every value in the HTML. Pass text through `\XF::escapeString()` and numbers through `intval()`, or a member could run a script in other people's browsers.
:::

## Check that it worked

Open a page that uses the template, and check the output. Saving a template doesn't check that a function or filter exists. When XenForo can't find one, it adds "Function demo_example_progress is unknown" or "Filter demo_example_reading_time is unknown" to the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md) and, in development mode, to the top of the page. The function then outputs nothing, and the filter leaves the value as it was.

If you see that message, check that the listener is active, and that the name is in lowercase where you register it.

## Undo the change

Remove the function or filter from every template first, then from the listener. If nothing else uses the `templater_setup` listener, delete that as well. Administrators may have used your function in their own customized templates, which then log the same message.

## Related

- [Ship a template](./add-a-template.md)
- [Security in add-ons](../../concepts/architecture/security.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the `templater_setup` event's arguments
