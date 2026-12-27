---
title: A moderation option is missing
description: Why a moderator can't see a moderation option or tool, and the moderator permission an administrator needs to give.
type: troubleshooting
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [moderator](../concepts/moderators.md) can't find a button, menu or checkbox that these pages describe, or that another moderator has. XenForo leaves out the tools you aren't allowed to use, without a message. The first two checks are for the moderator, and the rest are for an administrator.

## Before you start

For the administrator's checks, you need the **Manage users and moderators** [admin permission](../../concepts/groups-and-permissions/administrators.md). Changing [permissions for one forum](../../running/members/groups-and-permissions/set-node-permissions.md) also needs **Manage nodes**. Changing a user group's permissions needs **Manage user groups**.

## Look in the right place

Tools are in different places depending on what they act on:

| To act on | Look here |
| --- | --- |
| One [thread](../../concepts/content/threads-and-posts.md) | The **•••** button (**More options**) above the posts |
| One post | The row of links below the post. On a narrow screen, they're in the **•••** button there. |
| A deleted post | Select **Show...** on the post first |
| Several threads or posts | The [checkbox on each one](./inline-moderation.md) |
| A member | **Moderator tools** on their profile |
| Reports and approvals | The **Moderator** menu in the [staff bar](./staff-bar.md) at the top of the page |

## Check what you're acting on

You can have the permission and still not get the tool for one particular thread, post or member:

- **The thread is locked.** You can't edit or delete its posts unless you also have **Lock / unlock threads**, and nobody can add a [reply ban](../threads/reply-ban-a-member.md). [Unlock it](../threads/lock-a-thread.md) first, or ask someone who can.
- **The member is staff.** You can't warn, ban or use the spam cleaner on an administrator or a moderator.
- **It's your own post or account.** You can't warn, ban or spam-clean yourself.
- **The post already has a warning.** The link says **View warning** instead of **Warn**, if you're allowed to view warnings.
- **The member isn't a likely spammer.** **Spam** disappears for members who have been registered for too long, or have too many messages or too high a reaction score. [An administrator sets those limits](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md).

To check, try another thread, post or member. If the tool is there, one of these is the cause.

## Check that the person is a moderator

An administrator isn't automatically a moderator, and neither is a member of the **Moderating** [user group](../../concepts/groups-and-permissions/user-groups.md). Someone who isn't has no **Moderator** menu, [approval queue](../approvals/index.md), [reports](../reports/index.md) or **Ban member** link, whatever permissions they have.

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Groups & permissions > Staff > Moderators**.
2. Look for the person under **Super moderators** and **Content moderators**.
3. If they aren't listed, [add them as a super moderator](../../running/members/staff/add-a-super-moderator.md) or [as a forum moderator](../../running/members/staff/add-a-forum-moderator.md).

When they next open the board, the **Moderator** menu is at the top. To undo the fix, [remove the moderator](../../running/members/staff/edit-or-remove-a-moderator.md).

If they have the menu but it has no **Reports**, your board [sends reports to a forum](../reports/reports-in-a-forum.md).

## Give the moderator the permission

Each tool has its own [permission](../../concepts/groups-and-permissions/permissions.md), and none is given automatically when you add a moderator. Someone who moderates one [forum](../../concepts/forums/index.md) has the thread and post tools only there.

1. Find the permission. These are the ones whose names don't match the tool:

   | Missing tool | Permission |
   | --- | --- |
   | Checkboxes on threads and posts | **Use inline moderation on threads / posts** |
   | **Edit thread**, **Change thread type** and **Moderator actions**, and moving, copying or merging | **Manage (move, merge, etc.) any thread** |
   | **Permanently delete**, when you delete a post | **Hard-delete any post**, with **Delete any post** |
   | **Permanently delete**, when you delete a thread | **Hard-delete any thread**, with **Delete any thread** |
   | Threads and posts in the approval queue | **Approve / unapprove threads / posts**, with **View unapproved threads / posts** |
   | Reported posts in **Reports** | **Edit any post** or **Delete any post** |
   | Reported members in **Reports** | **Give users warnings directly** and **Edit basic user profiles** |
   | Reported [direct messages](../../using/direct-messages/index.md) in **Reports** | **Give users warnings directly** |
   | **Warn** on a post | **Give warnings on posts** |
   | **Warn** on a member's profile | **Give users warnings directly** |

   For the others, look through the [forum](../../reference/permissions/forum-moderator.md), [general](../../reference/permissions/general-moderator.md) and [profile post](../../reference/permissions/profile-post-moderator.md) moderator permissions.

2. Go to **Groups & permissions > Staff > Moderators**.

3. Select the super moderator's name. For a content moderator, select the forum below their name.

4. Select the permission, then select **Save**.

Ask the moderator to reload the page: the tool is there. To undo the fix, clear the permission and save again.

## Check for a permission that's refused

If the permission is selected and the tool is still missing, one of the person's user groups may refuse it. [**Never**](../../concepts/groups-and-permissions/permission-values.md) in any group overrides the moderator's own setting.

1. Go to **Groups & permissions > Permissions > Analyze permissions**.
2. For thread and post tools, select the **Node permissions** tab (a [node](../../concepts/forums/index.md) is a forum, category or other item in your forum list). For anything else, stay on **Global permissions**.
3. Enter the moderator's **Username**, choose the forum if you're asked for one, and select **Analyze**.
4. Find the permission. If its details show **Never**, change that value where it was set, or take the person out of the group. [Analyze a member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md) explains the results.
5. If the moderator can't see the forum at all, look at **View node**. Being a forum's moderator doesn't let someone into a private forum, so [give them access](../../running/members/groups-and-permissions/set-node-permissions.md).

Analyze the person again: the permission says **Yes**, and the tool appears when they reload the page. To undo the fix, set the old value again.

## If the menu offers only Deselect all

When you [select several threads or posts](./inline-moderation.md), the menu in the bar at the bottom lists only what you can do to every one of them. Merging also needs at least two. Look at the number in the bar, beside **Threads** or **Posts**:

- **It matches what you selected.** There's no action that you're allowed to use on all of them. Clear the selection with **Deselect all**, then try a single item. If that shows no actions either, an administrator can check the permissions as described above.
- **It's 0, although you selected some.** Your selection isn't reaching XenForo. The browser sends it in a cookie, so first allow cookies for the board, and try another browser. If it's still 0, something between the browser and the server, such as a firewall or Cloudflare, may be removing the cookie or sending back a stored answer. An administrator can check that service's log and its caching rules, then add an exception for only the address `<board-url>/inline-mod/`, or `<board-url>/index.php?inline-mod/` without [friendly URLs](../../installing/server/set-up-friendly-urls.md).

## If none of these fixed it

Note your XenForo version, the tool, the address of the page where it's missing, and what the permission analyzer shows, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Where to find moderator tools](../concepts/moderator-tools.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Edit or remove a moderator](../../running/members/staff/edit-or-remove-a-moderator.md)
