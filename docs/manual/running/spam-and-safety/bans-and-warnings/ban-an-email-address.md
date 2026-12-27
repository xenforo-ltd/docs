---
title: Ban an email address
description: Stop people registering with an email address or any address at a domain, and copy your list of banned emails to another board.
type: how-to
covers:
  - acp-task:XF:ban-an-email-address
  - acp-navigation:XF:bannedEmails
  - route:XF:admin:banning
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Banning an email address stops anyone registering with it. You can ban one address or a pattern, such as every address at a domain that spammers use. You need to be an administrator with the **Manage bans** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

An email ban has no effect on members who already use a matching address, except that members can't change their address to one. To shut out an existing member, [ban the member](./ban-a-member.md).

## Steps

1. In the admin control panel, go to **Users > User discipline > Banned emails**.

2. Under **Add email ban**, enter an address or a pattern in **Email to ban**. An asterisk (`*`) stands for any characters. Avoid banning the domain of a large email provider, because you'd turn away everyone who uses it. If what you enter has no asterisks and isn't a complete address, XenForo may add some:

   | To ban | Enter | XenForo saves |
   | --- | --- | --- |
   | One address | `sam@example.com` | `sam@example.com` |
   | Every address at a domain | `@example.com` | `*@example.com` |
   | Every address at its subdomains, such as `mail.example.com` | `*@*.example.com` | `*@*.example.com` |
   | Every address that contains a word | `casino` | `*casino*` |

   Start a domain with `@`. Without it, `example.com` becomes `*example.com`, which also bans addresses at `anotherexample.com`.

3. In **Reason**, add a note for yourself and other administrators if you like. The person registering doesn't see it.

4. Select **Save**.

## Check that it worked

The ban is in the list, as XenForo saved it. Someone who tries to register with a matching address sees "The email address you entered has been banned by the administrator. Please try another." The **Last triggered** column then shows when that last happened.

## Undo the change

In the list, select the checkbox next to the ban, then select **Delete**. XenForo doesn't ask you to confirm. You can't edit a ban, so to change one, delete it and add it again.

## Copy the list to another board

1. On the first board, go to **Users > User discipline > Banned emails** and select **Export**. Your browser downloads an XML file.
2. On the other board, open the same page and select **Import**.
3. In **Import from uploaded XML file**, choose the file, then select **Import**.

The import adds to the list. It skips bans that are already there and removes nothing.

## Related

- [Ban, discourage and warn members](./index.md): what each kind of ban stops
- [Ban an IP address](./ban-an-ip-address.md)
- [Set up spam checks](../spam/set-up-spam-checks.md): stop spammers whose addresses you don't know
- [Configure registration](../../members/registration-and-login/configure-registration.md)
