---
title: View the cookie consent log
description: See which types of cookies visitors agreed to, with the date and IP address, and set how long the entries are kept.
type: how-to
covers:
  - acp-task:XF:view-the-cookie-consent-log
  - acp-navigation:XF:cookieConsentLog
  - route:XF:admin:logs/cookie-consent
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

The cookie consent log records what visitors chose when your [board](../../../concepts/board/index.md) asked them about cookies. An administrator can use it to show that someone agreed, or to answer a member who asks. You need the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Cookie consent](./set-up-cookie-consent.md) must be set to **Advanced (Beta)**. The other settings don't write to this log, even when a guest accepts the **Simple** message.

## Steps

1. In the admin control panel, go to **Logs > Users > Cookie consent log**. The newest entries are first.
2. To narrow the list, enter a member's exact username, an IP address (the network address a visitor connects from), or both, then select **Filter**. For a range of IP addresses, use a form such as `192.0.2.*` or `192.0.2.0/24`.
3. To see one entry on its own, select the text in its **Consented groups** column.

Each entry shows:

| Column | What it holds |
| --- | --- |
| **User** | The member. It's blank for a guest. |
| **IP address** | The address they made the choice from |
| **Date** | When they made it |
| **Consented groups** | The types they allowed: **Optional cookies**, **Third-party cookies** or both. It's blank if they rejected both. |

A visitor who changes their mind gets another entry, so the newest one for a person is their latest choice in that browser. Someone who uses two browsers chooses in each.

## Change how long entries are kept

XenForo deletes entries after 90 days. To change that, go to **Setup > Options > Logging options** and set **Cookie consent log length** to a number of days, or to 0 to keep them for good. If you shorten the length, the next daily clean-up permanently deletes entries older than that. This needs the **Manage options** permission.

## Related

- [Manage cookie consent](../../../using/settings/manage-cookie-consent.md): what visitors see
- [Logs](../../../concepts/system/logs.md): the other logs XenForo keeps
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md)
