---
title: CSS and LESS in styles
description: "How XenForo builds your board's CSS from templates, how LESS reads your style properties, and where your own CSS belongs."
type: explanation
covers:
  - concept:XF:less-and-css
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

CSS is the code that tells a browser how a page looks: its colors, spacing and layout. XenForo writes most of its CSS in LESS, a language that adds variables and other shortcuts to CSS, and keeps it in [templates](./templates.md) that belong to a [style](./styles.md). Administrators and theme designers need to know how this works when a [style property](./style-properties.md) can't make the change they want.

Try a style property first. It's a setting with a form field, and it takes effect everywhere the value is used. Write your own CSS for the rest.

## Where your own CSS goes

Each style has a template named `extra.less`, which XenForo leaves empty for you. Editing it, like any template, needs the **Manage styles, style properties, and templates** [administrator permission](../groups-and-permissions/administrators.md). It's loaded on every page of the board after the other CSS templates, so when a rule of yours and a XenForo rule are equally specific, yours wins. Because the original is empty, there's nothing for a XenForo upgrade to change in it, so an upgrade doesn't make your copy [outdated](./outdated-templates-and-phrases.md).

Editing XenForo's own CSS templates, such as `message.less`, also works, but you then have to merge XenForo's changes into your copy after upgrades. [Add custom CSS to a style](../../running/appearance/styles/add-custom-css.md) has the steps for `extra.less`.

Like any template, `extra.less` passes from a parent style to its child styles. Once a child style has its own version, it uses that one alone, and CSS you add to the parent's version no longer reaches it. See [Parent and child styles](./style-inheritance.md).

## How a template becomes CSS

A template whose name ends in `.less` holds LESS, and one that ends in `.css` holds plain CSS. Page templates ask for the ones they need with `<xf:css src="…" />`, so a page loads the CSS for what it shows, plus the CSS that every page shares.

When a browser requests a `.less` template, XenForo runs any [template syntax](./template-syntax.md) in it, fills in the style properties, converts the LESS to CSS and stores the result. Saving a template or a style property makes XenForo build the CSS again, so there's nothing to rebuild by hand.

Ordinary CSS is also valid in a `.less` template in nearly every case. You can paste CSS into `extra.less` without learning LESS.

## Style properties in LESS

Every style property has a name, and LESS reads its value with `@xf-` in front of that name. This rule gives a box the style's text color and large padding:

```less
.my-notice
{
	color: @xf-textColor;
	padding: @xf-paddingLarge;
	border-radius: @xf-borderRadiusMedium;
}
```

If you later change the **Text color** property, the box changes with it. A fixed color such as `#141414` wouldn't. This matters most in a style with light and dark [variations](./style-variations.md): `@xf-textColor` follows the variation the visitor is using, while a fixed color stays the same in both and can become unreadable.

Some properties hold a group of CSS settings instead of one value, such as **Chips**, which controls how tags look. There are two ways to use those:

- `.xf-chip();` inserts all the settings in the group.
- `@xf-chip--background-color` reads one of them.

These forms work only in `.less` templates. In a page template, use the `property()` function, such as `{{ property('paddingLarge') }}`. A `.css` template doesn't read style properties with `@xf-`.

## LESS features you'll see

XenForo's templates use these parts of LESS throughout:

- **Nesting**: a rule inside another rule applies within it. `&` stands for the outer selector, so `&:hover` inside `.my-notice` means `.my-notice:hover`.
- **Variables**: names that start with `@` hold values. Those that start with `@xf-` are style properties. The others are set in the templates.
- **Mixins**: reusable sets of rules. XenForo's own start with `.m-`, such as `.m-clearFix();`, and are defined in the `setup.less` template, which is available to every `.less` template on the board.
- **Math**: put it in parentheses, such as `(@xf-paddingLarge * 2)`. Without them, LESS doesn't do the calculation.

To add variables or mixins of your own that several templates share, use the `setup_custom.less` template. Like `extra.less`, it's there for your additions.

## Right-to-left languages

When a [language](./languages.md) has its text direction set to right-to-left, XenForo flips the CSS from `.less` templates, so that `margin-left` becomes `margin-right`, for example. Write your rules for left-to-right text and they work in both directions. Plain `.css` templates aren't flipped.

## Mistakes in LESS

XenForo checks template syntax when you save, but not the LESS itself. If a `.less` template has a mistake, such as a missing brace, XenForo leaves that whole template out of the page's CSS and records the error in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md). So if all your custom CSS stops working at once, look for a mistake in your latest change to `extra.less`.

## Related

- [Add custom CSS to a style](../../running/appearance/styles/add-custom-css.md)
- [Customize style properties](../../running/appearance/styles/customize-style-properties.md)
- [Style property groups](../../reference/style-properties.md)
- [Upload an image for a style](../../running/appearance/styles/upload-a-style-image.md): to use an image in your CSS
- [LESS documentation](https://lesscss.org/): the language itself
