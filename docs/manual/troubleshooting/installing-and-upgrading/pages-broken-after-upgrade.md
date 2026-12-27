---
title: Pages look broken after an upgrade
description: Fix missing or misplaced parts of pages by updating outdated templates, styles and add-ons after upgrading XenForo.
type: troubleshooting
covers:
  - troubleshooting:XF:outdated-templates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

After an upgrade, parts of your board look wrong: buttons or features are missing, or layouts are out of place. A common cause is [outdated templates](../../concepts/styles-and-languages/outdated-templates-and-phrases.md). A [template](../../concepts/styles-and-languages/templates.md) holds the layout of part of a page. If you customized one and the upgrade changed the original, your copy doesn't get the change.

## Before you start

You need the **Manage styles, style properties, and templates** administrator permission, and **Manage add-ons** if you reach the [add-ons](../../concepts/board/add-ons.md) step. [Back up your board](../../installing/back-up-and-move/back-up.md) first.

:::note[XenForo Cloud]
On XenForo Cloud, outdated templates and add-ons can break pages too. To back up first, see [Back up now](../../xenforo-cloud/backups/back-up-now.md).
:::

To see whether your [style](../../concepts/styles-and-languages/styles.md) is the cause, [choose a style](../../using/settings/choose-a-style.md) that you haven't customized. If pages look right in it, start with the first section.

## Merge outdated templates

The admin control panel dashboard says "There are templates that may be outdated. Click here to review them." when this applies.

1. Go to **Appearance > Styles & templates > Outdated templates**.
2. Work through the list by following [Merge outdated templates](../../running/appearance/styles/templates/merge-outdated-templates.md).

Reload the pages that looked broken. The missing or misplaced parts should be back. To undo the fix, restore an earlier version from the [template's history](../../running/appearance/styles/templates/view-template-history.md).

## Update a third-party style

If someone else made your style, its author may have a version for your XenForo version.

1. Get the updated style from its author.

   :::danger
   Importing over your existing style can overwrite your changes to it. Back up first.
   :::

2. [Install the style](../../running/appearance/styles/import-a-style.md).

Reload the broken pages. To undo the fix, restore your backup.

## Update or disable add-ons

Add-ons can also need a newer version after a large upgrade. If an add-on stops you opening the admin control panel, turn it off as described in [An add-on has broken the board](../add-ons/add-on-broke-the-board.md), then go to step 4.

1. [Disable all add-ons](../../running/system/add-ons/disable-all-add-ons.md). Their features stop working for everyone while they're off.
2. Reload the broken pages. If they're now right, an add-on is involved.
3. Enable the add-ons again.
4. [Upgrade the add-ons](../../running/system/add-ons/upgrade-an-add-on.md) that have a newer version, or keep the faulty one [disabled](../../running/system/add-ons/enable-or-disable-an-add-on.md) and ask its author.

Reload the pages to check. To undo the fix, enable any add-on you left disabled. An add-on upgrade can only be reversed by restoring your backup.

## If buttons do nothing

If the page looks right but buttons and menus don't respond, or a pop-up mentions the browser console, something may be interfering with the page's scripts. See [If you use Cloudflare](../errors/unexpected-error.md#if-you-use-cloudflare).

## If none of these fixed it

Note your XenForo version, the pages affected, and whether the problem appears in an uncustomized style with add-ons disabled. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Merge outdated templates](../../running/appearance/styles/templates/merge-outdated-templates.md)
- [Outdated templates and phrases](../../concepts/styles-and-languages/outdated-templates-and-phrases.md)
- [Check a template modification](../../running/appearance/styles/templates/check-a-template-modification.md)
