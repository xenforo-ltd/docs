---
title: Resource teams
description: How several members can manage one resource together and what team members can do.
type: explanation
covers:
  - concept:XFRM:resource-teams
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A resource team lets several members look after one [resource](../index.md). The member who added the resource stays its owner, and chooses up to 10 others who can edit it, release versions and answer reviews. Teams are off until an administrator turns on **Enable resource teams** at **Setup > Options > XenForo Resource Manager**.

For example, three people might write a guide together. One of them adds it to the board, then adds the other two to the team so that anyone can correct it.

## Who can change the team

The owner needs the **Manage team for own resources** [permission](./permissions.md) to add and remove people. Members don't have to accept: they're on the team at once and get an [alert](../../../using/notifications/read-your-alerts.md). They can leave whenever they like, and the owner is then alerted. The owner can't add someone who [ignores](../../../using/profiles/ignore-a-member.md) them.

Moderators with the **Reassign resources** permission can remove people from any team, but can't add them.

## What team members can do

Team members can treat the resource as their own in most ways, but they use their own permissions. Someone who can't edit their own resources in that [category](./categories.md) can't edit the team's either.

| Action | What the team member needs |
| --- | --- |
| Download the resource, or see it while it's [waiting for approval](./hidden-resources.md) | Nothing more than permission to view the category |
| Edit the resource and its updates, post an update, release a version or change the type | **Update/edit own resources** |
| Delete an update or an old version that they posted | **Update/edit own resources** |
| [Reply to a review](../publishing/reply-to-a-review.md) | **Can reply to reviews for own resources** |
| Change its tags | **Tag own resource** |

Apart from moderators, only the owner can delete the resource, change the team, or delete updates and versions that somebody else posted. Like the owner, team members can't [rate the resource](./reviews-and-ratings.md) or vote on its reviews.

New reviews send an alert to the owner only. To hear about updates that others on the team post, a team member can [watch the resource](../using/watch-resources.md).

## What other people see

The team isn't public. Updates, versions and replies to reviews all appear in the owner's name, whoever wrote them. Only the team, the owner and moderators with **Reassign resources** can see who posted each item, and the list of team members on the resource's **Overview** tab.

Team members see a **Team member** label on the resource. To find all of these resources, they open [**Your resources**](../using/view-an-authors-resources.md) and select the **Team resources** tab.

## If the owner changes

Being on a team doesn't make somebody the owner. To hand a resource over, a moderator has to [reassign it](../moderating/reassign-a-resource.md). The rest of the team stays, but the previous owner isn't added to it.

## Related

- [Add or remove resource team members](../publishing/manage-a-resource-team.md)
- [Leave a resource team](../publishing/leave-a-resource-team.md)
- [Manage resource tags and teams](../moderating/manage-tags-and-teams.md): for moderators
- [Resource Manager options](../reference/options.md)
