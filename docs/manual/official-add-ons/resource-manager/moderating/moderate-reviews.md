---
title: Moderate resource reviews
description: Delete or restore members' reviews, delete an author's reply, and deal with reviews that break the rules.
type: how-to
covers:
  - mod-action:XFRM:moderate-resource-reviews
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

In [XenForo Resource Manager](../index.md), members rate a resource from one to five stars and write a [review](../concepts/reviews-and-ratings.md) to say why (an administrator can make the text optional). The resource's author, or a member of its [team](../concepts/resource-teams.md), can reply to a review. [Moderators](../../../moderating/concepts/moderators.md) with the **Delete any resource reviews** [permission](../../../concepts/groups-and-permissions/permissions.md) can delete reviews and replies that break the rules. Restoring a deleted review takes further permissions, listed below. Nobody can edit another member's review, so if part of one is unacceptable, delete all of it.

## Before you start

You need these permissions, which can differ between [categories](../concepts/categories.md):

| To | You need |
| --- | --- |
| Delete a review, or an author's reply | **Delete any resource reviews** |
| Permanently delete a review | **Hard-delete any resources** as well |
| See deleted reviews | **View deleted resources** |
| Restore a review | **Undelete resources** and **View deleted resources** |

## Steps

Start on the resource's **Reviews** tab. The links for each review are in the row below it. On a narrow screen, such as a phone, select **•••** in that row to see them.

### Delete a review

1. Below the review, select **Delete**.

2. If you see **Deletion type**, keep **Remove from public view** so that the review [can be restored](../../../concepts/content/soft-and-permanent-deletion.md). Enter a reason if you want to. Other moderators see it, but the member doesn't.

3. To tell the member, select **Notify author of this action.** and enter a reason for them.

   :::danger
   If you choose **Permanently delete**, the review and its rating are erased and can't be restored.
   :::

4. Select **Delete**.

The review's stars no longer count toward the resource's average. If the member has an earlier review of the same resource, that one counts instead. They can also review the resource again. If you may need the deleted review later, copy its text first, because it can't always be restored.

### Restore a review

1. Find the review. It has a **Deleted by** note above its text.
2. Select **Undelete** below it, then confirm.

### Delete an author's reply

1. Find the reply, below the review. Use a computer or a wide screen, because a phone doesn't show the link to delete it.

   :::danger
   A deleted reply can't be restored, and the author isn't told. Copy the text first if you might need it.
   :::

2. Select **Delete** below the reply, then **Delete** to confirm.

The author can then write another reply.

### Warn a member or handle a report

Members can [report](../using/report-a-resource.md) a review, and you can [warn](../../../moderating/warnings/index.md) the member who wrote it. [Handle reported resources](./warn-and-handle-reports.md) has the steps.

An author's reply has no **Report** or **Warn** link of its own. To warn the author for one, [warn them from their profile](../../../moderating/warnings/warn-a-member.md).

## Check that it worked

A deleted review shows **Deleted by** and a name, or is missing if you don't have permission to see deleted reviews. A restored one no longer has the note. A deleted reply is gone.

## Undo the change

Restore a deleted review, or delete a restored one. A reply, or a review you permanently deleted, can't be brought back.

## Related

- [Read, sort and filter reviews](../using/read-reviews.md): find a review by its rating or date
- [Reply to a review of your resource](../publishing/reply-to-a-review.md): how authors reply
- [Configure how reviews work](../running/configure-reviews.md): for administrators
