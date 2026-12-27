---
title: Approve resources, updates and versions
description: Let members see content that's waiting for a moderator, or hide something until it has been checked.
type: how-to
covers:
  - mod-action:XFRM:approve-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

[XenForo Resource Manager](../index.md) can hold a member's resource, or an [update or new version](../concepts/versions-and-updates.md) of it, until a [moderator](../../../moderating/concepts/moderators.md) has checked it. Approving it shows it to everyone who can view the [category](../concepts/categories.md). Unapproving does the opposite: it hides something that's already visible until someone approves it. You need the **Approve / unapprove resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

Content is held for one of these reasons:

- The category is set to [hold resources or updates](../running/hold-resources-for-approval.md). The setting for updates covers new versions too.
- The member doesn't have the **Submit content without approval** permission, which also covers forum posts.
- A [spam check](../../../running/spam-and-safety/spam/set-up-spam-checks.md) held the resource or update.
- A moderator unapproved it.

## Before you start

You need the **View unapproved resources** and **Approve / unapprove resources** permissions, which cover updates and versions as well. To use the checkboxes, you also need **Use inline moderation on resources**.

## Steps

### Approve from the approval queue

The [approval queue](../../../moderating/approvals/approval-queue.md) lists the waiting content that you have permission to decide on, from the whole board. Only people set up as moderators can open it. It's the only place where you can approve a version.

1. Select **Approval queue** in the [staff bar](../../../moderating/basics/staff-bar.md) at the top of the page.

2. Find the entry. It says whether it's a **Resource**, a **Resource update** or a **Resource version**. For a version, select **Download** to check the file. When an author posts a new version and an update together, each has its own entry.

   :::danger
   If you select **Delete** for a version, it can't be restored.
   :::

3. Select **Approve** if you accept it, or **Delete** to hide it from members.

4. If the resource has a [discussion thread](../concepts/discussion-threads.md), look for a matching entry from the forum. XenForo holds the thread along with a new resource, and the post that announces an update along with the update. Approving the resource or update doesn't normally approve these, so approve them too.

5. Select **Save** at the bottom of the page.

### Approve one resource

1. Open the resource. A held one says "Awaiting approval before being displayed publicly."
2. Select **Approve**, near **Watch**.
3. Select **Save** to confirm.

### Approve or unapprove one update

1. Open the resource, then select the **Updates** tab.
2. Below the update, select **Approve** or **Unapprove**. On a narrow screen, select **•••** below it first. The change happens at once.

### Approve or unapprove resources with the checkboxes

This is the only way for a moderator to unapprove a resource.

1. Select the checkbox on each resource. [Moderate several resources at once](./moderate-several-resources.md) says where to find it.
2. In the bar that opens, open **Choose action...** and choose **Approve resources** or **Unapprove resources**.
3. Select **Go**. The change happens at once.

You can't unapprove a version. To withdraw a bad one, unapprove the whole resource, or [delete the version](./edit-members-resources.md#delete-an-old-version) once the author has replaced it.

## Check that it worked

The notice about approval is gone from what you approved, and the newest approved version's number is at the top of the resource's page. A resource or update you unapproved has the notice, and it's in the approval queue.

XenForo doesn't tell the author in either case. It does notify members who [watch](../using/watch-resources.md) the resource or category when you approve a resource, or an update that's the resource's latest.

By default, unapproving a resource also locks the discussion thread that was created for it and adds `[Deleted]` to the thread's title. Approving the resource reverses both.

## Undo the change

Use the opposite action. You can [restore a resource](./delete-and-restore-resources.md) or [update](./delete-and-restore-updates.md) that you deleted in the approval queue, but not a version. [Alerts](../../../using/notifications/read-your-alerts.md) that members had about a resource you unapproved don't come back when you approve it again.

## Related

- [Deleted and unapproved resources](../concepts/hidden-resources.md): who can see content that's held
- [Delete and restore resources](./delete-and-restore-resources.md)
