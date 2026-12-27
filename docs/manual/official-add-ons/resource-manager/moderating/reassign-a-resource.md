---
title: Reassign a resource to another member
description: Make a different member the owner of a resource, and tell both members about it.
type: how-to
covers:
  - mod-action:XFRM:reassign-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

The member who adds a resource in [XenForo Resource Manager](../index.md) owns it: their name is shown as its author, and they can edit it and post updates. [Moderators](../../../moderating/concepts/moderators.md) can make another member the owner, for example when the author leaves the board and someone else takes over the work. You need the **Reassign resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in the resource's [category](../concepts/categories.md).

## Before you start

- Ask the new owner first. XenForo doesn't ask them to accept.
- Check that they can look after the resource. To edit it and post updates, they need the **Update/edit own resources** permission in its category. XenForo doesn't check this.
- To reassign several resources at once, you also need **Use inline moderation on resources**.

Reassigning changes these:

- The new owner is the author of the whole resource, including the old owner's earlier updates and replies to reviews.
- The old owner can no longer edit it, unless they're a moderator with permission to. They don't become a member of its [team](../concepts/resource-teams.md), but the new owner can add them. Everyone else on the team stays.
- The [discussion thread](../concepts/discussion-threads.md) still belongs to the member who started it.

## Steps

1. Open the resource, select the **•••** (**More options**) button above the description, then select **Reassign resource**.
2. In **New owner**, type the member's name and select it from the suggestions.
3. Keep **Notify the current and new owners of this action.** selected to send an [alert](../../../using/notifications/read-your-alerts.md) to both members, and enter a reason if you want to. Both members see it. No alert is sent for a resource that's deleted or waiting for approval.
4. Select **Save**.

To give several resources to the same member, select them with [the checkboxes](./moderate-several-resources.md), choose **Reassign resources...** in the bar, then select **Go**. Fill in the same form and select **Confirm**.

"The requested user could not be found." means that no member has exactly that name.

## Check that it worked

The new owner's name is under the resource's title, and beside **Author** in the details next to the description (below it on a narrow screen).

## Undo the change

Reassign the resource to the old owner. If the member you made the owner was on the resource's team beforehand, they aren't on it any more, so the old owner has to add them again.

## Related

- [Add or remove resource team members](../publishing/manage-a-resource-team.md): let several members work on a resource without changing its owner
- [Move resources](./move-resources.md): change the category, not the owner
