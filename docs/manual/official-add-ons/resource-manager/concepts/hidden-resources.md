---
title: Deleted and unapproved resources
description: What resource moderators can see that others cannot.
type: explanation
covers:
  - concept:XFRM:view-hidden-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Some content in the [XenForo Resource Manager](../index.md) is hidden from most people: items that were deleted, and items waiting for approval. [Moderators](../../../moderating/concepts/moderators.md) need to see it to do their work, and administrators decide who can, with two [permissions](./permissions.md): **View deleted resources** and **View unapproved resources**.

## Who can see what

| Content | **View deleted resources** shows it when it's deleted | **View unapproved resources** shows it when it's unapproved |
| --- | --- | --- |
| Resources | Yes | Yes |
| [Updates and versions](./versions-and-updates.md) | Yes | Yes |
| [Reviews](./reviews-and-ratings.md) | Yes | Reviews never wait for approval |

"Deleted" means [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md): hidden, but still stored. Nobody can see permanently deleted content, because it's gone. The author can't see their own resource once it's deleted, unless they have the permission.

"Unapproved" means [waiting for a moderator](../../../concepts/content/content-states.md). The author can see their resource, update or version while it waits, without any permission. So can the rest of its [team](./resource-teams.md).

Hiding a resource hides everything in it. While a resource is deleted, its updates, versions and reviews are hidden too, even though none of them was deleted.

## How hidden content looks

People with these permissions see hidden resources in the usual lists. Each one's row in the list is marked with a trash can if the resource is deleted, or a shield if it's unapproved. A deleted resource's row also says who deleted it, when, and the reason if they gave one.

The resource's page has the same details above the description. An unapproved resource says "Awaiting approval before being displayed publicly." instead. Hidden updates and deleted reviews have a similar notice on the **Updates** and **Reviews** tabs, so a moderator may count more items there than a member does.

Unapproved items are also in the [approval queue](../../../moderating/approvals/index.md), for people who can approve them.

## Who has these permissions

Installing the add-on copies both from the matching forum permissions, so staff who can see deleted and unapproved threads can usually see hidden resources too.

Set them for the whole Resource Manager, not for a single [category](./categories.md). The lists of resources check only the global value. Someone with the permission in one category alone can open a hidden resource there from a link, but doesn't see it in the lists.

Seeing hidden content doesn't let anyone change it. Restoring a resource, update or review needs **Undelete resources**, approving needs **Approve / unapprove resources**, and permanently deleting someone else's needs **Hard-delete any resources** as well as **Delete any resources** (or **Delete any resource reviews**, for a review). A deleted version can't be restored.

A resource's [discussion thread](./discussion-threads.md) is separate. Whether someone can see a deleted or unapproved thread depends on their permissions in its forum.

## Related

- [Approve resources, updates and versions](../moderating/approve-resources.md)
- [Delete and restore resources](../moderating/delete-and-restore-resources.md)
- [Delete and restore resource updates](../moderating/delete-and-restore-updates.md)
- [Moderate resource reviews](../moderating/moderate-reviews.md)
- [Set up resource permissions](../running/set-up-resource-permissions.md)
