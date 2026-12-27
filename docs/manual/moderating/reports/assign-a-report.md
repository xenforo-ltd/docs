---
title: Assign or reassign a report
description: Take a report yourself, hand it to another moderator or unassign it.
type: how-to
covers:
  - mod-action:XF:assign-reports
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Assigning a [report](./index.md) shows the other moderators who is dealing with it, so two people don't do the same work. Any [moderator](../concepts/moderators.md) who can open the report can take it, hand it to someone else or unassign it. Other moderators can still comment on it and close it.

## Steps

First, [open the report](./review-reports.md) and go to the tabs at the bottom of the page. To unassign a report, see [Undo the change](#undo-the-change).

### Take a report yourself

1. On the **Update** tab, under **Status**, select **Assigned**.
2. Add a comment if you want to. It's optional.
3. Select **Save**.

If the report is already assigned to someone, **Unassign** is there instead of **Assigned**. To take the report from them, use the steps below and choose yourself.

### Give a report to another moderator

1. Select the **Reassign** tab.
2. In **Member**, choose the moderator. The list has only moderators with permission to act on this report.
3. Select **Reassign**.

Anything you've typed on the **Update** tab isn't saved when you do this, so save a comment first.

XenForo doesn't alert the moderator you choose. To tell them, [mention them in a comment](./comment-on-a-report.md).

If the report was closed, reassigning it opens it again.

## Check that it worked

The report's **Status** is **Assigned**, with the moderator's name next to it. In the list of reports, it's highlighted for that moderator. Their [staff bar](../basics/staff-bar.md) shows two numbers next to **Reports**: how many are assigned to them, then how many are open in total.

If the status is still **Open** after you selected **Assigned**, use the **Reassign** tab and choose yourself. This can happen when a report was assigned, closed, and then reported again.

## Undo the change

On the **Reassign** tab, set **Member** to **(None)**, then select **Reassign**. The status goes back to **Open**.

## Related

- [Comment on a report](./comment-on-a-report.md)
- [Resolve, reject or reopen a report](./resolve-a-report.md)
