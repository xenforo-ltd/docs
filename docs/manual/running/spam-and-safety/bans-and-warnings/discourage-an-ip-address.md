---
title: Discourage an IP address
description: Make your board slow and unreliable for everyone at an IP address or in a range, without telling them why.
type: how-to
covers:
  - acp-task:XF:discourage-an-ip-address
  - acp-navigation:XF:discouragedIps
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

An IP address identifies an internet connection. Discouraging one makes your board work badly for everyone who uses that connection, including guests: pages load slowly, and some come up blank or send them somewhere else. Use it when a troublemaker keeps coming back with new accounts and a ban would only tell them to try another way in. [Ban, discourage and warn members](./index.md) lists the effects. You need to be an administrator with the **Manage bans** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- **Check who else uses the address.** A household, school, office or mobile network can share one. [Find members by IP address](../../members/users/find-members-by-ip-address.md) lists the members who have used it.
- **Don't discourage your own address.** Staff are affected too, though not in the admin control panel.
- **It also stops registration.** Anyone at the address who tries to register sees "New registrations are currently not being accepted." To let them register, turn off **Prevent discouraged IP addresses from registering** in **Setup > Options > User discouragement and discipline**. It's an [advanced option](../../system/admin-control-panel/show-advanced-options.md), so you may have to show those first.

## Steps

1. In the admin control panel, go to **Users > User discipline > Discouraged IP addresses**.

2. Under **Add discouraged IP**, enter an address or a range in **IP to discourage**:

   | To discourage | Enter, for example |
   | --- | --- |
   | One address | `203.0.113.25` or `2001:db8::25` |
   | Every address that starts the same way | `203.0.113.*` |
   | A range in CIDR notation, which network providers use | `203.0.113.0/24` or `2001:db8::/32` |

   An asterisk (`*`) can only be at the end, and doesn't work in an IPv6 address, the longer kind with colons.

3. In **Reason**, add a note for yourself and other administrators if you like. The visitor doesn't see it.

4. Select **Save**.

You can also start from a member. [Open their account](../../members/users/find-a-member.md), select the **IP addresses** tab, open the **•••** menu next to an address and select **Discourage**.

## Check that it worked

The address or range is in the list. When someone next opens the board from it, the **Last triggered** column shows the time. The column doesn't change when the visitor is a member who is [discouraged by account](./discourage-a-member.md), because XenForo checks the account first.

## Undo the change

In the list, select the checkbox next to the address, then select **Delete**. XenForo doesn't ask you to confirm. You can't edit an entry, so to change one, delete it and add it again.

## Copy the list to another board

On the first board, select **Export** at the top of the **Discouraged IP addresses** page, then select **Import** on the same page of the other board. The import skips addresses that are already in the list.

## Related

- [User discouragement and discipline options](../../../reference/options/user-discouragement-and-discipline.md): make the effects stronger or weaker
- [Ban an IP address](./ban-an-ip-address.md): block the address completely
