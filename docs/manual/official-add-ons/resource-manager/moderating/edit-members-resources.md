---
title: Edit members' resources and updates
description: Correct another member's resource, icon, version number or updates, see earlier text, and delete old versions.
type: how-to
covers:
  - mod-action:XFRM:edit-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

As a [moderator](../../../moderating/concepts/moderators.md), you can correct a resource that another member added to [XenForo Resource Manager](../index.md): its title, description and other details, its icon, its [updates](../concepts/versions-and-updates.md) and its version number. You can also see what the text said before, and remove old versions. You need the **Edit any resources** [permission](../../../concepts/groups-and-permissions/permissions.md), except to delete a version.

Some changes are only for the author and the resource's [team](../concepts/resource-teams.md): replacing an uploaded file, posting an update, releasing a version and [changing the resource's type](../publishing/change-a-resource-type.md). Ask the author to make them. If the author has left, you can [reassign the resource](./reassign-a-resource.md) to someone else.

## Before you start

- Copy anything you might need before you change it. The title, tag line, links and other details aren't kept in the edit history, and XenForo doesn't keep an old icon.

## Steps

### Change the details

1. Open the resource, select the **•••** (**More options**) button near **Watch**, then select **Edit resource**.

2. Make your changes. Depending on the resource and its [category](../concepts/categories.md), the form has:

   - the [prefix](../publishing/choose-a-prefix.md), **Title**, **Tag line** (the one-line summary) and **Description**
   - **Version number**, for the current version
   - **External download URL**, or **External purchase URL** and **Price**
   - **Additional information URL** and **Alternative support URL**, which are the [links to other pages](../publishing/add-support-links.md)
   - [custom fields](../running/create-resource-fields.md) that administrators have added

3. To tell the author, select **Notify author of this action.** and enter a reason if you want to. XenForo doesn't mark the resource as edited, so they might not notice otherwise.

4. Select **Save**.

If the resource has a discussion thread that was created for it, a new title changes the thread's title too.

### Change the icon

1. Open the resource, select **•••**, then select **Edit resource icon**. It isn't there if an administrator has turned icons off.
2. Choose an image under **Upload a new icon** or **Upload a custom icon**, or select **Delete the current icon**.
3. Select **Save**. The author isn't told, and XenForo doesn't keep the old icon.

### Edit an update

1. Open the resource, then select the **Updates** tab.
2. Below the update, select **Edit**. On a narrow screen, select **•••** below it first.
3. Change the title or message. You can select **Notify author of this action.** here too.
4. Select **Save**.

### See what was changed before

1. Find the description on the **Overview** tab, or the update on the **Updates** tab.
2. Below it, select **History**. On a narrow screen, select **•••** first. The link is there only if the text has been edited and the board keeps edit history, which it does by default.

[View and compare edit history](../../../moderating/posts/edit-history.md) explains the list. This isn't the same as the **History** tab at the top, which lists the resource's versions.

### Delete an old version

You need the **Delete any resources** permission for this. You can't delete the current version.

1. Open the resource, then select the **History** tab. If there isn't one, the category doesn't use version numbers or the resource is [fileless](../concepts/resource-types.md).

2. Select the trash can icon in the version's row.

3. Enter a reason if you want to. If you see **Deletion type**, choose between hiding the version and erasing it.

   :::danger
   XenForo has no way to restore a deleted version, even one that was only hidden. Members can't download it any more. If you erase it, its files are gone for good.
   :::

4. Select **Delete**.

## Check that it worked

The resource's page shows the new details, icon or text. A deleted version is gone from the **History** tab or, if you hid it and can view deleted resources, faded.

## Undo the change

- **Description or update:** [revert to an earlier version](../../../moderating/posts/revert-an-edit.md) from its edit history. XenForo keeps old text for 60 days by default.
- **Title, tag line, links and other details:** edit them again. They aren't in the edit history.
- **Icon:** upload the old image again, if you have it.
- **Deleted version:** you can't restore it.

## Related

- [Manage resource tags and teams](./manage-tags-and-teams.md)
- [Change a resource's discussion thread](./change-the-discussion-thread.md)
- [Delete and restore resource updates](./delete-and-restore-updates.md)
