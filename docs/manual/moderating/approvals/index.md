---
title: Approvals
description: Why content and members are held for approval, how moderators see them, and how to work through the approval queue.
type: explanation
covers:
  - concept:XF:approval-queue
  - concept:XF:why-content-is-held
  - concept:XF:view-unapproved-content
  - route:XF:public:approval-queue
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo can hold [threads and posts](../../concepts/content/threads-and-posts.md), new members and username changes until someone has checked them. Everything that's held is listed in one place, the approval queue, where [moderators](../concepts/moderators.md) decide what to accept. Until then, held content is hidden from other members, a held member can't take part, and a held username change doesn't happen.

## What goes in the queue, and who can act on it

Only moderators can open the approval queue. An administrator who isn't also a moderator can't, although the account created when XenForo was installed is both. In the queue, each moderator sees only the items they have [permission](../../concepts/groups-and-permissions/permissions.md) to decide on:

| Item | Permissions needed |
| --- | --- |
| Threads and posts | **View unapproved threads / posts** and **Approve / unapprove threads / posts**, in that [forum](../../concepts/forums/index.md) |
| [Profile posts](../profile-posts-and-messages/index.md) and their comments | **View unapproved profile posts** and **Approve / unapprove profile posts** |
| New members | **Approve / reject users** |
| Username changes | **Approve / reject username change** |

If the board has the XenForo Media Gallery or XenForo Resource Manager [add-on](../../concepts/board/add-ons.md), its held content is in the same queue. See [Approve gallery content](../../official-add-ons/media-gallery/moderating/approve-gallery-content.md) and [Approve resources, updates and versions](../../official-add-ons/resource-manager/moderating/approve-resources.md).

When something you can act on is waiting, **Approval queue** appears with a number in the [staff bar](../basics/staff-bar.md), the strip across the top of the page. The queue's own address is your board's address followed by `/approval-queue/`, or `/index.php?approval-queue/` if the board doesn't use [friendly URLs](../../installing/server/set-up-friendly-urls.md).

## Why content is held

New content normally appears at once. It's held in these cases:

- **The forum holds it.** An administrator can [require approval](../../running/forums-and-content/nodes/require-approval-in-a-forum.md) for all new threads or replies in a forum.
- **The member's permissions hold it.** Threads, posts, profile posts and comments by someone without the **Submit content without approval** permission wait.
- **A spam check flagged it.** If the board has [spam checks for messages](../../running/spam-and-safety/spam/set-up-spam-checks.md), they look at a member's first few messages. They also run when one of those members edits a message, so a post that was visible can become held.
- **It came from an RSS feed.** An [imported feed](../../running/forums-and-content/nodes/import-an-rss-feed.md) can send its threads to the queue.
- **A moderator sent it back** by [unapproving it](./approve-threads-and-posts.md).

Someone who can approve content in a forum doesn't have to wait there themselves.

## Why members and username changes are held

A new member waits if the board [approves every registration by hand](../../running/members/registration-and-login/configure-registration.md), or if a spam check found something suspicious but not certain. For example, by default XenForo holds anyone who registers from an IP address used in the last 7 days by a banned or rejected member. Registrations that look worse can be refused automatically. Those never reach the queue.

A username change waits unless the member has the **Change username without approval** or **Approve / reject username change** permission.

## How held content looks outside the queue

With permission to view unapproved content, you also see it where it was posted, among everything else:

- **In a thread list**, a held thread has a highlighted background and a shield icon labeled **Awaiting approval**. If you can use the [spam cleaner](../members/clean-up-a-spammer.md) on the member who started it, selecting the icon opens it.
- **In a held thread**, the line "Awaiting approval before being displayed publicly." appears above and below the posts.
- **On a held reply, profile post or comment**, a notice says "This message is awaiting moderator approval, and is invisible to normal visitors."

The person who posted it sees the same messages. See [Visible, moderated and deleted content](../../concepts/content/content-states.md) for who sees what.

## Decide on what's waiting

- [Work through the approval queue](./approval-queue.md): start here
- [Filter and sort the approval queue](./filter-the-approval-queue.md)
- [Approve or reject new members](./approve-new-members.md)
- [Approve or reject username changes](./approve-username-changes.md)
- [Approve or unapprove threads and posts](./approve-threads-and-posts.md): without opening the queue

## Related

- [Choose moderator email notifications](../basics/moderator-email-notifications.md): get an email when content is waiting
- [Content awaiting approval](../../using/posting/content-awaiting-approval.md): what members are told
- [User states](../../concepts/members/user-states.md): what a member can do while their account waits
- [Moderate profile posts](../profile-posts-and-messages/moderate-profile-posts.md)
