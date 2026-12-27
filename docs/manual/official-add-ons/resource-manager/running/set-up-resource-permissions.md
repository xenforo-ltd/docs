---
title: Set up resource permissions
description: Decide who can view, download, post, review and react, and review the defaults after installing.
type: how-to
covers:
  - acp-task:XFRM:set-up-group-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Resource [permissions](../../../concepts/groups-and-permissions/permissions.md) decide who can view, download, add, review and react to resources in the [Resource Manager](../index.md). You set them for each [user group](../../../concepts/groups-and-permissions/user-groups.md), a named set of members. Review them after you install the add-on, because it gives members most of these permissions straight away. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Write down any values you're about to change. XenForo doesn't keep the old ones.

### What a new Resource Manager allows

When you install it, the Resource Manager copies its permissions from similar ones your board already has. A group with **Post new thread**, for example, gets **Create resources**. With XenForo's standard permissions, the result is:

| Group | What it can do |
| --- | --- |
| **Unregistered / Unconfirmed** (guests) | View resources and the images in them, but not download files |
| **Registered** (everyone with a confirmed account) | Also download, [react](../../../concepts/content/reactions.md), rate, add resources with images and [tags](../publishing/tag-a-resource.md), reply to reviews of their own resources, and update, edit and delete their own resources |

Staff who had a forum [moderator](../../../moderating/concepts/moderators.md) permission across the whole board, such as **Edit any post**, get the matching resource ones.

The install doesn't give these to anyone, so set them yourself if you want them: **Upload video/audio with updates/resources**, **Tag any resource** and **Manage tags by others in own resource**.

## Steps

1. In the admin control panel, go to **Groups & permissions > Permissions > User group permissions**, then select the group.
2. Scroll down to the **Resource permissions** section.
3. Choose **Yes**, **No** or **Never** for each permission you want to change. The table below says which permission does what. See [Permission values](../../../concepts/groups-and-permissions/permission-values.md) for how they combine when a member is in several groups.
4. Select **Save**.

The permissions under **Resource moderator permissions** let people moderate other members' resources, so give them to staff groups only.

These are the permissions to check first:

| To decide who can | Permission |
| --- | --- |
| See the **Resources** tab and open resources | **View resources** |
| Download files, and follow links to download or buy | **Download resources** |
| Add resources | **Create resources** |
| Post updates and new versions of their own resources, and edit them | **Update/edit own resources** |
| Rate and review resources | **Rate resources** |
| React to resources and updates | **React to resources/updates** |

Some of these depend on each other or on another setting:

- To rate a resource, a member needs **Download resources** as well as **Rate resources**.
- Without **Download resources**, people see only the first 250 characters of a [fileless resource](../concepts/resource-types.md), such as a guide. To change this, go to **Setup > Options > XenForo Resource Manager** and edit **Limit viewing of fileless resources without download permissions**.
- Guests must register and log in before they can add, rate or react to resources, whatever you set.
- New resources appear without a moderator's approval if the member has **Submit content without approval**, under **General permissions**. That permission covers the whole board. To check only resources, [hold them for approval](./hold-resources-for-approval.md) by category.

## Check that it worked

[Analyze the permissions](../../../running/members/groups-and-permissions/analyze-permissions.md) of a member of the group, on the **Global permissions** tab. **Resource permissions** shows the final result for each one. This needs the **Manage users and moderators** admin permission.

## Undo the change

Open the same group, set the permissions back to the values you wrote down and select **Save**.

## Related

- [Set resource category permissions](./set-category-permissions.md): different rules for one category
- [About Resource Manager permissions](../concepts/permissions.md)
- [Resource Manager permissions](../reference/permissions.md): every permission and its values
- [Set permissions for one member](../../../running/members/groups-and-permissions/set-permissions-for-one-member.md)
