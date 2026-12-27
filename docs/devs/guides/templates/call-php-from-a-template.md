---
title: Call PHP from a template
description: Get a value or some HTML from a PHP method inside a template, using the `<xf:callback>` tag and a method name that XenForo allows.
type: how-to
covers:
  - extension-point:XF:template-callback
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The `<xf:callback>` tag runs a PHP method while a [template](../../../manual/concepts/styles-and-languages/templates.md) is being rendered, and outputs what it returns. As an add-on developer, use it when a template needs data that its [controller](../../concepts/architecture/controller-replies.md) doesn't pass, such as in a [template modification](./modify-a-template.md) of a page that isn't yours.

If the controller is yours, [pass the data in its reply](./add-a-template.md) instead, so that the template only displays it. For a value you need in many templates, [add a template function](./add-a-template-function.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`, and a category [entity](../../concepts/data/entities-finders-repositories.md) called `Demo\Example:Category`: see [Create an entity](../data/create-an-entity.md).
- Have a template to call the method from: [your own](./add-a-template.md), or a modification of another one.

## Steps

The example lists the first five categories.

1. Create a class with a public static method. XenForo only calls [names that suggest reading](#names-that-xenforo-allows), such as `renderCategoryList`:

   ```php
   <?php

   namespace Demo\Example\Template;

   use XF\Template\Templater;

   class Callback
   {
       public static function renderCategoryList($contents, array $params, Templater $templater)
       {
           $limit = $params['limit'] ?? 10;

           $categories = \XF::finder('Demo\Example:Category')
               ->order('title')
               ->fetch($limit);

           return $templater->renderTemplate('public:demo_example_category_list', [
               'categories' => $categories,
           ]);
       }
   }
   ```

   The method receives:

   - `$contents`: the rendered content between the opening and closing tags, or an empty string
   - `$params`: the array from the tag's `params` attribute, or an empty array
   - `$templater`: the object that renders templates

2. [Add the template](./add-a-template.md) that the method renders, `demo_example_category_list`:

   ```html
   <ul class="listPlain">
       <xf:foreach loop="$categories" value="$category">
           <li>{$category.title}</li>
       </xf:foreach>
   </ul>
   ```

3. In the template where the list should appear, call the method:

   ```html
   <xf:callback class="Demo\Example\Template\Callback" method="renderCategoryList" params="{'limit': 5}" />
   ```

   `class` is the full class name, without a leading backslash. `params` is an array in template syntax, and can contain variables: `{'user': $xf.visitor}`.

:::warning
XenForo outputs the returned string as it is, without escaping it. If the method builds HTML itself, pass any text that a member could have written through `\XF::escapeString()`, or a member could run a script in other people's browsers. Rendering a template, as in the example, escapes variables for you.
:::

### Names that XenForo allows

Templates are for showing data, not changing it, so XenForo refuses to call a method whose name doesn't suggest reading. The name must start with one of these words, followed by a capital letter, an underscore or nothing:

`are`, `can`, `count`, `data`, `display`, `does`, `exists`, `filter`, `find`, `get`, `has`, `is`, `pluck`, `print`, `render`, `return`, `show`, `total`, `validate`, `verify`, `view`

For example, `getTotal` and `render_list` work, but `buildList` and `getter` don't. A method named exactly `first` or `last` is allowed too, as is `fetch` if you pass no parameters.

The same rule applies to methods you call on an object, such as `{{ $category.getItemCount() }}`. If your data is already an entity, a method on its class is often simpler than a callback. To check first that an object has a method that a template may call, use `callable()`:

```html
<xf:if is="callable($category, 'getItemCount')">{{ $category.getItemCount() }}</xf:if>
```

## Check that it worked

Open a page that uses the template. The method's output appears where you put the tag. If the call isn't allowed, a message appears there instead:

- "The callback method buildList does not appear to indicate a read only function so cannot be called." The method's name isn't one that XenForo allows.
- A message that starts "Callback Demo\Example\Template\Callback::renderCategoryList is invalid". The class or method doesn't exist, or the method isn't public and static.

An exception in the method stops the whole template that called it, not only the tag. If the tag is inside a macro, it stops only that macro. In development mode, the error appears in place of what stopped. On other boards, visitors see nothing there. XenForo adds the exception to the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md). Handle the cases you expect, such as a missing record, inside the method.

The method runs every time the template is rendered, so keep its queries small on busy pages.

## Undo the change

Remove the tag from the template, then delete the method. In the other order, visitors see the error message until the tag is gone.

## Related

- [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md)
- [Create a widget definition](../widgets/create-a-widget.md): for a block that administrators can place themselves
- [Security in add-ons](../../concepts/architecture/security.md)
