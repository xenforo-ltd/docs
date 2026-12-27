---
title: Ship a template modification
description: Change a template that belongs to XenForo or another add-on, using a find-and-replace string, a regular expression or a PHP callback.
type: how-to
covers:
  - extension-point:XF:template-modification
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [template modification](../../../manual/concepts/styles-and-languages/template-modifications.md) finds some code in a [template](../../../manual/concepts/styles-and-languages/templates.md) and replaces it or adds to it, in every [style](../../../manual/concepts/styles-and-languages/styles.md), without editing the template. As an add-on developer, use one to put your add-on's output into a page, email or admin control panel screen that isn't yours. It works for as long as your add-on is installed and enabled.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Find the template to change](../../../manual/running/appearance/styles/templates/find-which-template-to-edit.md).
- [Ship a template](./add-a-template.md) with the code to insert. The first example inserts `demo_example_thread_notice`.
- To use the admin control panel, you need the **Manage styles, style properties, and templates** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

The first task is enough for most modifications. Use a regular expression or a callback only when a fixed string can't do it.

### Add a modification

This example shows a notice at the top of every thread.

1. Choose the text to find. A simple replacement changes every place the text appears, so pick text that appears once. The safest choice is a marker comment, such as this one in `thread_view`, because it's there for modifications to use:

   ```html
   <!--[XF:content_top]-->
   ```

2. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:template-modification Demo/Example:demo_example_thread_notice \
     --type=public --template=thread_view \
     --description="Show a notice above the thread" \
     --find='<!--[XF:content_top]-->' \
     --replace='$0 <xf:include template="demo_example_thread_notice" />'
   ```

   `$0` stands for the text that was found. Keep it in the replacement, so that other add-ons can find the same marker. Use single quotes, because in double quotes the shell replaces `$0` itself.

   The output includes `Template modification 'demo_example_thread_notice' created.`

The modification key, `demo_example_thread_notice`, can have up to 50 letters, numbers and underscores. No other modification on the board can have the same key, so start yours with something unique.

You can use the form in the admin control panel instead, which has a **Test** button that shows the result before you save. Follow [Create a template modification](../../../manual/running/appearance/styles/templates/create-a-template-modification.md), and select your add-on in **Add-on**.

To ship a modification turned off, clear **Automatically apply template modification** on the form, or add `--disabled` to the command. This applies only to new installations: an upgrade keeps each board's own setting.

Keep the replacement short, and put the rest in your own template. Administrators can then customize that template in their styles, which they can't do with the text of a modification.

An included template can use the variables available at that point. Inside a [macro](../../../manual/concepts/styles-and-languages/template-syntax.md), that's usually only `$xf` and the macro's own arguments.

### Match text that varies

Choose **Regular expression** as the **Search type**, or add `--action=preg_replace` to the command. Enter the whole expression in **Find**, with its delimiters and any modifiers. This one finds the avatar in the `member_tooltip` template, whatever its size:

```text
#(<xf:avatar user="\{\$user\}" size=")\w+"#
```

In **Replace**, `$0` is the whole match, and `$1` is what the first pair of parentheses matched. This adds the size `l`, for large, after `$1`:

```text
$1l"
```

### Work out the replacement in PHP

Use a callback when the replacement needs logic. This example adds a CSS class to two of the links in the visitor menu, which opens from the visitor's username (on a narrow screen, their avatar).

1. Add a class with a public static method. It receives the array of matches and returns the replacement:

   ```php
   <?php

   namespace Demo\Example\Template;

   class Modification
   {
       public static function markMenuLink(array $matches)
       {
           if (!in_array($matches[1], ['account/security', 'account/privacy']))
           {
               return $matches[0];
           }

           return str_replace('menu-linkRow', 'menu-linkRow demoExample-link', $matches[0]);
       }
   }
   ```

2. Add a modification of the `account_visitor_menu` template. Set **Search type** to **PHP callback** (`--action=callback`), **Find** to a regular expression and **Replace** to the class and method:

   ```text
   Find:    #<a href="\{\{ link\('([^']+)'[^"]*" class="menu-linkRow">#
   Replace: Demo\Example\Template\Modification::markMenuLink
   ```

XenForo runs the method when it prepares the template, not when someone views the page. The method can't depend on the visitor, but it can return template syntax that does, such as `<xf:if is="$xf.visitor.is_staff">`. After you change the method, save the modification again.

An administrator can turn callbacks off with [`enableTemplateModificationCallbacks`](../development-tools/config-settings.md) in `config.php`. The modification then does nothing the next time XenForo prepares the template.

### Edit a modification's file

XenForo writes each modification to `_output/template_modifications/<type>/<key>.json` in your add-on's directory. If you edit that file, import it, because XenForo doesn't load it by itself:

```bash
php cmd.php xf-dev:import-template-modifications --addon=Demo/Example
```

## Check that it worked

1. Go to **Appearance > Styles & templates > Template modifications**, and select the tab for the type. The three numbers beside your modification are the times it was applied, the templates it didn't match and the errors. The first should be 1 or more, and the others 0. If they're not, see [Check a template modification](../../../manual/running/appearance/styles/templates/check-a-template-modification.md).
2. Open a page that uses the template. For the first example, open any thread.

A modification that finds nothing causes no error: your output is missing. On your customers' boards, this happens when a style's customized copy of the template lacks the text, or a XenForo upgrade changes it. It also means that you can modify another add-on's template without requiring that add-on.

## Undo the change

Go to **Appearance > Styles & templates > Template modifications**, select the tab for the type, then select the delete icon beside the modification, and confirm. XenForo deletes the file as well, and the template goes back to how it was. Boards that already have your add-on lose the modification when they upgrade to a version without it.

## Related

- [Ship a template](./add-a-template.md)
- [Call PHP from a template](./call-php-from-a-template.md): when the inserted code needs data that the page doesn't have
- [Add an advertising position](../widgets/add-an-advertising-position.md) and [Add a widget position](../widgets/add-a-widget-position.md): let administrators choose what goes in your templates
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:template-modification`
