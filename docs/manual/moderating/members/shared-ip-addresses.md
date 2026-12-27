---
title: Find accounts that share IP addresses
description: List other members who have used the same IPs, to spot duplicate accounts.
type: how-to
covers:
  - mod-action:XF:shared-ips
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

An IP address identifies the internet connection that someone used to reach your board. The **Shared IPs** tool takes every address a member has used recently and lists the other members who have used any of them. Use it when you suspect that one person has more than one account, such as a banned member who has come back. You need the **View IP addresses** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

## Before you start

- **A match isn't proof.** People in the same household, school or office often have the same address, and so can customers of the same mobile network.
- **No match isn't proof either.** One person can use different connections for each account.
- **The tool looks at the last 28 days** by default. Administrators can change this with **Shared IPs check limit** in [Spam management options](../../reference/options/spam-management.md).

## Steps

1. Open the [member's profile](../../using/profiles/view-a-profile.md) and select **Moderator tools** at the top. If you can't open the profile, point to their name or avatar with a mouse, or tap it on a touch screen, to open their member card. Then select the gear icon.
2. Select **Shared IPs**. A window lists each matching member with the date they joined, their message count and their [reaction score](../../concepts/content/reactions.md). "No matching users were found." means that nobody else used the member's addresses in that time.
3. Under each member, look at the addresses the two accounts share, how many times that member used each one, and when. To see which network an address belongs to, select it to [look it up](./look-up-an-ip-address.md).

## Judge a match

The window gives you three things to weigh up:

- **How many addresses match.** Several matching addresses say more than one does.
- **When each account used them.** Look for dates close together.
- **When the other account joined.** If the member you started from was banned or warned, compare that date with it.

If only one address matches, it may belong to a shared network, which many members use. To check, [list the member's IP addresses](./member-ip-addresses.md) and select **More users** next to the address.

A **Spam** button beside an account opens the [spam cleaner](./clean-up-a-spammer.md). It appears on every account you can use the spam cleaner on, so it isn't a sign that the account belongs to a spammer.

## Related

- [See a member's previous usernames](./username-history.md)
- [Ban a member from their profile](./ban-a-member.md)
- [Merge two member accounts](../../running/members/users/merge-two-members.md): how administrators combine accounts that belong to one person
- [Find members by IP address](../../running/members/users/find-members-by-ip-address.md): how administrators search for an address or a range
