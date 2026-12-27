---
title: Reports
description: How members report content and other members, then how to review, assign, comment on and resolve reports.
type: explanation
covers:
  - concept:XF:reports
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A report is a member's message to the [moderators](../concepts/moderators.md) that something on the board may break the rules. Members can report [posts](../../concepts/content/threads-and-posts.md), [profile posts](../../using/profiles/post-on-profiles.md) and their comments, [direct messages](../../using/direct-messages/index.md), and other members, except staff. Reports wait in the report center, a page titled **Reported items**, until a moderator closes them.

## How reports work

A member selects **Report** on the content, or on another member's profile, and gives a reason. Your board's [add-ons](../../concepts/board/add-ons.md) can add more things to report, such as media items. [Report content or a member](../../using/posting/report-content.md) shows the member's side.

XenForo keeps one report for each piece of content. If three members report the same post, you see one report with three reasons. If someone reports it again after you've closed the report, the same report opens again with its history.

Reporting something doesn't hide it, and closing a report doesn't delete it. You decide what to do about the content or the member, then close the report to show that it's been dealt with.

## Report statuses

| Status | Meaning |
| --- | --- |
| **Open** | Nobody has taken the report yet. |
| **Assigned** | One moderator is responsible for it. Others can still act on it. |
| **Resolved** | Closed. Use it when the report was justified and you've dealt with it. |
| **Rejected** | Closed. Use it when there was nothing to act on. |

**Resolved** and **Rejected** work the same way. They differ in the label on the report and in the wording of the [alert](../../using/notifications/read-your-alerts.md) you can send to the members who reported it.

## Who can see a report

Only moderators can open the report center. An administrator who isn't also a moderator can't. Each moderator sees the reports they have the [permissions](../../concepts/groups-and-permissions/permissions.md) to act on:

| Report about | Permissions needed |
| --- | --- |
| A post | **View node** in the post's [forum](../../concepts/forums/index.md), and **Edit any post** or **Delete any post** there |
| A profile post or comment | **View member profiles**, **View profile posts**, and **Edit any profile posts** or **Delete any profile posts** |
| A direct message | **Give users warnings directly** |
| A member | **Give users warnings directly** and **Edit basic user profiles** |

A report about a direct message shows you the text of that message, but doesn't let you into the rest of the conversation.

## How you find out about reports

The bar at the top of the page, called the [staff bar](../basics/staff-bar.md), shows the number of open reports. You can also [ask for an email](../basics/moderator-email-notifications.md) about each one, which is off until you turn it on.

An administrator can send reports to a forum instead. Each report then becomes a [thread](../../concepts/content/threads-and-posts.md), and the report center isn't used.

## Work through reports

- [Find and review reports](./review-reports.md)
- [Assign or reassign a report](./assign-a-report.md): show the other moderators who is dealing with it
- [Comment on a report](./comment-on-a-report.md): discuss it where only moderators can see
- [Resolve, reject or reopen a report](./resolve-a-report.md)
- [Find past reports about a member](./reports-about-a-member.md)
- [Handle reports as threads in a forum](./reports-in-a-forum.md): set up a forum for reports, and work in it

## Related

- [Warnings](../warnings/index.md): tell a member they broke the rules
- [Post moderation](../posts/index.md): edit or delete a reported post
- [Clean up a spammer](../members/clean-up-a-spammer.md): when the reported member is a spammer
- [Handle reported gallery content](../../official-add-ons/media-gallery/moderating/warn-and-handle-reports.md) and [Handle reported resources](../../official-add-ons/resource-manager/moderating/warn-and-handle-reports.md): for XenForo's own add-ons
