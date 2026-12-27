---
title: Ship a custom BB code
description: Ship a custom BB code with an add-on, with a replacement template or a PHP callback, and optionally an editor button.
type: how-to
covers:
  - extension-point:XF:bb-code
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A custom [BB code](../../../manual/concepts/content/bb-code.md) is a tag of your own, such as `[DEMO_CALLOUT]`, that members can use in messages. As an add-on developer, ship one with your [add-on](../../../manual/concepts/board/add-ons.md) when its content needs formatting that XenForo doesn't have. XenForo replaces the tag with HTML you write, or calls a PHP method that returns the HTML.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`, and their classes go under `src/addons/Demo/Example`, in folders that [match their namespaces](../../concepts/architecture/class-names.md#full-names-and-files).
- To use the admin control panel, you need the **Manage BB codes and smilies** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).
- Choose a tag of up to 25 letters, numbers and underscores, and start it with something unique. If a board already has a custom BB code with the same tag, installing your add-on replaces it. A tag with the name of a [built-in BB code](../../../manual/reference/bb-codes.md) takes over from it.

## Steps

Use replacement HTML when the output depends only on what's in the tag. Use a PHP callback when it needs data or logic.

### With replacement HTML

This example puts text in a colored box: `[DEMO_CALLOUT=warning]Back up first.[/DEMO_CALLOUT]`.

1. In the admin control panel, go to **Content > BB code > Custom BB codes**, then select **Add BB code**.

2. In **BB code tag**, enter `demo_callout`. Enter a **Title**.

3. Leave **Replacement mode** on **Simple replacement**, and set **Supports option parameter** to **Yes**. The option is the value after the equals sign.

4. In **HTML replacement**, enter:

   ```html
   <div class="blockMessage blockMessage--{option}">{text}</div>
   ```

   `{text}` is the rendered content of the tag, and `{option}` is the option with its HTML escaped. The classes are XenForo's own message styles.

5. In **Add-on**, select your add-on.

6. Select **Advanced options**. In **Option match regular expression**, enter `#^(warning|error|success)$#`, so that any other option leaves the tag as text. Always limit an option that you use in an attribute: escaping doesn't stop a `javascript:` address in a link.

7. Set **Trim line breaks after** to `1`, because this tag makes a block.

8. In **HTML email replacement**, enter HTML with inline styles, because emails don't load the board's CSS:

   ```html
   <div style="border: 1px solid; padding: 10px">{text}</div>
   ```

   Don't leave this empty for a simple replacement. If you do, emails show the tags as text.

9. Select **Save**.

You can also create the BB code with [`xf-make:bb-code`](../../reference/commands/xf-make.md), but the command can't set the advanced options, the email replacement or the editor icon. Set those in the admin control panel afterwards.

### With a PHP callback

This example turns `[DEMO_CATEGORY]5[/DEMO_CATEGORY]` into a link to one of the add-on's categories. It assumes that you have a `Demo\Example:Category` [entity](../data/create-an-entity.md) and a [public route](../controllers-and-routes/add-a-public-page.md) called `demo-categories`.

1. Create a class with a public static method:

   ```php
   <?php

   namespace Demo\Example\BbCode;

   use XF\BbCode\Renderer\AbstractRenderer;

   class Category
   {
       public static function renderTag(
           array $tagChildren,
           $tagOption,
           array $tag,
           array $options,
           AbstractRenderer $renderer
       )
       {
           $categoryId = (int) $renderer->renderSubTreePlain($tagChildren);
           $category = \XF::em()->find('Demo\Example:Category', $categoryId);

           if (!$category || !$category->canView())
           {
               return $renderer->renderUnparsedTag($tag, $options);
           }

           $link = \XF::app()->router('public')->buildLink('canonical:demo-categories', $category);

           return '<a href="' . htmlspecialchars($link) . '">'
               . htmlspecialchars($category->title) . '</a>';
       }
   }
   ```

   XenForo doesn't escape what the method returns, so escape every value yourself. Check permissions here too, because the reader may not be allowed to see what the author could.

2. In **Content > BB code > Custom BB codes**, select **Add BB code**. Enter `demo_category` in **BB code tag**, enter a **Title** and select your add-on in **Add-on**. Set **Replacement mode** to **PHP callback** and **Supports option parameter** to **No**.

3. In **PHP callback**, enter the class, `Demo\Example\BbCode\Category`, and the method, `renderTag`.

4. Under **Advanced options**, select **Stop parsing BB code**, so that XenForo passes the ID to your method as plain text.

5. Select **Save**.

Two renderer methods return the content of a tag:

- `renderSubTree($tagChildren, $options)` returns it as finished, escaped HTML.
- `renderSubTreePlain($tagChildren)` returns the BB code as the member wrote it, unescaped.

The same method runs for web pages, emails and the REST API. To return something simpler in emails, check `$renderer instanceof \XF\BbCode\Renderer\EmailHtml`. For longer HTML, [add a public template](../templates/add-a-template.md) and return `$renderer->getTemplater()->renderTemplate('public:<template-name>', $params)`.

### Add an editor button

1. Edit the BB code and choose an **Editor icon**. Use a **Font Awesome icon**, such as `fa-exclamation-triangle`. An **Image** that you upload isn't packaged with your add-on.
2. Select **Save**. XenForo makes a button that puts the tags around the selected text.
3. [Add the button to a toolbar](../../../manual/running/forums-and-content/posting/customize-the-editor-toolbar.md). Tell your users to do the same: installing an add-on doesn't change their toolbars.

To make the button open a window instead, see [Add an editor button or dialog](./add-an-editor-button.md).

## Check that it worked

On the board, write a post that contains your tag and select **Preview**. The preview shows what your HTML or callback produces. In the editor itself, you see the tags.

The BB code is also in your add-on's [development output](../../concepts/add-ons/development-output.md), in `_output/bb_codes`. On boards that install your add-on, administrators can change only **Enabled** and **Allow this BB code in signatures**, and upgrading your add-on keeps their choices.

## Undo the change

Go to **Content > BB code > Custom BB codes**, then select the delete icon next to the BB code and confirm. Messages that use the tag show it as text. The same happens on other boards when your add-on is disabled or uninstalled. Delete the callback class after the BB code.

## Related

- [Create a custom BB code](../../../manual/running/forums-and-content/posting/create-a-custom-bb-code.md): the same form, for administrators
- [Change how BB code is parsed or rendered](./change-bb-code-parsing.md): change a built-in tag, or limit a tag to some content
- [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)
- [Security in add-ons](../../concepts/architecture/security.md)
