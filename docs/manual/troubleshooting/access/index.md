---
title: Login and access problems
description: Fixes for login problems, locked accounts, security errors and a board that redirects or won't let visitors in.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages are for problems with getting into your [board](../../concepts/board/index.md) or part of it: someone can't log in, a member can't open a page that others can, or nobody can reach the board at all. Most of the fixes are for [administrators](../../concepts/groups-and-permissions/administrators.md), the people who run the board. If you're a member, [You can't log in or stay logged in](./cannot-stay-logged-in.md) starts with the things you can try yourself.

First find out how many people have the problem. If it's one person, the cause is usually their account, their browser or their [permissions](../../concepts/groups-and-permissions/permissions.md). If it's everyone, look at the board's settings or its server.

## Someone can't log in

- [You can't log in or stay logged in](./cannot-stay-logged-in.md): start here, whatever the login page says
- [An account is locked after failed logins](./account-locked.md): "Your account has temporarily been locked due to failed login attempts."
- [Two-step verification locks out an admin](./admin-locked-out-two-step.md): you've lost the phone or codes for the second step of logging in. If a member has, [turn off two-step verification for them](../../running/members/users/turn-off-two-step-verification.md).

## Someone is logged in but can't open or do something

- [A member can't see a forum or thread](./member-cant-see-content.md): "You do not have permission to view this page or perform this action."
- ["Security error occurred" when submitting a form](./security-error.md)

If they can see a [thread](../../concepts/content/threads-and-posts.md) but not reply to it, see [You can't post or reply](../../using/posting/cant-post-or-reply.md).

## Nobody can reach the board or its pages

- [Visitors see that the board is closed](./board-closed.md): administrators can still get in
- [The board redirects to the wrong address](./wrong-board-url.md)
- [Friendly URLs return "not found"](./friendly-urls-not-found.md): the board's index page works, but the pages it links to don't

If you see an error message instead, look under [Error messages and server problems](../errors/index.md).

## Related

- [Troubleshooting](../index.md): problems with everything else
- [User states](../../concepts/members/user-states.md): why an account may have fewer permissions than usual
- [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md): when someone was shut out on purpose
