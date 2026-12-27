---
title: Merge outdated templates
description: After an upgrade, review templates whose master version changed since you customized them, and merge the changes automatically or by hand.
type: how-to
covers:
  - acp-task:XF:merge-outdated-templates
  - acp-navigation:XF:outdatedTemplates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

When you customize a [template](../../../../concepts/styles-and-languages/templates.md), your [style](../../../../concepts/styles-and-languages/styles.md) gets its own copy, which upgrades don't change. If an upgrade changes the original, your copy is [outdated](../../../../concepts/styles-and-languages/outdated-templates-and-phrases.md) and can miss fixes and features. Merging adds the original's changes to your copy and keeps yours. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

Do this soon after each XenForo or add-on upgrade. After one that leaves outdated templates, the front page of the admin control panel shows "There are templates that may be outdated. Click here to review them." Merging needs the earlier version of the original, which XenForo keeps for 30 days by default after the upgrade replaces it (the [Template history length](./view-template-history.md) option). After that, you have to [copy the changes by hand](#copy-the-changes-by-hand).

## Before you start

- [Back up your board](../../../../installing/back-up-and-move/back-up.md), or [export each style](../export-a-style.md) you're going to merge. An export is enough to keep a copy of your customizations.
- If someone else made the style, look for a version of it made for your XenForo version. [Importing it over the old one](../import-a-style.md) replaces the outdated templates, so you may not need to merge. It also replaces any changes you made in that style yourself.
- Don't edit an outdated template first. Saving it takes it off the list, even if it still lacks the changes.

## Steps

Merge automatically first, then deal with the templates that are left.

### Merge automatically

XenForo merges every template where your changes and the original's are in different places, and skips the rest.

1. In the admin control panel, go to **Appearance > Styles & templates > Outdated templates**. The list is grouped by style.
2. Select **Automatically merge** at the top of the page.
3. Select **Merge**, and keep the page open until it finishes.

You return to the list with the message "All automatically mergeable templates have been processed. Any remaining templates will need to be manually processed." Any templates still listed need you to choose what to keep, or to copy the changes by hand.

If you customize the same template in both a parent style and its child, merging the parent's copy can put the child's back on the list. Run the automatic merge again.

### Choose what to keep

On these screens, "parent" means the version yours is compared with: the original from XenForo or the add-on, or a parent style's copy if it has one.

1. In the list, select **Merge** at the end of the template's row. The merged template opens. Lines changed by you or by the upgrade are blue.
2. Find each yellow block. This is a conflict: you and the upgrade changed the same lines. The parent's version is above the buttons and yours is below. Select one:
   - **Resolve using parent version** drops your change.
   - **Resolve using custom version** keeps your change and leaves out the upgrade's.
   - **Resolve using both** puts the parent's lines first, then yours, and opens the text for you to edit into one working version.
3. To adjust a blue line or a resolved block, select it and edit the text. To choose again, reload the page. This clears all your choices.
4. Select **Merge**. The button works once every conflict is resolved.

### Copy the changes by hand

XenForo can't merge a template when it shows one of these messages:

- "No previous version of the parent could be found. Merging is not possible." The earlier original is no longer kept.
- "The custom template is out of date but has been edited more recently than the parent. Merging can only be done by hand." This happens when you import a style made for an older version.

1. In the list of outdated templates, select the template's name to open it in the editor.
2. Select **View custom changes** at the top of the page. Lines marked red are only in the parent's version, and lines marked green are only in yours.
3. Copy the red lines you need into your version. XenForo can't tell you which differences are yours and which came from the upgrade, so leave out any line you removed on purpose.
4. Select **Save and exit**.

## Check that it worked

**Outdated templates** shows "There are no outdated templates." Then open the pages that use the merged templates, in each style, and check that they look right and your customizations are still there. An automatic merge can join changes that don't work together.

## Undo the change

The version from before the merge is in the [template's history](./view-template-history.md), where you can restore it. The template won't be listed as outdated again until its original next changes, so to add this upgrade's changes later you have to copy them by hand.

## Related

- [Compare a template with its parent](./compare-a-template-with-its-parent.md)
- [Revert a template](./revert-a-template.md): use the original when you no longer need your customization
- [See what a style has customized](../see-what-a-style-has-customized.md)
- [Review outdated phrases](../../languages/review-outdated-phrases.md)
