---
title: Add the gallery to activity summaries
description: Add latest media, albums and comments sections to the activity summary.
type: how-to
covers:
  - acp-task:XFMG:activity-summary-gallery
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

The [activity summary](../../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) is an email that XenForo sends to members who haven't visited for a while. It's made of sections, and at first they list only forum content. Add a section for [XenForo Media Gallery](../index.md) to show those members recent photos, videos, albums or comments too. You need to be an administrator with the **Manage activity summary** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Communication > Activity summary**.

2. Select **Add activity summary section**.

3. Choose a section, then select **Add section**:

   | Section | What it lists |
   | --- | --- |
   | **XFMG: Latest media** | Media items added recently, with their thumbnails |
   | **XFMG: Latest albums** | [Albums](../concepts/albums.md) created recently that have media in them |
   | **XFMG: Latest comments** | Recent comments on media items and albums |

4. Set the title, the display order and the other general fields. [Add an activity summary section](../../../running/communication-and-seo/communication/add-an-activity-summary-section.md) explains them.

5. In **Maximum entries**, enter the most items that the section lists. It starts at 5.

6. For media and albums, choose where they come from:

   - **Display from categories** limits the section to the [categories](../concepts/categories.md) you select.
   - **Display from personal albums**, or **Display personal albums** in the albums section, adds [personal albums](../concepts/albums.md), which are outside any category. It's off at first. The emails include only the personal albums that [everyone can view](../concepts/album-privacy.md).

7. To leave out less popular items, set a lowest number of comments or [reaction score](../../../concepts/content/reactions.md) under **Only include media items with...** or **Only include albums with...**. For the comments section, you can set a lowest reaction score.

8. In **Sort**, choose what comes first. By default, the newest come first.

9. Select **Save**.

To send more than one kind, repeat these steps for each section. "Recently" means the same number of days for the whole email: the number in **Start sending summary email when user has been inactive for**, which is 14 by default.

## Check that it worked

At the top of the **Activity summary** page, select **Send test email**, then **Send test email** again to confirm. The test goes to your own address, and should have your section.

If the section is missing, it had nothing to show: check that something matching was added in that number of days. If no section has anything to show, no email arrives, although XenForo says that it was sent. Each member's email leaves out what that member can't view. Your test can include personal albums that the real emails don't, because XenForo chooses its content using your own access.

## Undo the change

In the list of sections, turn off the section's switch to leave it out of the email, or select the delete icon to remove it.

## Related

- [Set up the activity summary email](../../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md): turn the email on or off and set when it's sent
- [Show gallery content in widgets](./show-gallery-widgets.md): show the same kind of content on the board
- [Choose which emails you receive](../../../using/notifications/email-preferences.md): how a member turns the summary on or off
