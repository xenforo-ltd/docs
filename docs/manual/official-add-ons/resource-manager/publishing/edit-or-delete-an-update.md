---
title: Edit or delete a resource update
description: Correct or remove an update you posted on a resource, and find out who can see its earlier text.
type: how-to
covers:
  - feature:XFRM:edit-delete-update
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

You can correct an [update](./post-an-update.md), a titled message on a resource in [XenForo Resource Manager](../index.md), or remove one you no longer want people to see. You need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

If the resource has a [team](../concepts/resource-teams.md), the author and every team member can edit any of its updates. The author can delete any update, and a team member can delete only their own.

## Steps

Open the resource (the [**Your resources**](../using/view-an-authors-resources.md) page lists yours), then select the **Updates** tab and find the update. The **Edit** and **Delete** links are below its message. On a narrow screen, such as a phone, select **•••** there first.

### Edit an update

1. Select **Edit**. The form opens in place of the update.
2. Change the **Title** or the message. If you can [attach images](../../../using/editor/attach-files.md), you can add or remove them here too.
3. Select **Save**.

An edit doesn't send alerts, or move the resource up the list. If people need to know about the correction, post another update.

### Delete an update

1. Select **Delete**.
2. If you want to, enter a **Reason for deletion**. Moderators can see it.
3. Select **Delete**. You can't bring the update back yourself.

Deleting an update doesn't delete a [version](./delete-an-old-version.md) that you released with it.

## Check that it worked

An edited update shows the new text. A deleted one is gone from the **Updates** tab. If it was the only update, the tab is gone too.

If the resource has a [discussion thread](../concepts/discussion-threads.md), the reply that XenForo posted there about the update stays as it was. It's in the resource author's name: if that's you, edit or delete that [post](../../../using/posting/edit-your-post.md) separately.

## Undo the change

To undo an edit, edit the update again. XenForo keeps the earlier text of the message, for 60 days by default, but not earlier titles. You can't open this history yourself: it needs the **Edit any resources** permission, which is meant for moderators. They select **History** below the update, and can [read an earlier version](../../../moderating/posts/edit-history.md) or [restore it](../../../moderating/posts/revert-an-edit.md).

To get a deleted update back, ask a [moderator](../../../moderating/concepts/moderators.md) to [restore it](../moderating/delete-and-restore-updates.md).

## Related

- [Edit your resource](./edit-a-resource.md): change the description, which isn't an update
- [Contact the board](../../../using/getting-around/contact-the-board.md): reach the people who run it
