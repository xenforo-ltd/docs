---
title: Reach members and search engines
description: Send notices, alerts and email to members, help search engines index the board, and connect other systems.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages are for administrators who want to tell their members something, help people find the [board](../../concepts/board/index.md) through a search engine such as Google, or let other software work with the board. You do this work in the [admin control panel](../system/admin-control-panel/index.md). The three subjects are separate, so go straight to the one you need.

## Tell members something

Choose by who should see the message, and where:

| To reach | Use |
| --- | --- |
| Everyone who visits, including guests who aren't logged in | [A notice](./communication/create-a-notice.md): a message shown on the board's pages |
| Members, with a short message the next time they're on the board | [An alert](./communication/send-an-alert.md): an entry in the member's [list of alerts](../../using/notifications/read-your-alerts.md) |
| Members, with a message they can keep and reply to | [A direct message](./communication/message-members.md): a [private conversation](../../using/direct-messages/index.md) between each member and the account you send it from |
| Members who may not be visiting the board | [An email](./communication/email-members.md): by default, it goes only to members who agreed to receive email from you |

You can send each of these to everyone, or only to people who match rules you set, such as belonging to a [user group](../../concepts/groups-and-permissions/user-groups.md).

XenForo can also write to members for you. The activity summary is an email about recent [threads and posts](../../concepts/content/threads-and-posts.md), for members who haven't visited for a while and have agreed to receive it. It's turned on when you install XenForo.

- [Send notices, alerts and email](./communication/index.md): all the tasks for communication
- [Set up the activity summary email](./communication/set-up-the-activity-summary-email.md): choose who gets it, how often and what's in it

## Help people find the board in search engines

Search engines can read only what a guest can see, so they can't read the threads in a private [forum](../../concepts/forums/index.md). For the pages guests can see, XenForo builds an XML sitemap: a list of their addresses, written for search engines. A new board rebuilds the sitemap automatically, but you tell search engines where it is yourself.

:::note[XenForo Cloud]
On XenForo Cloud, the board's default `robots.txt` file, which tells search engines what to leave alone, already gives them the sitemap's address.
:::

- [Help search engines index the board](./search-engines/index.md): all the tasks for search engines
- [Set up the XML sitemap](./search-engines/set-up-the-xml-sitemap.md): choose what goes in it and tell search engines where it is
- [Control indexing of a forum](./search-engines/control-search-engine-indexing-for-a-forum.md): ask search engines to leave a public forum's threads out of their results
- [Create a route filter](./search-engines/create-a-route-filter.md): change a word in your page addresses, such as `forums` to `community`, or redirect an old address

## Connect other software

You need these pages only if you have another website, app or service to connect.

- [Connect other systems to the board](./integrations/index.md): how the connections work, and which one to use
- [Create an API key](./integrations/create-an-api-key.md): let a program read or change the board's data
- [Create an OAuth2 client](./integrations/create-an-oauth2-client.md): let an app ask members for access to their accounts
- [Create a webhook](./integrations/create-a-webhook.md): tell another system when something on the board changes
- [Add Google Analytics](./integrations/add-google-analytics.md): measure visits to the board

To write a program that uses these connections, see [The REST API](../../../devs/rest-api/index.md) in the developer docs.

## Who can do this work

If a menu or page is missing, your administrator account may not have the [admin permission](../../concepts/groups-and-permissions/administrators.md) for it.

| To work on | Go to | Admin permission |
| --- | --- | --- |
| Notices | **Communication > Notices** | **Manage notices** |
| Alerts, direct messages and email | **Communication > Contact users** | **Manage users and moderators** |
| The activity summary email | **Communication > Activity summary** | **Manage activity summary**, and **Manage options** to change the settings |
| The XML sitemap | **Setup > Options > XML sitemap generation** | **Manage options** |
| Indexing of a forum | **Forums > Nodes** | **Manage nodes** |
| Route filters | **Setup > Navigation > Route filters** | **Manage options** |
| API keys | **Setup > Service providers > API keys** | None: only a super administrator (one with access to everything) can manage them |
| OAuth2 clients | **Setup > Service providers > OAuth2 clients** | **Manage OAuth2 clients** |
| Webhooks | **Setup > Service providers > Webhooks** | **Manage webhooks** |
| Google Analytics | **Setup > Options > Search engine optimization (SEO)** | **Manage options** |

## Related

- [How XenForo sends email](../../concepts/system/email.md): the emails a board sends by itself, such as reply notifications
- [Email isn't sending](../../troubleshooting/email/email-not-sending.md)
- [User and page criteria](../../concepts/board/criteria.md): the rules that decide who sees a notice, and where
- [Set up registration and logging in](../members/registration-and-login/index.md): let members log in with an account from another service
- [Customize robots.txt](../../xenforo-cloud/files/customize-robots-txt.md): on XenForo Cloud, choose what search engines are asked to leave alone
