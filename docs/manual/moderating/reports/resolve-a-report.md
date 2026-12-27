---
title: Resolve, reject or reopen a report
description: Close a report as resolved or rejected, alert the members who reported it with a message, or reopen it.
type: how-to
covers:
  - mod-action:XF:resolve-reports
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Closing a [report](./index.md) takes it off the list of active reports and shows other moderators that it's been dealt with. **Resolved** is for a report you acted on, and **Rejected** is for one that needed no action. Any [moderator](../concepts/moderators.md) who can open the report can close or reopen it.

## Before you start

Deal with the content first, because closing the report doesn't change it. For example, [warn the member](../warnings/warn-for-content.md) or [delete the post](../posts/delete-posts.md).

## Steps

### Resolve or reject a report

1. [Open the report](./review-reports.md) and go to the **Update** tab at the bottom of the page.
2. If it says the report is assigned to someone else, select **Handle report** to show the form.
3. Write a comment if you want to record your reasons. Only moderators can see it.
4. Under **Status**, select **Resolved** or **Rejected**.
5. To tell the members who reported it, select **Send resolution/rejection alert**. You can add a message of up to 300 characters in the box below it. They see this message, so leave out anything private.
6. Select **Save**.

The [alert](../../using/notifications/read-your-alerts.md) says "Your recent report has been resolved" or "Unfortunately, your recent report was rejected" ("has been rejected" if you add a message), with the title of the content and your message. It doesn't name you. The member who was reported gets no alert.

### Reopen a report

1. [Open the report](./review-reports.md). To find it, look under **Recently closed reports** or on the **Closed reports** tab.
2. On the **Update** tab, write a comment saying why you're reopening it. This is optional.
3. Select **Save**. The status changes to **Open**, and the report is no longer assigned to anyone.

A closed report also reopens by itself when a member reports the same content again.

## Check that it worked

The report's **Status** shows the new status, and the last entry under **Comments** says "Status changed:" followed by it. If you sent an alert, that entry also includes your message to the members.

## Undo the change

Reopen a report you closed by mistake, or close one you reopened. An alert can't be taken back. If you close the report again, only members who have reported the content since the last time it was closed can get another one.

## Related

- [Comment on a report](./comment-on-a-report.md)
- [Find past reports about a member](./reports-about-a-member.md)
- [Clean up a spammer](../members/clean-up-a-spammer.md): deleting a spammer's messages also resolves every report about them
