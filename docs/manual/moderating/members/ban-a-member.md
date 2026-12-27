---
title: Ban a member from their profile
description: Ban a member permanently or until a date, with a reason.
type: how-to
covers:
  - mod-action:XF:ban-member
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A ban stops a member using the board with their account, permanently or until a date you choose. Use it for serious or repeated rule-breaking, when a [warning](../warnings/index.md) isn't enough. You need to be a [moderator](../concepts/moderators.md) with the **Ban users** [permission](../../concepts/groups-and-permissions/permissions.md). An administrator who isn't also a moderator can [ban a member in the control panel](../../running/spam-and-safety/bans-and-warnings/ban-a-member.md) instead.

## Before you start

- **You can't ban an administrator, another moderator or yourself.**
- **The member's [posts](../../concepts/content/threads-and-posts.md) stay on the board.** If the account exists only to send spam, [clean up the spammer](./clean-up-a-spammer.md) instead, which bans them and removes what they posted.
- **A ban covers the account, not the person.** They can still read what guests (visitors who aren't logged in) can see, and may try to register again.

## Steps

1. Open the member's [profile](../../using/profiles/view-a-profile.md), for example by selecting their name beside one of their posts, then their name again on the card that appears.
2. At the top of the profile, select **Moderator tools**, then **Ban member**. A window opens. If you can't open the profile, point at the member's name, or tap it on a touch screen. On the card that appears, select the gear icon, then **Ban member**.
3. Under **Ban length**, keep **Permanent**, or select **Until** and choose a date after today. If you leave the date empty, the ban is permanent. A ban with a date ends at the start of that day in your time zone, and XenForo lifts it within about an hour.
4. In **Reason for banning**, say why, in up to 255 characters. The member sees this text. You can leave it empty.
5. Select **Save**.

## Check that it worked

Open the **Moderator tools** menu again. It now has **Edit ban** instead of **Ban member**, and the member's name is crossed out. Only staff who can ban members or bypass privacy settings see it crossed out.

The next time the member opens a page while logged in, they see that they've been banned, with your reason and the end date if you gave them. XenForo doesn't send them a message about it.

## Undo the change

[Lift the ban](./lift-a-ban.md). The member can use the board again straight away.

## Related

- [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md): what a ban does and doesn't stop
- [Ban a member from replying to a thread](../threads/reply-ban-a-member.md): when the problem is in one thread
- [Find accounts that share IP addresses](./shared-ip-addresses.md): check whether the member has another account
