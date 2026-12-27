---
title: Ratings and reviews
description: How star ratings, written reviews, anonymous reviews, author replies, helpful votes and superseded reviews work.
type: explanation
covers:
  - concept:XFRM:reviews-and-ratings
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

In the [Resource Manager](../index.md), members can give a resource (something a member shares, such as a file to download) one to five stars and write a review to say why. Ratings and reviews show other people whether it's worth downloading, buying or reading. Authors, moderators and administrators often need to know why a rating counts or doesn't, who can see an anonymous reviewer's name, and what happens to reviews when a new version comes out.

## Who can rate and review

A rating is the number of stars. A review is a rating with text. Unless an administrator changes it, members must write something to rate at all. If text is optional, a rating without any counts toward the average but isn't listed on the **Reviews** tab of the resource's page.

Rating takes the **Rate resources** and **Download resources** [permissions](./permissions.md). If the resource has a download, the member must also have downloaded its current version, unless an administrator has turned that rule off. Nobody can rate their own resource, or one whose [team](./resource-teams.md) they're in.

Reviews don't wait for [approval](../../../concepts/content/content-states.md). If the board's [spam checks](../../../running/spam-and-safety/spam/set-up-spam-checks.md) object to one, XenForo refuses it.

## One counted rating per member

A rating belongs to the [version](./versions-and-updates.md) that was current when the member gave it. If they rate the same version again, the new rating replaces the old one. If they rate a later version, both reviews stay on the **Reviews** tab, but only the latest counts. The earlier one is marked **Superseded**.

For example, a member gives version 1.0 two stars, then gives version 2.0 five. The resource's average includes only the five. If the newer review is deleted, the two stars count again.

Releasing a new version doesn't reset anything. Ratings of old versions keep counting until the same member rates again.

## The average and the sort order

The stars on a resource are the plain average of the ratings that count. Sorting a list of resources by **Rating** uses an adjusted figure, as if every resource had ten extra ratings of three stars. A resource with a single five-star rating is sorted as about 3.2, and one with 20 ratings averaging 4.5 is sorted as 4. This stops one enthusiastic rating from beating a long record of good ones.

## Anonymous reviews

Administrators can let members hide their name on a review. This is off by default. Other members, including the resource's author, then see **Anonymous** on the review. The member who wrote it, and anyone with the [**Bypass user privacy**](../../../moderating/concepts/bypassing-member-privacy.md) permission, can also see their name. Moderators without that permission also see **Anonymous** there, but a report or warning about the review shows them the reviewer's name.

## Author replies

Each written review takes one reply, from the resource's author or someone on its team, who needs the **Can reply to reviews for own resources** permission. It appears under the review in the author's name, and the reviewer gets an [alert](../../../using/notifications/read-your-alerts.md). A reply can't be edited, only deleted and written again.

A reply also fixes the review in place: the member can't delete it, or rate that version again, while the reply is there. They can still rate a later version.

## Helpful votes

Members with the **Vote on resource reviews** permission can vote a review up or down, unless an administrator allows only upvotes or turns voting off. They can't vote on their own reviews, or on reviews of a resource they own or help to maintain. The score decides the order when readers sort reviews by **Most helpful**. It doesn't change the resource's rating. See [Content voting](../../../concepts/content/content-voting.md).

## Related

- [Rate and review a resource](../using/review-a-resource.md)
- [Read, sort and filter reviews](../using/read-reviews.md)
- [Reply to a review of your resource](../publishing/reply-to-a-review.md)
- [Configure how reviews work](../running/configure-reviews.md): the options for required, anonymous and helpful reviews
- [Create resource review fields](../running/create-review-fields.md): ask reviewers extra questions
- [Moderate resource reviews](../moderating/moderate-reviews.md)
