---
title: Add JavaScript to an add-on
description: Put an add-on's JavaScript under `js/`, include it with `<xf:js>` (with `min`, `dev` and `prod` variants), and load the full versions in development.
type: how-to
covers:
  - extension-point:XF:javascript-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An [add-on](../../../manual/concepts/board/add-ons.md)'s JavaScript goes in the board's `js` directory, and the `<xf:js>` tag in a [template](../../../manual/concepts/styles-and-languages/templates.md) loads it on the pages that need it. As an add-on developer, follow this before you write your first [handler](./index.md), and again when you prepare the files for release.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Add a template](../templates/add-a-template.md) to load the file from, or [modify one of XenForo's](../templates/modify-a-template.md).

## Steps

1. In `src/config.php`, turn on full JavaScript:

   ```php
   $config['development']['fullJs'] = true;
   ```

   XenForo then loads the files you edit instead of the minified copies, which don't exist until you build a release.

2. In the board's root directory, create a directory for your add-on under `js`, such as `js/demo/example`.

3. Create your file in it. This one is `js/demo/example/example.js`:

   ```js
   window.DemoExample = window.DemoExample || {};

   ((window, document) => {
     "use strict";

     // Your handlers go here
     console.log("Demo/Example loaded");
   })(window, document);
   ```

   `DemoExample` is a global object that holds your add-on's classes, so that their names can't clash with another add-on's.

4. In the template, load the file. The path is relative to `js`:

   ```html
   <xf:js src="demo/example/example.js" min="1" addon="Demo/Example" />
   ```

XenForo puts the script in the page's `<head>` and loads each file once, however many templates ask for it. When the template is loaded by AJAX, such as in an overlay, XenForo loads the file before it shows the content.

## Attributes of the tag

| Attribute | What it does |
| --- | --- |
| `src` | The files to load, separated by commas. |
| `min="1"` | Loads `example.min.js` in place of `example.js`, unless full JavaScript is on. |
| `prod`, `dev` | Files to load when full JavaScript is off (`prod`) or on (`dev`). Use them in place of `src`, not with it. `min` doesn't change the file names in `prod`. |
| `addon` | Your add-on's ID. With full JavaScript on, XenForo looks for the file in the add-on's `_files/js` directory, then in `js`, and the browser always gets the latest version. |
| `root="1"` | Makes paths relative to the board's root directory, not `js`. With full JavaScript on, it has no effect on a tag that also has `addon`. |
| `defer="0"` | Runs the file before XenForo's own JavaScript, so it can't use `XF.Element` or other parts of the framework. Leave this out for handlers. |

For example, this loads one combined file on a live board, and its two parts while you develop:

```html
<xf:js
  prod="demo/example/example-compiled.js"
  dev="demo/example/one.js, demo/example/two.js"
  addon="Demo/Example"
/>
```

For a few lines that need values from the template, put the code inside the tag. It runs once the page is ready. Escape each value for JavaScript:

```html
<xf:js>
  console.log("{$xf.visitor.username|escape('js')}");
</xf:js>
```

## Include the files in a release

A release contains only the add-on's own directory unless you list other files. In `build.json`, in the add-on's directory, list the JavaScript directory and ask for minified copies:

```json
{
  "additional_files": ["js/demo/example"],
  "minify": "*"
}
```

`"*"` minifies every file under `js` in the release. To create a combined file for `prod`, add a `rollup`. [Build an add-on release](../add-ons/build-a-release.md) covers `build.json` in full.

## Check that it worked

Open a page that uses the template, then open the browser's developer tools. The console shows "Demo/Example loaded". In the page's source, the script's address contains `js/devjs.php`, which means that full JavaScript is on.

If the console shows "Response for development JS is empty.", XenForo couldn't find the file, or it has no content. Check the path in `src`.

## Related

- [Write an XF.Element handler](./write-an-element-handler.md)
- [Write an XF.Event handler](./write-an-event-handler.md)
- [Development settings in config.php](../development-tools/config-settings.md): `fullJs` and the settings beside it
- [Add-on directory structure](../../concepts/add-ons/add-on-structure.md): what `_files` is for
