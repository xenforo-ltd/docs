---
title: List a member's IP addresses
description: See the IPs logged for a member and which other members used each one.
type: how-to
covers:
  - mod-action:XF:member-ip-addresses
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An IP address identifies the internet connection that someone used to reach your board. XenForo records it when a member registers, logs in, [posts](../../concepts/content/threads-and-posts.md), sends a [direct message](../../using/direct-messages/index.md) or changes certain account settings. List a member's addresses to see where they usually connect from, or to check who else has used one of them. You need the **View IP addresses** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

## Before you start

- **A shared address isn't proof.** People in the same household, school or office often have the same one, and so can customers of the same mobile network. Look for other signs before you act.
- **Old records are deleted**, after 365 days by default. Administrators can change this with **Delete IP usage data after:** in [Logging options](../../reference/options/logging.md).

## Steps

1. Open the [member's profile](../../using/profiles/view-a-profile.md) and select **Moderator tools** at the top. If you can't open the profile, point to their name or avatar with a mouse, or tap it on a touch screen, to open their member card. Then select the gear icon.

2. Select **IP addresses**. A window lists up to 150 addresses, the most recently used first:

   | Column | What it shows |
   | --- | --- |
   | **IP** | The address. Select it to [look it up](./look-up-an-ip-address.md). |
   | **Total** | How many times XenForo recorded the member at this address |
   | **Earliest** | The first time |
   | **Latest** | The most recent time |

3. To see who else has used an address, select **More users** on its row. The list includes the member you started from, and shows how often and when each person used the address. Select a member to open their profile.

If you see "No IP logs were found for the requested user.", nothing has been recorded for the member, or the records have been deleted.

## Related

- [Find accounts that share IP addresses](./shared-ip-addresses.md): check all of a member's recent addresses at once
- [See the IP address used to post content](./content-ip-address.md)
- [Find members by IP address](../../running/members/users/find-members-by-ip-address.md): how administrators search for an address or a range
- [Ban an IP address](../../running/spam-and-safety/bans-and-warnings/ban-an-ip-address.md): how administrators block one
