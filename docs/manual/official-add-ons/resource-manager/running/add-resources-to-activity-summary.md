---
title: Add resources to activity summaries
description: Add latest resources and reviews sections to the activity summary.
type: how-to
covers:
  - acp-task:XFRM:activity-summary-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

The [activity summary](../../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) is an email that XenForo sends to members who haven't visited for a while. It's made of sections, and at first they list only forum content. Add a section for the [Resource Manager](../index.md) to show those members recent resources or reviews too. You need to be an administrator with the **Manage activity summary** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Communication > Activity summary**.

2. Select **Add activity summary section**.

3. Choose a section, then select **Add section**:

   - **XFRM: Latest resources** lists resources that were added or updated recently, with the start of each description.
   - **XFRM: Latest reviews** lists recent written [reviews](../concepts/reviews-and-ratings.md), with their stars.

4. Set the title, the display order and the other general fields. [Add an activity summary section](../../../running/communication-and-seo/communication/add-an-activity-summary-section.md) explains them.

5. In **Maximum entries**, enter the most items that the section lists. It starts at 5.

6. In **Category limit**, select the [categories](../concepts/categories.md) to include, or keep **All categories**. A category you select doesn't bring its subcategories with it, so select those too.

7. For **XFRM: Latest resources**, set the other options:

   - **Include resources** picks between resources with a recent [update](../concepts/versions-and-updates.md) (**Updated since last email**), which includes ones that were added recently, and only those added recently (**Created since last email**).
   - **Only include resources with...** can set a lowest [reaction score](../../../concepts/content/reactions.md) for the resource's description.
   - **Sort** chooses what comes first. Unless you change it, that's the resource with the latest update.

8. Select **Save**.

To send both kinds, repeat these steps for the other section. Although two labels say "since last email", "recently" means a fixed number of days for the whole email: the number in **Start sending summary email when user has been inactive for**, which is 14 by default.

## Check that it worked

At the top of the **Activity summary** page, select **Send test email**, then **Send test email** again to confirm. The test goes to your own address and should have your section.

If the section is missing, it had nothing to show you: check that something matching was added in that number of days. If no section has anything to show, XenForo sends no email, although it still says that it did. Each member's email leaves out resources that the member can't view.

## Undo the change

In the list of sections, turn off the section's switch to leave it out of the email, or select the delete icon to remove it.

## Related

- [Show resources in widgets](./show-resource-widgets.md): show the same kind of content on the board
- [Choose which emails you receive](../../../using/notifications/email-preferences.md): how a member turns the summary on or off
