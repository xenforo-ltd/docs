---
title: Development settings in config.php
description: The config.php settings for development, debug and designer modes, JavaScript, template modification callbacks and container overrides.
type: reference
covers:
  - config:XF:development
  - config:XF:debug
  - config:XF:designer
  - config:XF:container
  - config:XF:enabletemplatemodificationcallbacks
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings turn on XenForo's tools for [add-on](../../../manual/concepts/board/add-ons.md) developers and style designers. They go in `src/config.php`, a file in the board's root directory, and take effect on the next page load. [Edit config.php](../../../manual/installing/config/edit-config-php.md) explains how to change it. Use them on a development board. [Development mode](../../concepts/add-ons/development-mode.md) and [Debug mode and error logging](../../concepts/add-ons/debugging.md) explain what the two main modes do.

## Debug mode

Debug mode shows errors, page times and database queries to every visitor, not only to administrators, so keep it off on a live board.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['debug']` | `false` | `true` shows full error details on the page, and adds the page's time, queries and memory use to the bottom. It also shows the **Debug options** group under **Setup > Options**, and keeps the board open when its files and database are different versions. |

See [Debug an add-on](./debug-an-add-on.md) for how to use it.

## Development mode

Development mode writes add-on data to files as you save it, and adds the **Development** menu to the admin control panel. The other settings here adjust it.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['development']['enabled']` | `false` | `true` turns on development mode, and debug mode with it. |
| `$config['development']['defaultAddOn']` | `''` | The ID of the add-on to select by default in admin control panel forms and `xf-make` commands, such as `'Demo/Example'`. |
| `$config['development']['skipAddOns']` | Not set | An array of add-on IDs whose [development output](../../concepts/add-ons/development-output.md) is neither written nor imported. When it isn't set, XenForo skips `'XF'`, its own data, and `'XF*'`, every add-on whose ID starts with `XF` and has no slash. |
| `$config['development']['unlistedAddOns']` | `[]` | An array of add-on IDs to leave out of the add-ons you can install on the **Add-ons** page. |
| `$config['development']['throwJobErrors']` | `false` | `true` makes an error in a [job](../../concepts/data/job-queue.md) stop the page or command that ran it. Normally XenForo logs the error, then retries or drops the job. |

Your own `skipAddOns` replaces the default list, so include the default entries. Otherwise XenForo starts writing files for its own data:

```php
$config['development']['enabled'] = true;
$config['development']['defaultAddOn'] = 'Demo/Example';
$config['development']['skipAddOns'] = ['XF', 'XF*', 'Demo/Other'];
```

## JavaScript

These settings are for add-ons that have their own JavaScript: see [Add JavaScript to an add-on](../javascript/add-javascript.md). They work without development mode.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['development']['fullJs']` | `false` | `true` loads the original JavaScript files instead of the minified ones. An add-on's files load from its `_files/js` folder, or from `js` if they aren't there. |
| `$config['development']['fullJsAutoUpdate']` | `false` | With `fullJs`, `true` gives files loaded from `js` a different address each time they change, so your browser doesn't use an old copy. |
| `$config['development']['closureCompilerPath']` | `null` | The path to a Closure Compiler `.jar` file on your computer, used to minify JavaScript when you [build a release](../add-ons/build-a-release.md). It needs Java. When it's `null`, XenForo sends the files to its own online service. |
| `$config['development']['fullEditorJs']` | `false` | For XenForo's own use. Leave it off: the files it loads aren't included with XenForo. |

## Designer mode

Designer mode is for [styles](../../../manual/concepts/styles-and-languages/styles.md). It keeps a style's templates and style properties as files, so you can edit them in your own editor.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['designer']['enabled']` | `false` | `true` allows designer mode. You then turn it on for each style with the [`xf-designer:enable`](../../../manual/reference/commands/xf-designer.md) command. |
| `$config['designer']['basePath']` | `'src/styles'` | The folder that holds the files, with a folder in it for each style. A relative path starts at the board's root directory. |

## Template modification callbacks

A [template modification](../../../manual/concepts/styles-and-languages/template-modifications.md) changes a template without editing it. One type, a callback, runs a PHP method to make the change.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableTemplateModificationCallbacks']` | `true` | `false` stops template modifications from running PHP. Those modifications then change nothing. Other types still work. |

XenForo applies modifications when it processes a template, not on each page view. After you change this setting, apply it to the templates already processed:

```bash
php cmd.php xf-dev:recompile-templates
```

This command needs development mode.

## Container overrides

XenForo builds its main objects, such as the database connection and the mailer, in a [service container](../../concepts/architecture/app-and-container.md). This setting replaces entries in it.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['container']` | `[]` | An array of container keys and their replacements. A replacement is a value, or a function that receives the container and returns the object. |

For example, this makes XenForo process images with GD, whatever the board's options say:

```php
$config['container']['imageManager.defaultDriver'] = 'gd';
```

This affects only the board whose `config.php` it's in. To change XenForo's behavior in an add-on, [extend a class](../extending/extend-a-class.md) or [listen to a code event](../extending/listen-to-a-code-event.md). A wrong value can stop every page from loading. If that happens, remove the line.

## Related

- [Turn on development mode](../../get-started/turn-on-development-mode.md)
- [The config.php file](../../../manual/installing/config/index.md): all the other settings
- [Email settings in config.php](../../../manual/installing/config/email.md): stop a development board from sending email
- [Security settings in config.php](../../../manual/installing/config/security.md): change the cookie prefix when two boards share a domain
