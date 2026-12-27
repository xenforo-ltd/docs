---
title: Ban an IP address
description: Block everyone at an IP address or in a range from opening your board, and copy your list of banned IPs to another board.
type: how-to
covers:
  - acp-task:XF:ban-an-ip-address
  - acp-navigation:XF:bannedIps
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An IP address identifies an internet connection. Banning one stops everyone who uses that connection from opening your board (apart from the admin control panel), whether or not they're logged in. Do this when someone keeps coming back with new accounts, or when unwanted visits come from one network. You need to be an administrator with the **Manage bans** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- **Check who else uses the address.** A household, school, office or mobile network can share one. [Find members by IP address](../../members/users/find-members-by-ip-address.md) lists the members who have used it, and the addresses that a member, including you, has used.
- **It may not last.** The person can come back from another connection, and someone else may be given the address later.
- **Don't ban your own address.** The ban applies to staff too. It doesn't cover the admin control panel, so if you do ban yourself, you can still go there and delete the ban.

## Steps

1. In the admin control panel, go to **Users > User discipline > Banned IP addresses**.

2. Under **Add IP ban**, enter an address or a range in **IP to ban**:

   | To ban | Enter, for example |
   | --- | --- |
   | One address | `203.0.113.25` or `2001:db8::25` |
   | Every address that starts the same way | `203.0.113.*` |
   | A range in CIDR notation, which network providers use | `203.0.113.0/24` or `2001:db8::/32` |

   An asterisk (`*`) can only be at the end, and doesn't work in an IPv6 address, the longer kind with colons. The shorter the part before the asterisk, the more people you shut out: `203.*` covers more than 16 million addresses.

3. In **Reason**, add a note for yourself and other administrators if you like. The visitor doesn't see it.

4. Select **Save**.

You can also start from a member. [Open their account](../../members/users/find-a-member.md), select the **IP addresses** tab, open the **•••** menu next to an address and select **Ban**.

## Check that it worked

The address or range is in the list. Anyone who opens the board from it sees "Your IP address has been banned." The **Last triggered** column then shows when that last happened.

## Undo the change

In the list, select the checkbox next to the ban, then select **Delete**. XenForo doesn't ask you to confirm. You can't edit a ban, so to change one, delete it and add it again.

## Copy the list to another board

1. On the first board, go to **Users > User discipline > Banned IP addresses** and select **Export**. Your browser downloads an XML file.
2. On the other board, open the same page and select **Import**.
3. In **Import from uploaded XML file**, choose the file, then select **Import**.

The import adds to the list. It skips bans that are already there and removes nothing.

## Related

- [Ban, discourage and warn members](./index.md): what each kind of ban stops
- [Discourage an IP address](./discourage-an-ip-address.md): make the board frustrating to use instead of blocking it
- [Ban a member in the control panel](./ban-a-member.md)
- [Look up information about an IP address](../../../moderating/members/look-up-an-ip-address.md): find out which network it belongs to
