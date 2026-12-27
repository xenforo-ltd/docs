---
title: Write an XF.Event handler
description: Create a handler for clicks or other events with `XF.Event.newHandler()`, register it, and attach it with `data-xf-click`.
type: how-to
covers:
  - extension-point:XF:js-event-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An event handler is a JavaScript class that runs when something happens to an element, usually a click. XenForo creates it the first time the event happens, so a page with hundreds of buttons has nothing to set up when it loads. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, use one for buttons and links. This example hides a block. If the element needs work before anyone uses it, [write an element handler](./write-an-element-handler.md) instead.

## Before you start

- [Add a JavaScript file to your add-on](./add-javascript.md) and load it from a [template](../../../manual/concepts/styles-and-languages/templates.md). The example's file is `js/demo/example/hide.js`.

## Steps

1. In the file, create the handler with `XF.Event.newHandler()`, then register it:

   ```js
   window.DemoExample = window.DemoExample || {};

   ((window, document) => {
     "use strict";

     DemoExample.HideClick = XF.Event.newHandler({
       eventNameSpace: "DemoExampleHideClick",

       options: {
         container: ".js-demoItem",
       },

       container: null,

       init() {
         this.container = this.target.closest(this.options.container);
       },

       click(e) {
         e.preventDefault();

         if (this.container) {
           XF.display(this.container, "none");
         }
       },
     });

     XF.Event.register("click", "demo-hide", "DemoExample.HideClick");
   })(window, document);
   ```

   - `eventNameSpace` is required. Make it unique to your handler. XenForo uses it to name the events it fires before and after your handler runs.
   - Always include `init()`, even if it's empty: without it, XenForo logs an error in the console. It runs once, just before the first click is handled.
   - `click()` runs on every click. Call `e.preventDefault()` to stop the browser's own action, such as following a link.
   - `this.target` is the element with the attribute. `options` works as it does for [element handlers](./write-an-element-handler.md#set-options-from-the-markup).

   `XF.Event.register()` takes the event, the identifier used in the markup, and the class's name as a string. Start the identifier with something unique to your add-on.

2. In the template, load the file and add the identifier to the button in `data-xf-click`. The button's text is a [phrase](../../../manual/concepts/styles-and-languages/phrases.md):

   ```html
   <xf:js src="demo/example/hide.js" min="1" addon="Demo/Example" />

   <div class="block js-demoItem">
     <div class="block-container">
       <div class="block-body block-row">
         <button type="button" class="button" data-xf-click="demo-hide">
           {{ phrase('demo_example_hide') }}
         </button>
       </div>
     </div>
   </div>
   ```

## Handle an event other than a click

Set `eventType`, name the method after the event, and use the event's name in the registration and the attribute. This handler runs when a select menu or check box changes:

```js
DemoExample.FilterChange = XF.Event.newHandler({
  eventType: "change",
  eventNameSpace: "DemoExampleFilterChange",

  init() {},

  change(e) {
    console.log(this.target.value);
  },
});

XF.Event.register("change", "demo-filter", "DemoExample.FilterChange");
```

The attribute is `data-xf-change="demo-filter"`. The event has to bubble, because XenForo listens for it on the whole document. For example, use `focusin`, because `focus` doesn't bubble.

## When a handler doesn't run

XenForo skips event handlers in these cases:

- The element is a link, and the click used a modifier key such as Ctrl or Shift, or a button other than the main one. The browser's own action happens instead, such as opening a tab.
- The element is inside editable content, such as the message editor.
- A closer element has the same attribute. When one `data-xf-click` element is inside another, only the inner one's handlers run.

## Check that it worked

Open the page and select the button. The block disappears.

If the console shows "Could not find click handler for demo-hide", the file isn't loaded, or the identifier in the markup doesn't match the one you registered.

## Related

- [Make AJAX requests and return JSON](./make-ajax-requests.md): save something on the server when a button is selected
- [Extend a core JavaScript handler](./extend-a-core-handler.md)
- [The JavaScript framework](../../concepts/systems/javascript-framework.md)
