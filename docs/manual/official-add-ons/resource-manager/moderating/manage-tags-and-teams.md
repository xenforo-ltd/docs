---
title: Manage resource tags and teams
description: Edit the tags on another member's resource, or remove members from its team.
type: how-to
covers:
  - mod-action:XFRM:resource-tags-team
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

[Moderators](../../../moderating/concepts/moderators.md) can change the tags and the team of another member's resource in [XenForo Resource Manager](../index.md). [Tags](../../../using/posting/tag-a-thread.md) are keywords that help people find it, and you might correct a misspelled one. Its [team](../concepts/resource-teams.md) is a group of members who can edit it and post updates as if it were their own, and you might remove someone who misuses that. Editing tags takes the **Manage any tags** [permission](../../../concepts/groups-and-permissions/permissions.md), and removing team members takes **Reassign resources**.

## Before you start

Permissions can differ between [categories](../concepts/categories.md).

- **To edit tags**, you need **Manage any tags**, and an administrator must have [turned on tagging](../../../running/forums-and-content/threads/turn-on-tagging.md). With only **Tag any resource**, you can add tags, but remove only the ones you added. To add a tag that nobody has used yet, you also need **Create new content tag**.
- **To remove team members**, you need **Reassign resources**, and an administrator must have turned on [**Enable resource teams**](../reference/options.md), which is off by default.

## Steps

### Edit the tags

1. Open the resource.
2. Below its title, select the tag icon beside the list of tags. If it has no tags, the list says **None**. The **Edit tags** window opens.
3. To remove a tag, select the cross on it. To add one, type it in **Tags**, followed by a comma, or select a suggestion.
4. Select **Save**.

Tags listed under **Uneditable tags** were added by someone else, and you don't have the permission to remove them.

XenForo refuses the change if it leaves the resource with fewer tags than its category requires, or with more than the board allows. There's also a limit on how many tags one member can add, unless you have **Bypass user content tag limit**. The message tells you the number.

### Remove team members

1. Open the resource, select the **•••** (**More options**) button above the description, then select **Manage resource team**. If it isn't there, the resource has no team members for you to remove.
2. Under **Remove members**, select each member you want to remove.
3. Select **Save**.

They can no longer edit the resource or post updates. XenForo doesn't send them an alert, so [send a direct message](../../../using/direct-messages/send-a-direct-message.md) if they should know why. The updates they posted stay.

You can't add members to another member's team. Only the owner can, if they have the **Manage team for own resources** permission.

## Check that it worked

The new tags are in the list below the title. The members you removed are no longer under **Resource team**, which is beside the description (below it on a narrow screen). Only moderators with **Reassign resources** and the resource's owner and team see that list.

## Undo the change

- **Tags:** open **Edit tags** again and put the old tags back. XenForo doesn't keep a list of the tags you removed.
- **Team members:** ask the owner to [add them again](../publishing/manage-a-resource-team.md).

## Related

- [Add, edit or delete tags](../../../running/forums-and-content/threads/manage-tags.md): for administrators, to rename or delete a tag everywhere it's used
- [Reassign a resource to another member](./reassign-a-resource.md): change the owner
- [Edit members' resources and updates](./edit-members-resources.md)
