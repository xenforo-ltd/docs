---
title: Send notices, alerts and email
description: Reach your members with notices, alerts, direct messages, email and the activity summary email.
type: explanation
covers: []
replaces:
  - /manual/communication
  - /manual/communication/contact
  - /manual/communication/overview
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo gives you five ways to tell members something, from a message on every page to an email. They differ in who sees them, how hard they are to miss and whether you can take them back. These guides are for administrators, who use the **Communication** menu in the [admin control panel](../../system/admin-control-panel/index.md).

## Which one to use

| | Where people see it | Use it for |
| --- | --- | --- |
| Notice | On the board's pages, for as long as you want | News, warnings and welcome messages. It's the only one that guests (visitors who aren't logged in) see. |
| Alert | In the member's [alerts](../../../using/notifications/read-your-alerts.md), the list that also tells them about replies | A short message with a link |
| Direct message | In the member's [direct messages](../../../using/direct-messages/index.md), a private conversation on the board | A longer message that members can reply to |
| Email | In the member's email inbox | Reaching members who don't visit any more |
| Activity summary | In the member's email inbox, sent for you | Bringing back members who haven't visited for a while |

You can edit a notice or turn it off at any time. Once sent, an alert, direct message or email can't be called back, so test it or preview it first.

For all but the activity summary, you choose who is included with [criteria](../../../concepts/board/criteria.md): rules such as which [user groups](../../../concepts/groups-and-permissions/user-groups.md) someone is in.

## Messages on the board

- [Create a notice](./create-a-notice.md)
- [Show a dismissed notice again](./show-a-dismissed-notice-again.md): bring it back for members who closed it

## Messages sent right away

These need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

- [Send an alert to members](./send-an-alert.md)
- [Send a direct message to members](./message-members.md)
- [Email members](./email-members.md)

## Email for members who have been away

The activity summary email shows recent [threads and posts](../../../concepts/content/threads-and-posts.md) to members who haven't visited for two weeks or more, by default. It's on by default, and goes only to members who have it turned on.

- [Set up the activity summary email](./set-up-the-activity-summary-email.md): turn it on or off, choose when it's sent, and test it
- [Add an activity summary section](./add-an-activity-summary-section.md): choose what it contains

## Related

- [How XenForo sends email](../../../concepts/system/email.md)
- [Set up outgoing email](../../../installing/email/set-up-outgoing-email.md): get email working before you send any
- [Create a help page](../../system/board-settings/create-a-help-page.md): publish information that people can look up at any time

