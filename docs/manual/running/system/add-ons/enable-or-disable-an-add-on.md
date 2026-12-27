---
title: Enable or disable an add-on
description: Turn an add-on off without uninstalling it, or turn it back on.
type: how-to
covers:
  - acp-task:XF:enable-or-disable-an-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Disabling an [add-on](../../../concepts/board/add-ons.md), a package that extends XenForo, switches its features off for everyone but keeps its settings and data. Do this to check whether it's causing a problem, or to stop using it for a while. When you enable it again, it carries on where it left off. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission.

## Before you start

Check whether any of your other add-ons need this one: their documentation should say. XenForo doesn't warn you when you disable an add-on that another one depends on.

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Add-ons > Add-ons**.
2. Select the gear icon beside the add-on. A menu opens.
3. Select **Disable** or **Enable**. The change is made straight away, without asking you to confirm.

If XenForo shows an error when you select **Enable**, the add-on stays disabled:

- **The message says that the add-on "requires" something:** install, upgrade or enable what it names first.
- **The message says that files are missing:** [upload the add-on's files](./install-an-add-on.md) again. They must be the same version as the one installed. On XenForo Cloud, see [Install an add-on on XenForo Cloud](./install-on-xenforo-cloud.md).

An add-on under **Legacy add-ons** works only with an older version of XenForo, so it has no **Enable** entry. You have to [upgrade it](./upgrade-an-add-on.md) to a version that works with yours.

## Check that it worked

In the list, a disabled add-on is faded and its name is crossed out. An enabled one looks normal.

Then open a page of the board where the add-on does something. While it's disabled, its features and pages are gone.

## Related

- [Disable all add-ons at once](./disable-all-add-ons.md): to find which add-on is causing a problem
- [An add-on has broken the board](../../../troubleshooting/add-ons/add-on-broke-the-board.md): if you can't open the admin control panel
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
- [Uninstall an add-on](./uninstall-an-add-on.md): to remove it and its data
