---
title: Find members by IP address
description: See which IP addresses a user has used, and which other users have used the same address.
type: how-to
covers:
  - acp-task:XF:find-users-by-ip-address
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An IP address identifies the internet connection that someone used to reach your board. XenForo records it when a member registers, logs in, [posts](../../../concepts/content/threads-and-posts.md), sends a [direct message](../../../using/direct-messages/index.md) or changes certain account settings. You can list the addresses a member has used, and the members who have used an address, for example to check whether a banned member has come back with a second account. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- **A shared address isn't proof.** People in the same household, school or office often share one, and so can customers of the same mobile network. Look for other signs before you act.
- **Old records are deleted**, after 365 days by default. The option is **Delete IP usage data after:** in [Logging options](../../../reference/options/logging.md).

## Steps

Start from a member or from an address, depending on which you have.

### Start from a member

1. In the admin control panel, [find the member](./find-a-member.md) and open their account.
2. Select the **IP addresses** tab. It lists up to 150 addresses, the most recently used first, with the number of times each was recorded and the earliest and latest dates.
3. Next to an address, select **More users** to see every member who has used it. The list includes the member you started from.

### Start from an address

1. Go to **Users > Search for users**, then select the **Search by IP address** tab.

2. Enter an address, or a range of addresses:

   | To find | Enter, for example |
   | --- | --- |
   | One address | `192.168.1.20` |
   | Every address that starts the same way | `192.168.*` |
   | A range in CIDR notation, which network providers use | `192.168.0.0/16` or `2001:db8::/32` |

   An IPv6 address, the longer kind with colons, must be complete or a CIDR range.

3. Select **Search**.

## Check that it worked

The list is headed **Users logged at** and the address. Each entry shows how many times that member used the address, or the range, and when. Select a member to open their account.

If nobody has used the address, or the records have been deleted, you see "No users have been logged at the specified IP address."

## Related

- [Ban an IP address](../../spam-and-safety/bans-and-warnings/ban-an-ip-address.md): also in the **•••** menu next to each address on the **IP addresses** tab
- [Ban a member in the control panel](../../spam-and-safety/bans-and-warnings/ban-a-member.md)
- [Merge two member accounts](./merge-two-members.md): when both accounts belong to one person who meant no harm
- [Find accounts that share IP addresses](../../../moderating/members/shared-ip-addresses.md): how moderators do this from the board
- [Look up information about an IP address](../../../moderating/members/look-up-an-ip-address.md)
