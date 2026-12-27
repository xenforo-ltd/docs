---
title: Use icons in an add-on
description: Use Font Awesome icons in templates and make sure the icons an add-on uses are included in the icon sprite.
type: how-to
covers:
  - extension-point:XF:icons
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

XenForo includes the Font Awesome 5 icons, so an add-on can use them without shipping any files. To keep pages small, XenForo finds the icons that a board uses and puts them in sprites: files in `data/icons` that hold many icons each. As an add-on developer, you need to write icons in a form that XenForo can find. This matters most in JavaScript, where an icon that isn't in a sprite doesn't appear.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md).
- Find the icon's name in the [Font Awesome 5 search](https://fontawesome.com/v5/search). Its class is the name with `fa-` in front, such as `fa-star`.

An icon can come in several variants: light (`fal`), regular (`far`), solid (`fas`) and duotone (`fad`). Logos are in brands (`fab`). Without a variant, an icon uses the style's **Font Awesome weight** [style property](../../../manual/concepts/styles-and-languages/style-properties.md), so leave it out unless you need a particular one. Always give the variant for a logo.

## Steps

Add the icon in the form for the place you need it.

### In a template

Use `<xf:fa>`, or the `fa` attribute of a tag that has one, such as `<xf:button>`:

```html
<xf:fa icon="fa-star" />
<xf:fa icon="fab fa-github" title="GitHub" />
<xf:button href="{{ link('demo-example/add') }}" fa="fa-plus">{{ phrase('demo_example_add_item') }}</xf:button>
```

For common actions, `<xf:button>` also has an `icon` attribute with a name such as `add`, `edit` or `delete`.

### In a phrase

Write `{icon::star}`, or `{icon:fas::star}` for a variant, in the text of the [phrase](./add-a-phrase.md).

### In LESS

Use a mixin with a `@fa-var-` variable. To choose a variant, add the variant's full name, as in `@fa-var-solid-star` for solid:

```less
.demoExample-featured
{
	.m-faBefore(@fa-var-star);
}
```

A mixin is a reusable set of rules. `.m-faAfter()` puts the icon after the element's contents, and `.m-faIcon()` works inside your own `:before` or `:after` rule. LESS loads each icon from its own file, so it doesn't need a sprite.

### In JavaScript

`XF.Icon.getIcon()` returns the icon's HTML:

```js
const icon = XF.Icon.getIcon('solid', 'star')
```

The search for the icons that a board uses is called icon analysis. It reads the `.js` files in the board's `js` directory, where you [put an add-on's JavaScript](../javascript/add-javascript.md), but not the add-on's `_files` directory. For it to find yours:

- Write both values in quotation marks, not in variables.
- Write the name without `fa-`.
- Write the variant in full: `light`, `regular`, `solid`, `duotone` or `brands`. `getIcon()` also accepts `default`, for the style's own weight, but the analysis records it as `regular`. The icon is then missing in a style that uses another weight.

Installing an add-on doesn't make XenForo read its scripts, so start the analysis from your [Setup class](../add-ons/write-a-setup-class.md):

```php
public function postInstall(array &$stateChanges)
{
	\XF::repository(\XF\Repository\IconRepository::class)->enqueueUsageAnalyzer();
}

public function postUpgrade($previousVersion, array &$stateChanges)
{
	\XF::repository(\XF\Repository\IconRepository::class)->enqueueUsageAnalyzer();
}
```

## Include icons that XenForo can't find

XenForo can't find an icon whose name is in a variable or is chosen by PHP code. In a template, it still appears: XenForo puts the whole drawing in the page, which makes the page larger. In JavaScript, it's missing.

To put such icons in the sprites, [listen to the code event](../extending/listen-to-a-code-event.md) `icon_usage_analyzer_extra` and add their classes. Installing an add-on doesn't add these either, so the calls in your Setup class are needed here too:

```php
public static function iconUsageAnalyzerExtra(array &$icons)
{
	$icons[] = 'fa-star';
	$icons[] = 'fas fa-heart';
}
```

If the icons come from your own database records, use the `icon_usage_analyzer_steps` event to add a step that reads them.

## Check that it worked

XenForo looks for icons again when you save a template, phrase or template modification. After you change a script or a listener, run this in the board's root directory:

```bash
php cmd.php xf-dev:analyze-icons
```

It ends with `Icons analyzed.` Reload the page, then inspect the icon in your browser. An icon from a sprite contains a `<use>` element. One that's drawn in the page contains `<path>` elements instead. Duotone icons in templates are always drawn in the page.

If the icon is blank, check its name, and that the icon exists in that variant.

## Related

- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of both icon events
- [Appearance options](../../../manual/reference/options/appearance.md): **Additional icons to include in sprites**, which an administrator can fill in
- [xf-rebuild commands](../../../manual/reference/commands/xf-rebuild.md): the same analysis on a live board, without development mode
- [Add CSS and LESS to an add-on](./add-css-and-less.md)
