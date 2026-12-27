---
title: Extend a core JavaScript handler
description: Change the behavior of an existing element or event handler with `XF.Element.extend()` or `XF.Event.extend()`.
type: how-to
covers:
  - extension-point:XF:js-extend-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo's own controls are [element and event handlers](./index.md), and an [add-on](../../../manual/concepts/board/add-ons.md) can add to or replace any of their methods. As an add-on developer, extend a handler when you want a control to behave differently everywhere it's used, without editing XenForo's files or [templates](../../../manual/concepts/styles-and-languages/templates.md). The same method works for another add-on's handlers.

## Before you start

- [Add a JavaScript file to your add-on](./add-javascript.md).
- Know how [element handlers](./write-an-element-handler.md) and [event handlers](./write-an-event-handler.md) work.

## Steps

1. Find the handler's identifier. Inspect the control in your browser: it's in the `data-xf-init` attribute for an element handler, or an attribute such as `data-xf-click` for an event handler.

2. Find the class. Search the `.js` files in `js/xf`, ignoring the `.min.js` files, for the identifier in a `register()` call, such as `XF.Element.register('copy-to-clipboard', 'XF.CopyToClipboard')`. Read the class to choose the method to change.

3. In your file, extend the handler by its identifier. This example adds a class to **Copy link**, in the menu beside each of your bookmarks on the **Bookmarks** page, after it's used:

   ```js
   ((window, document) => {
     "use strict";

     XF.Element.extend("copy-to-clipboard", {
       __backup: {
         click: "_demoExampleClick",
       },

       click() {
         this._demoExampleClick();
         this.target.classList.add("is-demoCopied");
       },
     });
   })(window, document);
   ```

   `__backup` keeps the original method under another name, so that yours can call it. Without it, your method replaces the original. Make the name unique to your add-on: if the handler already has a method with that name, XenForo throws an error.

   For an event handler, use `XF.Event.extend()` with the same arguments. It takes the identifier only, not the event. This one runs after a control such as **Follow** or **Ignore** has been switched:

   ```js
   XF.Event.extend("switch", {
     __backup: {
       applyResponseActions: "_demoExampleApplyResponseActions",
     },

     applyResponseActions(data) {
       this._demoExampleApplyResponseActions(data);
       console.log("Switched", this.target, data);
     },
   });
   ```

4. Load your file with `<xf:js>` on every page where the control appears. For a control that can be on any page, [modify the template](../templates/modify-a-template.md) `PAGE_CONTAINER`.

Your file can load before or after the handler's own file. XenForo keeps the extension until the handler is registered, which matters because it loads some handlers only when a page needs them.

## What an extension doesn't change

- **Handlers that are already attached.** An extension applies to handlers created after it's loaded, so load your file with the page rather than later.
- **Other classes based on the same class.** The extension belongs to the identifier. For example, extending `toggle` doesn't change `comment-toggle`, although its class is built on the same one.
- **The rest of the options.** `options` in an extension replaces the whole list of defaults. Repeat every original option, with your changes.

Classes with no identifier, such as `XF.Inserter`, can't be extended this way. Replace the class with an extended copy:

```js
XF.Inserter = XF.extend(XF.Inserter, {
  // __backup and your methods, as above
});
```

The original class must be loaded first, and code that already holds the old class keeps using it.

## Check that it worked

Open a page with the control and use it. In the first example, the control still copies the link, and when you inspect it, it has the class `is-demoCopied`. In the second, the browser's console shows "Switched" when you follow or ignore a member.

XenForo hides that **Copy link** control when the browser doesn't give the page access to the clipboard. Browsers allow that only over HTTPS or on `localhost`.

## Related

- [The JavaScript framework](../../concepts/systems/javascript-framework.md): the handlers that XenForo loads on demand
- [Class extensions](../../concepts/architecture/class-extensions.md): the equivalent for PHP classes
- [Extend a class](../extending/extend-a-class.md)
