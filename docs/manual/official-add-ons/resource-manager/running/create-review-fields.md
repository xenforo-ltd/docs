---
title: Create resource review fields
description: Ask reviewers extra questions, per category.
type: how-to
covers:
  - acp-task:XFRM:review-fields
  - acp-navigation:XFRM:xfrmReviewFields
  - route:XFRM:admin:resource-manager/review-fields
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A review field is a [custom field](../../../concepts/content/custom-fields.md) on the form for [rating and reviewing a resource](../using/review-a-resource.md): an extra question for the reviewer, such as "Pros", "Cons" or "Which version did you use?". You choose which [resource categories](../concepts/categories.md) ask it, and the answers appear with the review. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Create the resource categories](./create-a-category.md) first, if you haven't yet.

## Steps

1. In the admin control panel, go to **Resources > Resource review fields**.

2. Select **Add field**.

3. In **Field ID**, enter a name for XenForo to use internally, such as `pros`. Use up to 25 letters, numbers and underscores. You can't change it later.

4. Enter a **Title**, which is the label people see, and, if you want, a **Description** to help reviewers answer.

5. In **Display location**, choose **Above review** or **Below review**. The field is above or below the **Review** box on the form, and its answer is above or below the text of the review.

6. If you have several fields, set **Display order**. In each location, [lower numbers come first](../../../concepts/board/display-order.md).

7. In **Applicable categories**, select the categories that use the field. To select more than one, hold Ctrl (Command on a Mac) while you select. Until you choose a category, the field isn't used anywhere. This is the only place to choose: a category's own settings list resource fields, but not review fields.

8. Choose a **Field type**, then fill in the section for it:

   - **Options for text fields**: **Value match requirements** checks the format of the answer, such as a number or a date. **Maximum length** limits the number of characters.
   - **Options for choice fields**: under **Possible choices**, enter each choice as a value that XenForo stores and the text that people see.

9. Under **General options**, select **Field is required** if reviewers must answer. This includes members who want to give only a star rating, if your board [lets them rate without writing a review](./configure-reviews.md).

10. Leave **Value display HTML** and **Wrapper display HTML** empty, unless you know HTML and want to change how the answer looks.

11. Select **Save**.

Reviews that already exist don't change. If your board lets members rate without writing a review, a reviewer who answers a field but leaves the **Review** box empty still posts a review, with the text "No review provided." If **Minimum resource review length** is 20 or more, XenForo refuses the rating instead, as that text is too short.

## Check that it worked

You can't rate your own resource, so open one by another member in a category you chose. [Download it](../using/download-a-resource.md) first if it has a file, then select **Leave a rating**. The field is on the form. Submit a review with an answer: the **Reviews** tab opens and shows the answer with your review.

## Undo the change

To stop using a field but keep the answers, edit it and select only **(None)** in **Applicable categories**. The answers disappear from reviews, and come back if you select the categories again.

To remove the field completely:

1. In the **Resource review fields** list, select the delete icon next to the field.

   :::danger
   Deleting a field also deletes the answers to it on every review. This can't be undone.
   :::

2. Select **Delete**.

## Related

- [Configure how reviews work](./configure-reviews.md): require review text or allow anonymous reviews
- [Create custom resource fields](./create-resource-fields.md): ask a resource's author instead
- [Ratings and reviews](../concepts/reviews-and-ratings.md)
