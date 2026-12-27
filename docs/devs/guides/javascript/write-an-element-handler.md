---
title: Write an XF.Element handler
description: Create a JavaScript handler with `XF.Element.newHandler()`, register it, and attach it to markup with `data-xf-init`.
type: how-to
covers:
  - extension-point:XF:js-element-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An element handler is a JavaScript class that XenForo attaches to an HTML element as soon as the element is on the page. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, write one when an element needs setting up before anyone uses it. This example shows how many characters are left in a text box. To respond only to a click, [write an event handler](./write-an-event-handler.md) instead.

## Before you start

- [Add a JavaScript file to your add-on](./add-javascript.md) and load it from a [template](../../../manual/concepts/styles-and-languages/templates.md). The example's file is `js/demo/example/char-count.js`.

## Steps

1. In the file, create the handler with `XF.Element.newHandler()`, then register it:

   ```js
   window.DemoExample = window.DemoExample || {};

   ((window, document) => {
     "use strict";

     DemoExample.CharCount = XF.Element.newHandler({
       options: {
         maxChars: 100,
         counter: "< .js-charCountContainer | .js-charCount",
       },

       counter: null,

       init() {
         this.counter = XF.findRelativeIf(this.options.counter, this.target);
         if (!this.counter) {
           console.error("No counter found: %o", this.target);
           return;
         }

         XF.on(this.target, "input", this.update.bind(this));
         this.update();
       },

       update() {
         this.counter.textContent = this.options.maxChars - this.target.value.length;
       },
     });

     XF.Element.register("demo-char-count", "DemoExample.CharCount");
   })(window, document);
   ```

   XenForo calls `init()` once for each element. `this.target` is the element, and `XF.on()` listens for an event on it.

   `XF.Element.register()` takes the identifier used in the markup, and the class's name as a string. Start the identifier with something unique to your add-on, because every handler on the board shares one list.

2. In the template, load the file and add the identifier to the element in `data-xf-init`:

   ```html
   <xf:js src="demo/example/char-count.js" min="1" addon="Demo/Example" />

   <div class="js-charCountContainer">
     <textarea
       name="summary"
       class="input"
       data-xf-init="demo-char-count"
       data-max-chars="200"
     ></textarea>
     <span class="js-charCount"></span>
   </div>
   ```

   To attach several handlers to one element, separate their identifiers with spaces.

## Set options from the markup

`options` lists the handler's options and their defaults. Markup can change them in two ways:

- **One attribute for each option.** `data-max-chars` sets `maxChars`. XenForo converts the value to the type of the default, so `"200"` becomes a number. It ignores an attribute that has no matching key in `options`.
- **One JSON object**, in an attribute named after the identifier, as in the example below. These values win over the separate attributes.

```html
<textarea
  data-xf-init="demo-char-count"
  data-xf-demo-char-count="{{ {'maxChars': 200}|json }}"
></textarea>
```

An option that holds a selector can find an element near the target. With `XF.findRelativeIf()`, `< .a | .b` means "go up to the closest `.a`, then find `.b` inside it", `> .b` looks among the target's direct children, and `.b` alone searches the whole page. This lets the same handler work several times on one page.

## Handle HTML you insert yourself

XenForo attaches handlers to the page when it loads, and to content it inserts, such as an overlay. If your own code adds HTML to the page, attach the handlers in it:

```js
container.append(newElement);
XF.activate(newElement);
```

To reach a handler from other code, use `XF.Element.getHandler(element, "demo-char-count")`. It returns the handler attached to that element, or `null`.

## Check that it worked

Open the page. The number 200 appears below the text box, and goes down as you type.

If it doesn't, check that the file is loaded, and that the identifier is the same in `data-xf-init` and `XF.Element.register()`. XenForo shows no error for an identifier it doesn't recognize.

## Related

- [Extend a core JavaScript handler](./extend-a-core-handler.md): change a handler that already exists
- [Use phrases in JavaScript](./use-phrases-in-javascript.md): show a translated message with the number
- [Make AJAX requests and return JSON](./make-ajax-requests.md)
- [The JavaScript framework](../../concepts/systems/javascript-framework.md)
