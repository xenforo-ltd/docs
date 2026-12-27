---
title: Visitors see that the board is closed
description: Reopen a board that shows visitors a message saying it's unavailable, and get in while it's closed.
type: troubleshooting
covers:
  - troubleshooting:XF:board-closed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Instead of your [board](../../concepts/board/index.md), visitors see "Sorry, we're currently unavailable. Please check back later.", or a message that an administrator wrote. This means that the board has been closed, usually [for maintenance](../../running/system/logs-and-maintenance/close-the-board.md). While it's closed, only [administrators](../../concepts/groups-and-permissions/administrators.md) can use it. Members and moderators can't.

An administrator with the **Manage options** admin permission can reopen it. If you're not an administrator, there's nothing to fix on your side. Leave the page open: it checks again every minute.

## Reopen the board

If other people help you run the board, first ask whether one of them closed it and still needs it closed.

1. Open the [admin control panel](../../running/system/admin-control-panel/index.md) by adding `/admin.php` to the board's address, such as `https://example.com/admin.php`, and log in. This works while the board is closed.
2. Go to **Setup > Options > Board active**.
3. Select **Board is active**.
4. Select **Save**.

To check, open the board in a private browser window, where you aren't logged in. You should see the board, not the message. To undo the fix, clear **Board is active** and save.

## Log in if you're an administrator who sees the message

The board and the admin control panel have separate logins, so you can be logged in to one and not the other. Until you log in to the board, it treats you as a visitor.

1. On the page with the message, select **Log in** at the top.
2. Log in with your administrator account.

You should now see the board, with a notice that says "The forum is currently closed. Only administrators may access the forum." The notice links to the option that reopens it. If you still see the visitors' message, your account isn't an administrator. If you can't log in, see [You can't log in or stay logged in](./cannot-stay-logged-in.md).

## Check for a different message

Some messages look similar but have another cause, and changing **Board is active** doesn't clear them:

- "The site is currently being upgraded. Please check back later." See [The site says it's being upgraded](../installing-and-upgrading/site-being-upgraded.md).
- A plain error page without your board's logo and colors usually comes from the web server, not from XenForo. Ask your host about it.

## If none of these fixed it

Note the exact message, your XenForo version, and whether **Board is active** is selected. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Close the board for maintenance](../../running/system/logs-and-maintenance/close-the-board.md): how to close it and change the message
- [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md)
- [The board redirects to the wrong address](./wrong-board-url.md)
