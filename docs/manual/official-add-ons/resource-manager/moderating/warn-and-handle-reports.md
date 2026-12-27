---
title: Handle reported resources
description: Review reports about resources, updates and reviews, and warn the member who posted them.
type: how-to
covers:
  - mod-action:XFRM:warn-report-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Members can [report](../using/report-a-resource.md) a resource's description, one of its [updates](../concepts/versions-and-updates.md) or a [review](../concepts/reviews-and-ratings.md) in [XenForo Resource Manager](../index.md) if it may break the rules. The reports arrive with all the others in the [report center](../../../moderating/reports/index.md), for [moderators](../../../moderating/concepts/moderators.md) to deal with. You can also give the member a [warning](../../../moderating/warnings/index.md) for the content, whether or not anyone reported it. What you need depends on the resource [permissions](../../../concepts/groups-and-permissions/permissions.md) listed below.

## Before you start

You need these permissions, which can differ between [categories](../concepts/categories.md):

- **To see reports about descriptions and updates:** **Edit any resources** or **Delete any resources**
- **To see reports about reviews:** **Delete any resource reviews**
- **To warn for any of them:** **Give warnings on resources**

You can't warn yourself, administrators or other moderators.

## Steps

### Handle a report

1. [Open the report](../../../moderating/reports/review-reports.md). It shows the text, the resource and its category. A report about a resource's description is titled "Resource update in", like a report about an update.
2. Select **Go to content** to see the original.
3. Deal with the content. You can [edit the resource or update](./edit-members-resources.md), delete the [resource](./delete-and-restore-resources.md), [update](./delete-and-restore-updates.md) or [review](./moderate-reviews.md), or warn the member as below.
4. Go back to the report and [resolve or reject it](../../../moderating/reports/resolve-a-report.md). Warning the member or deleting the content doesn't close it.

### Warn the member

1. Find the content: the description is on the **Overview** tab, updates are on **Updates** and reviews are on **Reviews**.
2. Select **Warn** in the row of links below it. On a narrow screen, such as a phone, select **•••** in that row first.
3. [Fill in the warning](../../../moderating/warnings/warn-for-content.md), as you would for a post. For a description or an update, it goes to the resource's owner, even if a member of the resource's [team](../concepts/resource-teams.md) wrote it.
4. If the form has a **Content action** section, choose what happens to the content. The choices depend on what it is:
   - **Do nothing** leaves it as it is.
   - **Delete the content** hides an update or a review [so that it can be restored](../../../concepts/content/soft-and-permanent-deletion.md). You see this choice only if you have permission to delete it.
   - **Post a public warning** shows your text above an update. Don't use it for a description: XenForo offers it, but doesn't show the text on the resource's page.
5. Select **Warn** at the bottom of the form.

## Check that it worked

The warning is on the **Warnings** tab of the [member's profile](../../../moderating/warnings/view-warnings.md), if you have the **View warning details** permission.

Below a review, **Warn** has changed to **View warning**, if you have that permission. Below a description or an update, **Warn** stays, and selecting it again gives a second warning. Look at the member's warnings first, in case another moderator has already dealt with it.

A report you resolved or rejected is under **Recently closed reports**.

## Undo the change

- [Delete the warning](../../../moderating/warnings/expire-or-delete-a-warning.md), which also removes a public warning.
- Restore the [resource](./delete-and-restore-resources.md), [update](./delete-and-restore-updates.md) or [review](./moderate-reviews.md) if you deleted it. Deleting the warning doesn't bring it back.
- [Reopen the report](../../../moderating/reports/resolve-a-report.md).

## Related

- [Send a message with a warning](../../../moderating/warnings/send-a-message-with-a-warning.md)
- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md): when the member is a spammer
- [Handle reported gallery content](../../media-gallery/moderating/warn-and-handle-reports.md): the same task in XenForo Media Gallery
