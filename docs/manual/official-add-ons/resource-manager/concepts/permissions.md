---
title: About Resource Manager permissions
description: How user group and per-category permissions decide who can view, download, post, update and review.
type: explanation
covers:
  - concept:XFRM:permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

The [Resource Manager](../index.md) adds its own [permissions](../../../concepts/groups-and-permissions/permissions.md) to your board. They decide who can view resources, download them, add their own and review other people's. You set them for a [user group](../../../concepts/groups-and-permissions/user-groups.md) or one member, either for every resource or for one category. Administrators need to know how the two levels fit together, because a setting on a category can't always undo a global one.

## Global permissions

Global permissions are the starting point for every [resource category](./categories.md). They're set with the rest of the board's permissions: in the [admin control panel](../../../running/system/admin-control-panel/index.md), under **Groups & permissions > Permissions > User group permissions**, in each group's **Resource permissions** section. See [Set up resource permissions](../running/set-up-resource-permissions.md).

**View resources** opens the Resource Manager itself. Someone who doesn't have it globally can't open any resource page, even if a category says **Yes** for them. This is different from forums, where you can let a group into one forum and nothing else.

## Category permissions

Under **Groups & permissions > Permissions > Resource category permissions**, you can change the result for one category. These work like [node permissions](../../../concepts/groups-and-permissions/node-permissions.md) in forums:

- **Yes** or **No** replaces the global result.
- A global [**Never**](../../../concepts/groups-and-permissions/permission-values.md) can't be changed.
- Categories inside take on the new result, unless they set their own.
- Someone who can't view a category can't view the categories inside it, whatever those say.

A category can also be marked as a **Private category**. Then nobody can view it unless **View resources** is **Yes** there for them or one of their groups. To make a section for paying members, for example, leave **View resources** as **Yes** globally, make the section's category private, and set **Yes** on it for their group.

## What members need

Everything in this table also needs **View resources**.

| To do this | A member needs |
| --- | --- |
| Download or buy a resource | **Download resources** |
| Read all of a [resource without a file](./resource-types.md) | **Download resources**, unless an administrator has turned the limit off. Others see the first 250 characters by default |
| Add a resource | **Create resources**, in a category that accepts at least one type of resource |
| Edit their own resource, post an [update or release a version](./versions-and-updates.md) | **Update/edit own resources** |
| Delete their own resource | **Delete own resources** |
| [Rate and review](./reviews-and-ratings.md) | **Rate resources** and **Download resources** |

Authors can always download their own resources. Members of a [resource team](./resource-teams.md) use these "own" permissions on the team's resource too, except for deleting it.

If you allow **Create resources** in some categories but not globally, the **Add resource...** button is missing from the main **Resources** page. Members find it in those categories instead.

## Permissions from outside the Resource Manager

Two of the board's general permissions matter here, and neither can be set for a category:

- **Submit content without approval**: without it, a member's new resources, updates and versions wait for a [moderator](../../../moderating/concepts/moderators.md) to approve them. A category can also be set to [hold everyone's resources for approval](../running/hold-resources-for-approval.md). People with **Approve / unapprove resources** don't have to wait.
- [**Bypass user privacy**](../../../moderating/concepts/bypassing-member-privacy.md): shows who wrote an anonymous review.

## Moderator permissions

Permissions to edit, delete, approve, move and reassign other people's resources are listed separately, under **Resource moderator permissions**. They can be set globally or for a category. For [deleted and unapproved resources](./hidden-resources.md), set the permissions to view them globally, because the lists of resources ignore the category's value.

## Related

- [Set up resource permissions](../running/set-up-resource-permissions.md)
- [Set resource category permissions](../running/set-category-permissions.md)
- [Analyze a member's permissions](../../../running/members/groups-and-permissions/analyze-permissions.md)
- [Resource Manager permissions](../reference/permissions.md): every permission
