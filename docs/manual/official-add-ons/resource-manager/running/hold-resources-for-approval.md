---
title: Hold resources for approval
description: Make a category queue new resources or updates for moderation.
type: how-to
covers:
  - acp-task:XFRM:moderate-category-submissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

You can make everything added to a [resource category](../concepts/categories.md) wait for a [moderator](../../../moderating/concepts/moderators.md) before other members see it. This suits a category of files that you want someone to check first. New resources and later updates have separate settings, so you can hold one or both. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The settings apply to nearly everyone. Only members with the **Approve / unapprove resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in the category, who are normally its moderators, skip the wait.

To hold what certain members post in every category and forum, set the **Submit content without approval** permission to **Never** for a [user group](../../../concepts/groups-and-permissions/user-groups.md) they're in instead. See [Set user group permissions](../../../running/members/groups-and-permissions/set-user-group-permissions.md).

## Before you start

Make sure that someone can approve what's added. They need to be a moderator, with the **View unapproved resources** and **Approve / unapprove resources** permissions in the category.

## Steps

1. In the admin control panel, go to **Resources > Resource categories**, then select the category.
2. Select one or both of these:
   - **Always moderate resources posted in this category** holds each new resource.
   - **Always moderate resource updates posted in this category** holds each [update and new version](../concepts/versions-and-updates.md) of a resource that's already there. Until a new version is approved, people download the previous one.
3. Select **Save**.

Resources that are already public stay public. Editing a resource's title or description isn't held by either setting. Categories inside this one aren't affected: each has its own settings.

### If the category creates discussion threads

When a resource is held, the [discussion thread](./create-discussion-threads-automatically.md) made for it is held too, as a separate item in the approval queue. With the default settings, approving the resource doesn't approve the thread, so approve both. Your moderators also need permission to approve threads in that forum.

Until the resource is approved, its thread's title ends with `[Deleted]`, unless you've changed the **Resource deletion thread action** [option](../reference/options.md). Approving the resource corrects the title.

In the same way, a held update also puts the post about it in the thread on hold.

## Check that it worked

Log in to the board as a member who isn't a moderator and add a resource to the category. Its page shows "Awaiting approval before being displayed publicly."

Then log in as a moderator and select **Approval queue** at the top of the page. The resource is listed there.

## Undo the change

Edit the category again, clear the settings and select **Save**. Anything already waiting still needs to be approved or deleted.

## Related

- [Approve resources, updates and versions](../moderating/approve-resources.md): what moderators do next
- [Deleted and unapproved resources](../concepts/hidden-resources.md): who can see a resource that's waiting
- [Require approval for posts in a forum](../../../running/forums-and-content/nodes/require-approval-in-a-forum.md): the same settings for a forum
