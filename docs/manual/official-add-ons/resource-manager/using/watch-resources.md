---
title: Watch resources and categories
description: Get alerts or emails about updates to resources and new resources in categories, and stop them later.
type: how-to
covers:
  - feature:XFRM:watch-resource
  - feature:XFRM:watch-category
  - feature:XFRM:manage-watched
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

When you watch something in [XenForo Resource Manager](../index.md), XenForo tells you about news in it with an [alert](../../../using/notifications/read-your-alerts.md) (a notice on the board), an email, or both. Watch a resource, such as a file you downloaded, to hear about each [update](../concepts/versions-and-updates.md) its author posts. Watch a [category](../concepts/categories.md) to hear about resources added to it. Any [logged-in](../../../using/account/log-in.md) member can watch anything they can open.

You may already be watching resources you've downloaded, because XenForo can [watch content automatically](../../../using/notifications/watch-content-automatically.md).

## Steps

### Watch a resource

1. Open the [resource's page](./view-a-resource.md).
2. Select **Watch**, above the description. If it says **Unwatch**, you're already watching the resource.
3. Under **Watch this resource...**, choose how to be told about updates:
   - **and receive email notifications**: an alert and an email.
   - **without receiving email notifications**: an alert only.
4. Select **Watch**.

You aren't told about reviews, about replies in the [discussion thread](./discuss-a-resource.md), or about a new version that the author releases without writing an update.

Your own resources have a **Watch** button only if the board uses [resource teams](../concepts/resource-teams.md), where other members can post updates for you.

### Watch a category

1. [Open the category](./browse-resources.md) and select **Watch**, above the list of resources.
2. Under **Send notifications for**, choose one:
   - **New resources only**
   - **New resources and updates**
   - **Don't send notifications**: the category is only added to your watched list, as a kind of favorite.
3. Under **Send notifications via**, select **Alerts**, **Emails** or both.
4. To hear about this category alone, clear **Include notifications for content in sub-categories**.
5. Select **Watch**.

You aren't told about resources from authors you [ignore](../../../using/profiles/ignore-a-member.md).

### Review or change what you watch

1. Select **Resources** in the navigation bar at the top of the page.
2. In the row of links below it, select the arrow beside **Watched**, then **Watched resources** or **Watched categories**. On a narrow screen, select the button with three lines at the left of the navigation bar, then select the arrow beside **Resources** to find both.
3. Select the checkbox on each entry you want to change, or **Select all** for the whole page.
4. In the **With selected...** menu at the bottom, choose an action, such as **Disable email notification** or **Stop watching**, then select **Go**.

To change every watched resource at once, select **Manage watched resources** at the top of the list. Choose **Disable email notification** or **Stop watching resources**, then select **Confirm**. Once you stop watching everything, you can't get the list back.

To change what a category tells you about, unwatch it and watch it again.

## Check that it worked

The button now says **Unwatch**, and the resource or category is in your watched list.

If alerts don't arrive, check that **Updates a watched resource** is selected in [your alert preferences](../../../using/notifications/alert-preferences.md). It covers watched categories too.

## Undo the change

Open the resource or category, select **Unwatch**, then select **Unwatch** again to confirm. If you download the resource again later, XenForo may start watching it for you again, depending on your preferences.

## Related

- [Stop emails from the links inside them](../../../using/notifications/stop-emails.md): turn emails off without logging in
- [Find new resources and search them](./find-new-resources.md): check for new resources yourself
