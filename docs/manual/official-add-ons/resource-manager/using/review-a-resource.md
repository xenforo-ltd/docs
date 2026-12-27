---
title: Rate and review a resource
description: Give a resource a star rating and a written review, and replace or delete your review later.
type: how-to
covers:
  - feature:XFRM:rate-and-review
  - feature:XFRM:delete-own-review
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

After you've tried something from the [Resource Manager](../index.md), you can give it one to five stars and write a review to help other members. You need the **Rate resources** and **Download resources** [permissions](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default. You can't rate your own resource, or one whose [team](../concepts/resource-teams.md) you're in.

## Before you start

- [Log in](../../../using/account/log-in.md). Some boards also let you [write the review first and register afterward](../../../using/account/post-before-registering.md), but only for a resource that you don't have to download first.
- If the resource has a download, [download](./download-a-resource.md) its current version. Boards require this unless an administrator has turned it off, and an older version doesn't count.

## Steps

1. [Open the resource's page](./view-a-resource.md) and select **Leave a rating**, above the description. If you see "You can only rate a resource version that you have downloaded.", download the current version and try again.
2. Under **Rating**, select a star. The words run from **Terrible**, for one star, to **Excellent**, for five.
3. Under **Review**, explain your rating. If the box is marked **Required**, you have to write something. The board can also set a minimum length, which is shown below the box.
4. Fill in any other questions. Administrators can [add their own](../running/create-review-fields.md).
5. To hide your name, select **Submit review anonymously**. It's there only if the board allows it. Staff with permission can still see who wrote the review.
6. Select **Submit rating**.

### Change your review

You can't edit a review, but you can replace it:

1. Copy the text of your review if you want to use it again, because the form starts empty.
2. Follow the steps above. If you're still rating the same version, the form says "You have already rated this version. Re-rating it will remove your existing rating or review." The votes on the old review go too.

If the resource has a newer version, your old review stays, marked **Superseded**, and only the new rating counts.

### Delete your review

1. On the resource's **Reviews** tab, select **Delete** below your review. On a narrow screen, select **•••** below it first.
2. If you want to, enter a **Reason for deletion**. Moderators can see it.
3. Select **Delete**.

Your stars go with it. If you had reviewed an earlier version, that rating counts again. A rating without a review has no **Delete** link: you can only replace it.

Once the author has replied to your review, you can't delete it, and you can't replace it until there's a newer version. If it has to go, [ask a moderator](../../../using/getting-around/contact-the-board.md).

## Check that it worked

After you submit a review, the **Reviews** tab opens with yours at the top. If you gave only stars, the resource's page opens and your rating is included under **Ratings**. The author gets an [alert](../../../using/notifications/read-your-alerts.md) about a review, but not about a rating without one. If they reply, you get an alert.

"Your content can not be submitted.", followed by a longer message, means that the board's spam checks refused your review. Change the text or try again later.

## Undo the change

To take back a review, delete it as above. You can't restore a deleted review yourself, but it's hidden rather than erased, so a moderator can [bring it back](../moderating/moderate-reviews.md). You can also write another one, but if it's for the same version, the deleted review is then erased and can't be brought back.

## Related

- [Ratings and reviews](../concepts/reviews-and-ratings.md): how ratings are counted
- [Read, sort and filter reviews](./read-reviews.md)
- [Discuss a resource](./discuss-a-resource.md): ask the author a question instead
- [Reply to a review of your resource](../publishing/reply-to-a-review.md): for authors
