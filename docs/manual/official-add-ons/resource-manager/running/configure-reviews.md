---
title: Configure how reviews work
description: Require review text, a download first or a minimum length, and allow anonymous reviews and voting.
type: how-to
covers:
  - acp-task:XFRM:configure-reviews
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

In the [Resource Manager](../index.md), members can give a resource one to five stars and write a [review](../concepts/reviews-and-ratings.md) of it. Five [options](../../../concepts/board/options.md) decide what you ask of reviewers, whether they can hide their names, and whether other members can vote on their reviews. To change them, you need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The options apply to every category. Who can rate and vote is set with [permissions](./set-up-resource-permissions.md) instead: **Rate resources** and **Vote on resource reviews**.

## Before you start

If you plan to allow anonymous reviews, check which of your staff can see who wrote them. Other members, including the resource's author, see **Anonymous**. The name is shown beside it to the reviewer, and to anyone with the **Bypass user privacy** [permission](../../../concepts/groups-and-permissions/permissions.md), one of the general [moderator](../../../moderating/concepts/moderators.md) permissions.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Options > XenForo Resource Manager**.

2. Change the options you want:

   | Option | At first | What it does |
   | --- | --- | --- |
   | **Require download to rate resources** | On | Members must download the current version before they can rate a resource. A resource with nothing to download, such as a guide or an item sold on another site, can be rated without this. |
   | **Require a review when rating resources** | On | Members must write something with their stars. When it's off, they can give stars alone. |
   | **Minimum resource review length** | 0 | The fewest characters a review can have. With 0, any length will do. If reviews aren't required, a rating without one is still accepted. |
   | **Allow anonymous resource reviews** | Off | Reviewers can choose to hide their name. |
   | **Allow review voting** | **Yes, upvoting and downvoting** | Members can vote reviews up or down, and readers can sort by **Most helpful**. Choose **Yes, upvoting only** to take away the down arrow, or **No** to turn voting off. |

3. Select **Save**.

## Check that it worked

Log in as an ordinary member, open a resource that has something to download and belongs to someone else, and select **Leave a rating**:

- If a download is required and you haven't made one, you see "You can only rate a resource version that you have downloaded."
- If a review is required, the **Review** box is marked **Required**. A minimum length is shown below the box.
- If anonymous reviews are allowed, there's a **Submit review anonymously** box.

For voting, look for the arrows on the resource's **Reviews** tab.

## Undo the change

Put the options back as they were. New rules apply only to new reviews: existing short reviews stay, and an anonymous review stays anonymous after you turn the option off.

## Related

- [Rate and review a resource](../using/review-a-resource.md): what members do
- [Vote a review helpful or unhelpful](../using/vote-on-reviews.md)
- [Create resource review fields](./create-review-fields.md): ask reviewers extra questions
- [Moderate resource reviews](../moderating/moderate-reviews.md)
