---
title: Delete an old version
description: Take a version that's no longer current off your resource's History tab, so people can't download it.
type: how-to
covers:
  - feature:XFRM:delete-version
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Each time you [release a new version](./release-a-new-version.md) of a [resource](../index.md), the earlier ones stay on its **History** tab, where people can still download them. If you own the resource or belong to its [resource team](../concepts/resource-teams.md), you can delete a version that shouldn't be used any more, for example because it has a serious fault. You need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

- You can't delete the current version. To get rid of it, release another one first.
- If you own the resource, you can delete any older version. If you're in its team, you can delete only the versions you released yourself.
- Keep your own copy of the files, as you can't restore a deleted version.

## Steps

1. [Open your resource](../using/view-an-authors-resources.md) and select the **History** tab above the description. If there's no such tab, its [category](../concepts/categories.md) doesn't use version numbers or the resource has no file or purchase link, so there's nothing to delete.

2. Select the trash can icon in the version's row. The **Delete version** window opens.

3. Enter a **Reason for deletion** if you like.

   If you see **Deletion type** instead, you also have a moderator permission. Leave **Remove from public view** selected to keep the files where moderators can get them. **Permanently delete** removes them for good.

   :::danger
   XenForo has no way to restore a deleted version, even for a moderator.
   :::

4. Select **Delete**.

## Check that it worked

The version is no longer on the **History** tab. If you can view deleted resources and didn't permanently delete it, it's still listed there, but faded.

## Undo the change

You can't undo this. If people need the version after all, release its files again as a new version, which then becomes the current one. If you've lost the files, ask a [moderator](../../../moderating/concepts/moderators.md): those who can view deleted resources can still download them, unless the version was permanently deleted.

## Related

- [Read updates and version history](../using/read-updates-and-versions.md): what the **History** tab shows
- [Edit or delete a resource update](./edit-or-delete-an-update.md): remove the message that went with a version
- [Delete your resource](./delete-a-resource.md): remove all of it
