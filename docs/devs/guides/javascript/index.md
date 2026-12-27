---
title: JavaScript
description: Add JavaScript to an add-on with XF element and event handlers, AJAX requests and phrases.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo loads its own JavaScript on every page, including a global `XF` object that finds marked-up elements and attaches behavior to them. This section is for [add-on](../../../manual/concepts/board/add-ons.md) developers who want to add behavior to their pages, or change what XenForo's own controls do. [The JavaScript framework](../../concepts/systems/javascript-framework.md) explains the `XF` object.

## How the parts fit together

An add-on's JavaScript has two halves: a file, and a [template](../../../manual/concepts/styles-and-languages/templates.md) that loads the file and marks up the elements it works on.

The file defines a handler: a class whose instance is attached to one HTML element. It registers the handler under an identifier. The template names that identifier in a `data-xf-*` attribute:

| Handler | Attribute | When it runs | Example |
| --- | --- | --- | --- |
| Element handler | `data-xf-init` | When the page loads, or when XenForo inserts the element into the page | A character counter on a text box |
| Event handler | `data-xf-click`, or another event's name | The first time the event happens on the element, and each time after | A button that hides a block |

Use an event handler when nothing needs to happen until the member does something, because XenForo doesn't create it before then. Use an element handler when the element needs setting up first, or has to respond to several events.

XenForo's own controls work in the same way. An overlay link, for example, has `data-xf-click="overlay"`. Because the markup names an identifier and not a class, an add-on can extend the handler behind an identifier without changing the template.

A handler gets data from the server with `XF.ajax()`, which calls an ordinary [controller](../controllers-and-routes/add-a-public-page.md) action and receives its reply as JSON. A form often needs no JavaScript of your own: `ajax="true"` on the `<xf:form>` tag submits it in the background.

## Load and write JavaScript

- [Add JavaScript to an add-on](./add-javascript.md): where the files go, and how a template loads them
- [Write an XF.Element handler](./write-an-element-handler.md): set up an element when it appears
- [Write an XF.Event handler](./write-an-event-handler.md): respond to a click or another event
- [Make AJAX requests and return JSON](./make-ajax-requests.md): call a controller from a handler
- [Use phrases in JavaScript](./use-phrases-in-javascript.md): show text that can be translated

## Change XenForo's behavior

- [Extend a core JavaScript handler](./extend-a-core-handler.md): add to or replace one of a handler's methods

## Related

- [The JavaScript framework](../../concepts/systems/javascript-framework.md)
- [Templates](../templates/index.md): add the markup that your handlers attach to
- [Build an add-on release](../add-ons/build-a-release.md): include and minify your files
- [Update an add-on for XenForo 2.3](../add-ons/update-an-add-on-for-xenforo-2-3.md): when your JavaScript was written for an earlier version
