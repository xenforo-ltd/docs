---
title: Update an add-on for XenForo 2.3
description: Find and fix what stops working when an add-on written for XenForo 2.2 runs on 2.3, from JavaScript and icons to email and event listeners.
type: how-to
covers:
  - concept:XF:upgrading-addons-to-2-3
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

XenForo 2.3 replaced several things that [add-ons](../../../manual/concepts/board/add-ons.md) build on, most of all jQuery and the Font Awesome icon font. If you're the developer of an add-on written for XenForo 2.2, work through this page on a development board before you tell people that it supports 2.3. Much PHP code runs unchanged. JavaScript usually needs the most work.

## Before you start

- Set up a separate development board on XenForo 2.3 with the add-on installed. [Create a test copy](../../../manual/installing/back-up-and-move/create-a-test-copy.md) of your 2.2 board and upgrade that, so you can compare the two.
- Use PHP 7.2 or newer, which XenForo 2.3 requires.
- Turn on [debug mode](../../concepts/add-ons/debugging.md), so that errors show on the page.

## Steps

Skip the parts that your add-on doesn't use.

### Check your PHP classes

1. Compare each method you override in a [class extension](../../concepts/architecture/class-extensions.md) with the 2.3 version of the class. If XenForo added a parameter type or a return type, add it to yours. Otherwise PHP can stop with an error that starts `Declaration of`.

2. Search your code for class names in strings, such as a comparison with `get_class()`. In XenForo 2.3, many classes have their type at the end of the name:

   | XenForo 2.2 | XenForo 2.3 |
   | --- | --- |
   | `XF\Pub\Controller\Thread` | `XF\Pub\Controller\ThreadController` |
   | `XF\Repository\User` | `XF\Repository\UserRepository` |
   | `XF\Finder\Thread` | `XF\Finder\ThreadFinder` |
   | `XF\Service\User\Registration` | `XF\Service\User\RegistrationService` |

   [Entities](../../concepts/data/entities-finders-repositories.md), the classes for database records, kept their names. XenForo still accepts the old names in class extensions, short names such as `XF:User`, and PHP code that uses the class, so you don't need to rename those. [Class names, short names and aliases](../../concepts/architecture/class-names.md) explains how.

3. If you [listen to the code events](../extending/listen-to-a-code-event.md) `controller_pre_dispatch` or `controller_post_dispatch` with an event hint, which limits a listener to one class, change the hint to the controller's new name, such as `XF\Pub\Controller\ThreadController`. A hint with the old name never matches, and no error tells you.

### Replace changed email code

XenForo 2.3 sends email with Symfony Mailer instead of Swift Mailer. Code that uses [XenForo's mailer](../alerts-and-email/send-an-email.md) and calls `send()` or `queue()` on the email still works. If yours works with the Swift Mailer message, use `getEmailObject()` instead of `getMessageObject()`, and `getSendableEmail()` instead of `getSendableMessage()`. Both return Symfony objects.

### Rewrite jQuery code

XenForo no longer loads jQuery, so `$` is undefined. Use the browser's own functions, and these from XenForo:

| jQuery or XenForo 2.2 | XenForo 2.3 |
| --- | --- |
| `this.$target` in a handler | `this.target`, which is a DOM element |
| `$(el).on('click', fn)` | `XF.on(el, 'click', fn)` |
| `$(el).on('click', '.item', fn)` | `XF.onDelegated(el, 'click', '.item', fn)` |
| `$(el).trigger('demo:done')` | `XF.trigger(el, 'demo:done')` |
| `$(el).data('key', value)` | `XF.DataStore.set(el, 'key', value)` |
| `$.extend({}, a, b)` | `XF.extendObject({}, a, b)` |
| `$('<div></div>')` | `XF.createElementFromString('<div></div>')` |
| `XF.Click.newHandler()` | `XF.Event.newHandler()` |
| `XF.Click.register('id', 'Demo.Class')` | `XF.Event.register('click', 'id', 'Demo.Class')` |

`XF.Element.newHandler()`, `XF.Element.register()` and `XF.ajax()` are still there. [Write an XF.Element handler](../javascript/write-an-element-handler.md) and [Write an XF.Event handler](../javascript/write-an-event-handler.md) have full examples.

### Fix LESS and icons

1. Put parentheses around all math in your LESS code. XenForo 2.3 leaves math outside them as it is, so `width: @size / 2;` becomes invalid CSS.

   ```less
   width: (@size / 2);
   ```

2. Icons are now SVG images, so a rule that sets the Font Awesome `font-family` and a `content` code shows no icon. Use the icon mixin:

   ```less
   .demoItem-icon:before
   {
       .m-faIcon(@fa-var-user);
   }
   ```

   `.m-faBase()` no longer does anything, so remove it. In templates, `<xf:fa icon="fa-user" />` still works. [Use icons in an add-on](../templates/use-icons.md) covers both.

3. Look at your pages in a dark [style variation](../../../manual/concepts/styles-and-languages/style-variations.md), which 2.3 added. Fixed colors may be hard to read. Use [style properties](../../../manual/concepts/styles-and-languages/style-properties.md), the settings of a style such as its colors, instead.

### Check your template modifications

XenForo 2.3 changed hundreds of [templates](../../../manual/concepts/styles-and-languages/templates.md), so the text that a [template modification](../templates/modify-a-template.md) looks for may be gone.

1. In the 2.3 board's admin control panel, go to **Appearance > Styles & templates > Template modifications**.
2. Look at the three numbers beside each of your modifications. They count the times it was applied, wasn't found, and failed.
3. If the second or third number isn't 0, open the modification and change what it searches for to match the 2.3 template.

### Declare the new requirement

If you changed JavaScript or icons, this version of the add-on no longer works on XenForo 2.2. Say so in [`addon.json`](./addon-json.md), so that 2.2 boards can't install it:

```json
"require": {
    "XF": [2030070, "XenForo 2.3.0"],
    "php": ["7.2.0", "PHP 7.2.0"]
}
```

Keep the last 2.2 version available for people who haven't upgraded.

## Check that it worked

1. Use every feature of the add-on on the 2.3 board, both on the forum and in the admin control panel.
2. Keep the browser's console open. `$ is not defined` means there's still jQuery code.
3. Check **Logs > Errors > Server error log** for new errors from your add-on.
4. [Build a release](./build-a-release.md), then upgrade the add-on from the 2.2 version on a test board.

## Related

- [Class names, short names and aliases](../../concepts/architecture/class-names.md)
- [Declare add-on requirements](./declare-requirements.md)
- [Add JavaScript to an add-on](../javascript/add-javascript.md)
- [Add CSS and LESS to an add-on](../templates/add-css-and-less.md)
