---
title: Compare a template with its parent
description: See the differences between a customized template and the parent style's version.
type: how-to
covers:
  - acp-task:XF:compare-a-template-with-its-parent
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When you customize a [template](../../../../concepts/styles-and-languages/templates.md), your [style](../../../../concepts/styles-and-languages/styles.md) gets its own copy of that page code. You can compare the copy with the [parent's version](../../../../concepts/styles-and-languages/style-inheritance.md): the one your style would use without it. Do this to see what was changed, or before you revert a template. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**.
2. Check the style named in the **Style:** menu above the list. To look at another style, choose it there. For an email template, also select the **Email** tab.
3. Select the template. Those customized in this style are shown in red. If the one you want is orange, the change was made in a parent style, so choose that style first.
4. Select **View custom changes** at the top of the page. The button is there only when this style has its own copy.

A window opens with the whole template and the differences marked.

### Read the comparison

| Line | Meaning |
| --- | --- |
| Red | In the parent's version, but not in yours |
| Green | In your version, but not in the parent's |
| No color | The same in both |

A line that you edited appears twice: the parent's version in red and yours in green.

The comparison can't tell you two things:

- **Who made the difference.** After an upgrade, a red line may be one you removed, or one that XenForo has since added to the original. [Merging an outdated template](./merge-outdated-templates.md) separates the two.
- **What you haven't saved.** The comparison uses the saved template, not what's in the editor.

## Check that it worked

The window's title starts with "Custom changes:" and names your template.

If nothing is colored, your copy is identical to the parent's. You can [revert it](./revert-a-template.md) without losing anything, and the style gets future updates to that template again.

If you see "This template does not have a parent version.", the template exists only in this style. Someone [added it](./add-a-template.md), or it's left over from an add-on or an earlier version of XenForo.

## Related

- [See what a style has customized](../see-what-a-style-has-customized.md): list every customized template in a style
- [View or restore a template's history](./view-template-history.md): compare with your own earlier versions
- [Revert a template](./revert-a-template.md)
