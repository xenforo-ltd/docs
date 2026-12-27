---
title: Look up information about an IP address
description: Follow an IP to an external lookup service, including for visitors in the online list.
type: how-to
covers:
  - mod-action:XF:ip-lookup
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

An IP address identifies the internet connection that someone used to reach your board. In most places where XenForo shows you one, you can select it to open a page about it on an outside lookup website. Do this to learn more about a connection, such as which network it belongs to, before you decide what to do about a member or guest (a visitor who isn't logged in). You need the **View IP addresses** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

## Before you start

- To use the online list, you also need the **View member lists** permission.
- The lookup website isn't part of your board. Opening it sends it the address you selected.
- A lookup describes a connection, not a person. Any location it gives can be wrong, so don't treat it as where someone lives.

## Steps

Start from content or a member, or from the list of people who are online.

### From content or a member

1. Open a place that shows the address:
   - [The IP address used to post content](./content-ip-address.md)
   - [A member's IP addresses](./member-ip-addresses.md)
   - [Accounts that share IP addresses](./shared-ip-addresses.md)
   - [The approval queue](../approvals/approve-new-members.md), where a new member's entry shows the address they registered from
   - [The spam cleaner](./clean-up-a-spammer.md)
2. Select the address. The lookup website opens in a new tab.

### From the online list

1. Open the [Current visitors](../../using/profiles/whos-online.md) page. In the navigation at the top of the page, open the menu next to **Members** and select **Current visitors**. On a narrow screen, select the menu button at the left of the navigation bar first.
2. Optionally, select **Guests** or **Robots** to list only those visitors.
3. Select the IP address on the visitor's entry. A window opens. **Content IP** is the address they're using now. For a member, **User registration IP** is the one they registered from, if it's still on record. The text in parentheses is the connection's host name, a name that the network's owner gives it, or the address again if it has none.
4. Select the address in the window. The lookup website opens in a new tab.

## Use a different lookup website

XenForo uses `whatismyipaddress.com` unless an administrator chooses another website with **IP information URL** in [External service provider options](../../reference/options/external-service-provider.md).

## Related

- [Ban an IP address](../../running/spam-and-safety/bans-and-warnings/ban-an-ip-address.md): how administrators block an address or a whole range
- [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md)
- [Find members by IP address](../../running/members/users/find-members-by-ip-address.md)
