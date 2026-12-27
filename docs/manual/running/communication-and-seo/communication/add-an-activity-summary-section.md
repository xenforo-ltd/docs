---
title: Add an activity summary section
description: Add, edit, reorder or turn off a section (such as latest threads) in the activity summary email.
type: how-to
covers:
  - acp-task:XF:add-an-activity-summary-section
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The [activity summary email](./set-up-the-activity-summary-email.md), which XenForo sends to members who haven't visited for a while, is made of sections. Each one lists one kind of content, such as the latest [threads](../../../concepts/content/threads-and-posts.md). Add a section to show more, for example the most popular posts from one [forum](../../../concepts/forums/index.md). You need to be an administrator with the **Manage activity summary** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

A new board has two sections, **Latest threads** and **Latest posts**. To change one, select its title in step 2 and go on from step 4.

## Steps

1. In the admin control panel, go to **Communication > Activity summary**.
2. Select **Add activity summary section**.
3. Choose **Latest threads** or **Latest posts**, then select **Add section**. [Add-ons](../../../concepts/board/add-ons.md) can add more choices.
4. In **Title**, you can enter a heading for the section. If you leave it empty, the email uses the name you chose in step 3.
5. In **Display order**, enter a number. The section with the lowest number comes first.
6. Keep **Display total count in summary** selected to show the number of items found at the top of the email.
7. Keep **Enabled** selected.
8. Choose the content:
   - **Maximum entries** is the most that the section lists.
   - **Forum limit** picks the forums. **All forums** leaves out any forum that you've [removed from "New posts"](../../forums-and-content/nodes/edit-a-node.md).
   - **Include threads** (threads only) picks between threads with a recent reply (**Updated since last email**) and threads started recently (**Created since last email**).
   - **Only include threads with** or **Only include posts with** sets a lowest [reaction score](../../../concepts/content/reactions.md) or, for threads, number of replies.
   - **Sort** sets what comes first, such as **Reaction score** with **Descending** for the highest score first.
   - Every section covers a fixed number of recent days, even where a label says "since last email": the number in **Start sending summary email when user has been inactive for**, which is 14 by default.
9. Select **Save**.

To reorder the sections later, select **Sort** at the top of the list, drag them into place and select **Save**.

## Check that it worked

On the **Activity summary** page, [send yourself a test email](./set-up-the-activity-summary-email.md#steps) and look for the section. Each member's email has only what that member is allowed to see, and doesn't repeat a thread or post that an earlier section showed. A section with nothing left to show is missing from the email.

## Undo the change

In the list of sections, turn off the section's switch to leave it out of the email, or select the delete icon to remove it.

## Related

- [Add the gallery to activity summaries](../../../official-add-ons/media-gallery/running/add-gallery-to-activity-summary.md): sections for XenForo Media Gallery
- [Add resources to activity summaries](../../../official-add-ons/resource-manager/running/add-resources-to-activity-summary.md): sections for XenForo Resource Manager

