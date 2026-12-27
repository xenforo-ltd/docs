---
title: Create a webhook
description: Send a request to an external URL whenever chosen content is created, edited or deleted.
type: how-to
covers:
  - acp-task:XF:create-a-webhook
  - acp-navigation:XF:webhooks
  - route:XF:admin:webhooks
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A webhook tells another service when something happens on your board, such as a new [thread](../../../concepts/content/threads-and-posts.md), a [report](../../../moderating/reports/index.md) or a new member. XenForo sends a message to a web address you choose each time. Create one when a service, or a developer, gives you a webhook URL. You need to be an administrator with the **Manage webhooks** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Get the URL from the service that will receive the messages. Use one that starts with `https://`, so that nobody can read them on the way.
- Check that the service understands XenForo's messages. Many chat services accept only their own format, and need something in between to translate.
- Decide whether you trust the service with your members' data. Webhooks [ignore permissions and include details such as email addresses](./index.md#webhooks).

## Steps

1. In the admin control panel, go to **Setup > Service providers > Webhooks**, then select **Add webhook**.
2. In **Title**, enter a name for the webhook. The **Description** is for your own reference and isn't sent.
3. In **Target URL**, enter the URL from the service.
4. In **Secret**, enter a long random password that you use nowhere else, and give the same one to the service. XenForo includes it in every message, so the service can tell that a message is from your board.
5. Select the heading of each type of content you want to send, such as **Threads**, to open it. Under **Events**, choose one:
   - **Send all events**
   - **Send only specific events**, then select them. The table below says what they mean.
6. To send threads from some [forums](../../../concepts/forums/index.md) only, select **Forum** in the **Threads** section. Choose **Include selected** or **Exclude selected**, then select the forums. The other sections, including **Posts**, have no such choice: they cover every forum, including private ones.
7. In **Content type**, leave **application/json** unless the service asks for **x-www-form-urlencoded**.
8. Leave **Enable SSL verification** and **Webhook is active** selected, then select **Save**.

## What the events mean

An event's name is the type of content, a dot, and what happened, such as `thread.insert`. Each section lists only the events it supports.

| Event ends in | Sent when |
| --- | --- |
| `insert` | It's created, even if it's [waiting for approval](../../../moderating/approvals/index.md) |
| `update` | Anything about it changes. For a thread, that includes each new reply. |
| `delete` | It's permanently deleted. A [soft deletion](../../../concepts/content/soft-and-permanent-deletion.md), which can be reversed, is an `update`. |
| `react`, `unreact` | Someone adds or removes a [reaction](../../../concepts/content/reactions.md) |
| `upvote`, `downvote` | Someone [votes](../../../concepts/content/content-voting.md) on it |
| `bookmark` | Someone [bookmarks](../../../using/finding-content/bookmark-content.md) it |
| `report` | Someone reports it to the [moderators](../../../moderating/concepts/moderators.md) |
| `warn` | A moderator gives a [warning](../../../moderating/warnings/index.md) for it |
| `feature`, `unfeature` | It's [featured](../../../using/finding-content/featured-content.md), or stops being featured |
| `poll_vote` | Someone votes in the thread's [poll](../../../using/posting/vote-in-a-poll.md) |
| `purchase_complete`, `purchase_reverse`, `purchase_reinstate` | A payment for a [user upgrade](../../../concepts/members/user-upgrades-and-payments.md) is received, is refunded or reversed, or has its reversal canceled |

For **User upgrades**, `insert`, `update` and `delete` are about the upgrade you offer, not about who buys it.

[Add-ons](../../../concepts/board/add-ons.md) can add sections and events. XenForo Media Gallery and XenForo Resource Manager both do.

## Check that it worked

Do something that triggers an event, such as starting a thread in a test forum. Then look for the message in the service. It's sent by a [background job](../../../concepts/system/background-jobs.md), so it can take a minute or more.

If nothing arrives, look in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md), at **Logs > Errors > Server error log**, for an entry that starts "Webhook to", followed by your URL. XenForo adds one each time the service can't be reached or answers with an error. It tries again after 5, 10 and 20 minutes, then drops that message.

If there's no entry, open the webhook and check that the event is selected. Then see [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md).

## Undo the change

In the list of webhooks, use the switch beside the webhook to turn it off, or select the delete icon and confirm. Events that happen while it's off aren't sent later. The service keeps whatever it has already received.

## Related

- [Connect other systems to the board](./index.md): how webhooks, API keys and OAuth2 clients differ
- [Receive webhooks](../../../../devs/rest-api/receive-webhooks.md): for developers, what each message contains
- [Create an API key](./create-an-api-key.md): let the service read from the board or reply
