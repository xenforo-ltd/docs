---
title: See the IP address used to post content
description: View the IP address recorded for a post, profile post, comment or direct message.
type: how-to
covers:
  - mod-action:XF:content-ip
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

An IP address identifies the internet connection that someone used to reach your board. XenForo records one with each [post](../../concepts/content/threads-and-posts.md), [profile post](../../using/profiles/post-on-profiles.md), comment on a profile post and [direct message](../../using/direct-messages/index.md). Check it when you want to know where one message came from, for example when it doesn't look like the member's own work, or when a guest (a visitor who isn't logged in) wrote it. You need the **View IP addresses** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

## Before you start

- You must be able to see the message. For a direct message, that means you're one of the people in it.
- Records are deleted after 365 days by default. Administrators can change this with **Delete IP usage data after:** in [Logging options](../../reference/options/logging.md).

## Steps

1. Find the post, profile post, comment or direct message.

2. Select **IP** in the row of links below it. On a narrow screen, open the **•••** menu first, except in a direct message.

3. Read the addresses in the window that opens:

   - **Content IP** is the address the message was posted from. Later edits don't change it.
   - **User registration IP** is the address the author registered from. It's missing for a guest, and when the record has been deleted.

   The text in parentheses is the connection's host name, a name that the network's owner gives it. If it has none, the address is repeated.

4. To find out more about an address, select it. See [Look up information about an IP address](./look-up-an-ip-address.md).

Two different addresses aren't suspicious on their own. The author may have registered at home and posted from a phone, for example.

## If you can't see an address

- **There's no IP link**: no address was recorded with the message, or you don't have the permission.
- **"No IP address information is available for this content."**: the record has been deleted because of its age.

## Related

- [List a member's IP addresses](./member-ip-addresses.md): compare the address with the others the member has used
- [Find accounts that share IP addresses](./shared-ip-addresses.md)
- [Clean up a spammer](./clean-up-a-spammer.md)
- [Clean up gallery spam](../../official-add-ons/media-gallery/moderating/check-ips-and-clean-spam.md): the same check for media, albums and their comments
