---
title: Direct message permissions
description: The permissions in the Direct message permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:conversation.editOwnMessage
  - permission:XF:conversation.editOwnMessageTimeLimit
  - permission:XF:conversation.maxRecipients
  - permission:XF:conversation.react
  - permission:XF:conversation.receive
  - permission:XF:conversation.start
  - permission:XF:conversation.uploadAttachment
  - permission:XF:conversation.uploadVideo
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **Direct message permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Start direct messages | Yes, No or Never | `conversation.start` | [Send a direct message](../../using/direct-messages/send-a-direct-message.md) |
| Receive new direct messages | Yes, No or Never | `conversation.receive` | [Send a direct message](../../using/direct-messages/send-a-direct-message.md) |
| React to messages | Yes, No or Never | `conversation.react` | [Edit and react to direct messages](../../using/direct-messages/edit-and-react.md) |
| Upload attachments to direct messages | Yes, No or Never | `conversation.uploadAttachment` | [Read and reply to direct messages](../../using/direct-messages/read-and-reply.md) |
| Upload video/audio to direct messages | Yes, No or Never | `conversation.uploadVideo` | [Upload a video](../../using/editor/upload-a-video.md) |
| Edit own messages | Yes, No or Never | `conversation.editOwnMessage` | [Edit and react to direct messages](../../using/direct-messages/edit-and-react.md) |
| Time limit on editing own messages (minutes) | Unlimited or a number | `conversation.editOwnMessageTimeLimit` | [Edit and react to direct messages](../../using/direct-messages/edit-and-react.md) |
| Maximum direct message recipients | Unlimited or a number | `conversation.maxRecipients` | [Send a direct message](../../using/direct-messages/send-a-direct-message.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Send a direct message](../../using/direct-messages/send-a-direct-message.md)
- [Edit and react to direct messages](../../using/direct-messages/edit-and-react.md)
- [Upload a video](../../using/editor/upload-a-video.md)
- [Read and reply to direct messages](../../using/direct-messages/read-and-reply.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
