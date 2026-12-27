---
title: Use phrases in JavaScript
description: Make phrases available to JavaScript with `XF.phrases` and read them with `XF.phrase()`.
type: how-to
covers:
  - extension-point:XF:js-phrases
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [phrase](../../../manual/concepts/styles-and-languages/phrases.md) is a piece of interface text that can be translated. JavaScript can't look phrases up on the server, so a [template](../../../manual/concepts/styles-and-languages/templates.md) puts the ones you need into the `XF.phrases` object, and `XF.phrase()` reads them. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, do this for any text that your JavaScript shows.

## Before you start

- [Add JavaScript to your add-on](./add-javascript.md).
- [Add the phrase](../templates/add-a-phrase.md). The example's phrase is `demo_example_x_characters_left`, with the text `{count} characters left`.

## Steps

1. In the template that loads your file, add the phrase to `XF.phrases`:

   ```html
   <xf:js src="demo/example/char-count.js" min="1" addon="Demo/Example" />

   <xf:js>
     XF.extendObject(XF.phrases, {
       demo_example_x_characters_left: "{{ phrase('demo_example_x_characters_left')|escape('js') }}"
     });
   </xf:js>
   ```

   `escape('js')` is needed because a translation can contain quotation marks, which would break the script. The key can be any name, but using the phrase's own name makes it easier to find.

2. In your JavaScript, read it with `XF.phrase()`. To fill in a value, pass an object whose keys include the braces:

   ```js
   this.counter.textContent = XF.phrase("demo_example_x_characters_left", {
     "{count}": 25,
   });
   ```

   Call it inside a handler's methods, as here. The phrases aren't there yet while your file is loading.

   `XF.phrase()` returns plain text. Set it with `textContent`, not `innerHTML`, when a value comes from a member.

This also works in a template loaded by AJAX. XenForo adds the phrases before it attaches the handlers.

## Make a phrase available on every page

If your JavaScript runs on every page, [modify the template](../templates/modify-a-template.md) `helper_js_global` instead. It's a public template that the admin control panel uses too. XenForo marks the place for add-ons with a comment. Use a simple replacement with these values. In **Replace**, `$0` stands for the text that was found:

- Find:

  ```text
  // <!--[XF:js_global:xf_phrase_start]-->
  ```

- Replace:

  ```text
  $0
  demo_example_x_characters_left: "{{ phrase('demo_example_x_characters_left')|escape('js') }}",
  ```

Every page then carries the text, so add only the phrases that every page needs.

## Check that it worked

Open the page and use the control. The text appears in the language you're using, with the value filled in.

If you see the phrase's name instead, the phrase isn't in `XF.phrases`. Enter `XF.phrases` in the browser's console to list what the page has. If you see `{count}`, the key you passed doesn't match the placeholder, including its braces.

## Related

- [Ship a phrase](../templates/add-a-phrase.md)
- [The phrase system](../../concepts/systems/phrases.md)
- [Write an XF.Element handler](./write-an-element-handler.md): the character counter these examples add to
