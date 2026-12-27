---
title: The JavaScript framework
description: "The XF JavaScript object: element and event handlers, lazy loading, AJAX helpers, overlays and events."
type: explanation
covers:
  - concept:XF:javascript-framework
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo's own JavaScript is a small framework held in one global object, `XF`. It connects behavior to HTML through `data-` attributes, so a [template](./templates.md) can use a menu, an overlay (a panel on top of the page) or a form that submits in the background without any new script. As an add-on developer, you use the handlers it has, and register your own in the same way.

The framework is plain JavaScript and loads on every page of the public site and the admin control panel. It doesn't use jQuery, and doesn't provide it to add-ons.

## Handlers

A handler is an object that gives an HTML element its behavior. The element names the handler, and the framework creates it. There are two kinds:

| Kind | Attribute | When it's created | Use it for |
| --- | --- | --- | --- |
| Element handler | `data-xf-init` | When the element is added to the page | Behavior that's always present, such as a countdown or an autocomplete field |
| Event handler | `data-xf-click`, or another event's name | When the event first happens on the element | A reaction to one event, such as opening an overlay |

This link needs both kinds. The `tooltip` handler shows its title, and the `overlay` handler opens its target in an overlay:

```html
<a href="{{ link('demo-items/edit', $item) }}"
	data-xf-init="tooltip"
	data-xf-click="overlay"
	title="{{ phrase('edit')|for_attr }}">{{ phrase('edit') }}</a>
```

An attribute can name several handlers, separated by spaces. Each element gets its own instance of a handler, which can keep state such as whether a menu is open. Options come from the element's other `data-` attributes.

Handlers have names so that others can change them. An add-on can [extend a core handler](../../guides/javascript/extend-a-core-handler.md) without editing XenForo's files, much as a [class extension](../architecture/class-extensions.md) does in PHP.

## Activating new markup

When a page has loaded, the framework runs `XF.activate(document)`, which looks for `data-xf-init` and creates the handlers. It doesn't watch the page afterwards. If you insert HTML yourself, its element handlers don't exist until you call `XF.activate()` on the new element. Calling it twice does no harm, because an element that already has a handler keeps it.

Event handlers need no activation once their file is loaded. The framework listens on the whole document and finds the element when the event happens.

For HTML that came from the server, use `XF.setupHtmlInsert(data.html, …)`. It loads any CSS and JavaScript that the HTML's templates asked for, lets your callback insert the element, then activates it.

## Which files are loaded

Handlers that most pages need, such as `overlay`, `menu` and `tooltip`, are in the core file. Others are in separate files that load only when they're needed. For XenForo's most common ones, such as `ajax-submit` and `reaction`, the framework sees the name in the markup and fetches the file itself. This is called lazy loading.

That list covers XenForo's own files only. A template that uses your handler has to ask for your file with `<xf:js>`. If it doesn't, an element handler does nothing and gives no error, while a missing event handler writes `Could not find click handler for …` to the browser console.

## Requests to the server

`XF.ajax()` sends a request to a [controller](../architecture/controller-replies.md) and gives you the JSON reply. Use it instead of the browser's `fetch()`, because it handles what every XenForo request needs:

- It adds the token that proves the request came from the visitor's own page. Without it, XenForo refuses POST requests.
- It asks for a JSON reply, which makes the controller's normal reply arrive as data, with any template already rendered in `data.html`.
- It shows error messages from the server without any code of yours.

For a form, you rarely need it. `<xf:form ajax="true">` submits the form in the background, and shows errors or follows the redirect.

## Overlays and messages

An overlay is a panel shown on top of the page. XenForo's convention is that every overlay is also a normal page at its own address. The `overlay` handler fetches the link's address and shows the content without the page around it. If JavaScript fails, or the visitor opens the link in a new tab, they get the full page. Build your forms the same way, and one controller action serves both.

From a script, `XF.loadOverlay(url)` does the same, and `XF.flashMessage(text, 3000)` shows a short message that disappears after the given number of milliseconds.

## Events

The framework tells other scripts what it's doing through events on the document or the element concerned:

| Event | Where | When |
| --- | --- | --- |
| `xf:page-load-complete` | `document` | The first activation has finished |
| `xf:reinit` | `document` | Some part of the page was activated. `e.element` is that part |
| `ajax:complete` | `document` | A request made with `XF.ajax()` has finished |
| `overlay:shown`, `overlay:hidden` | The overlay's container | An overlay opened or closed |

Listen with `XF.on()`. The part after the dot is a namespace, which lets you remove your own listener later without touching anyone else's:

```js
XF.on(document, 'xf:reinit.demo-example', e => {
	console.log('Activated', e.element)
})

XF.off(document, 'xf:reinit.demo-example')
```

An event's extra values are properties of the event object itself, as with `e.element`. They aren't under `e.detail`, where the browser's own custom events have them.

If you want behavior on particular elements, write an element handler rather than listening for `xf:reinit`.

## What the page knows

`XF.config` holds facts about the page, such as the visitor's ID (`XF.config.userId`) and the board's base address. `XF.phrases` holds the [phrases](./phrases.md) that templates have passed to scripts. Anyone can read or change these in their own browser, so never rely on them for a permission check. The controller has to check again.

## Related

- [Add JavaScript to an add-on](../../guides/javascript/add-javascript.md)
- [Write an XF.Element handler](../../guides/javascript/write-an-element-handler.md)
- [Write an XF.Event handler](../../guides/javascript/write-an-event-handler.md)
- [Make AJAX requests and return JSON](../../guides/javascript/make-ajax-requests.md)
- [Use phrases in JavaScript](../../guides/javascript/use-phrases-in-javascript.md)
