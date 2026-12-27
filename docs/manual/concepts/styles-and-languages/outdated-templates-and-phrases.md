---
title: Outdated templates and phrases
description: "Why your customized templates and translated phrases become outdated after an upgrade, and what happens if you leave them."
type: explanation
covers:
  - concept:XF:outdated-templates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A customized [template](./templates.md) or [phrase](./phrases.md) is outdated when the original it was copied from has changed since you last edited your copy. It usually happens after you upgrade XenForo or an [add-on](../board/add-ons.md). It's normal, and it doesn't mean the upgrade failed, but administrators should review outdated templates after each upgrade because an old copy can hide fixes and features.

## Why customizations become outdated

When you customize a template, your [style](./styles.md) gets its own full copy, and the board uses that copy from then on. The same is true of a phrase in a [language](./languages.md). An upgrade updates the originals and leaves your copies alone, so your changes stay in place, but the copies don't receive what's new.

For example, you add a line to the template for the [thread](../content/threads-and-posts.md) page. The next XenForo version fixes a bug in that template. Boards without a customization get the fix. Yours keeps using your copy, with your line and the bug.

XenForo compares each copy with its parent: the version your style or language would use if you hadn't customized it. That's normally XenForo's or the add-on's original. If your style or language has a parent that customizes the same item, it's the parent's version. So editing a template in a parent style can make a child style's copy outdated without any upgrade.

Only items whose original changed are listed. A customized template that the new version didn't change stays up to date.

## Outdated templates

After an upgrade that leaves outdated templates, the front page of the admin control panel shows "There are templates that may be outdated. Click here to review them." The list is under **Appearance > Styles & templates > Outdated templates**, grouped by style.

If you leave a template outdated, the page still uses your copy. What goes wrong depends on what the original changed:

- **Nothing you'd notice**, if the change was small or cosmetic.
- **A missing fix or feature.** Whatever the new version changed in that template, including a security fix, isn't on your board.
- **A broken page or control**, if the rest of XenForo now expects something your copy doesn't have.
- **A missing add-on feature**, if a [template modification](./template-modifications.md) looks for text that's only in the new original.

[Merging](../../running/appearance/styles/templates/merge-outdated-templates.md) solves this: it combines your changes with the changes to the original. XenForo can merge automatically when the two don't change the same part of the template. Otherwise you choose what to keep. If you no longer need the customization, revert the template to use the original.

Don't leave it too long. To merge, XenForo needs the earlier version of the original, and it keeps replaced versions for 30 days by default (the **Template history length** option in the [admin control panel options](../../reference/options/admin-control-panel.md)). After that it can't merge, and you have to copy the changes across by hand.

## Outdated phrases

Outdated phrases carry less risk. A phrase holds only text, so an old one rarely breaks anything. The usual result is wording that no longer matches what a button or setting does. If the original gained a placeholder, such as `{name}`, your version doesn't show that detail until you add it.

XenForo doesn't show a message about outdated phrases on the front page. Check **Appearance > Languages & phrases > Outdated phrases** after an upgrade if you translate your board or have reworded phrases. There's no merge for phrases: open each one, compare your text with **Master value**, and save it. Saving takes it off the list, even if you change nothing.

A phrase that's new in the upgrade isn't outdated, so it isn't on this list. In a translated language, it appears in the original English, or in the parent language's text, until you [translate it](../../running/appearance/languages/translate-phrases.md) or install an updated [language pack](./languages.md#getting-a-translation).

## Having fewer outdated items

- Use [style properties](./style-properties.md) and the `extra.less` template where you can. Both keep your changes out of XenForo's templates. See [CSS and LESS in styles](./css-and-less.md).
- Revert customizations you no longer need.
- If the style or language came from someone else, look for a version made for your XenForo version before you merge by hand.

## Related

- [Merge outdated templates](../../running/appearance/styles/templates/merge-outdated-templates.md)
- [Review outdated phrases](../../running/appearance/languages/review-outdated-phrases.md)
- [Revert a template](../../running/appearance/styles/templates/revert-a-template.md)
- [See what a style has customized](../../running/appearance/styles/see-what-a-style-has-customized.md)
- [Parent and child styles](./style-inheritance.md)
