---
title: Add or remove resource team members
description: Let up to 10 other members help to maintain your resource, or remove them from its team.
type: how-to
covers:
  - feature:XFRM:manage-team
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

If other people help with your [resource](../index.md), add them to its [resource team](../concepts/resource-teams.md). Team members can edit the resource, post updates, release versions and reply to reviews, as far as their own permissions allow. They can't delete the resource or change the team. Only the resource's owner can add members, and needs the **Manage team for own resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

- The board must have teams switched on, and they're off by default. An administrator can go to **Setup > Options > XenForo Resource Manager** and turn on **Enable resource teams**.
- Ask people before you add them. They join straight away, without being asked to accept.
- You can have up to 10 team members, not counting yourself.

## Steps

These steps are for the resource's owner. Some moderators can also remove members.

### Add team members

1. [Open your resource](../using/view-an-authors-resources.md), then open the **•••** (**More options**) menu above the description and select **Manage resource team**.
2. In **Add members**, start typing a member's name and select it from the list. Repeat this for each person.
3. Select **Save**.

Each person gets an [alert](../../../using/notifications/read-your-alerts.md) to say that you added them.

If you see "You may not add the following team members to this resource:", the members listed [ignore](../../../using/profiles/ignore-a-member.md) you, so you can't add them.

### Remove team members

1. Open the **•••** (**More options**) menu and select **Manage resource team**.
2. Under **Remove members**, tick each person you want to remove.
3. Select **Save**.

XenForo doesn't tell the people you remove. The updates, versions and replies they posted stay on the resource.

## Check that it worked

The **Resource team** list on the **Overview** tab shows who's in the team. It's in the details beside the description, or below the description on a narrow screen. Only the owner, the team and some moderators can see it. With nobody in the team, there's no list.

## Related

- [Leave a resource team](./leave-a-resource-team.md): for a team member who wants to stop
- [Reassign a resource to another member](../moderating/reassign-a-resource.md): how a moderator can give the resource a new owner
- [Manage resource tags and teams](../moderating/manage-tags-and-teams.md): for moderators
