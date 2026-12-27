---
title: Moderate direct messages
description: Handle reported direct messages and, with permission, edit messages or add participants in a direct message you belong to.
type: how-to
covers:
  - mod-action:XF:moderate-direct-messages
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Direct messages](../../using/direct-messages/index.md) are private conversations between members. [Moderators](../concepts/moderators.md) can't open the ones they aren't part of, whatever their [permissions](../../concepts/groups-and-permissions/permissions.md). You can deal with a message that somebody reports, and in a direct message you belong to, extra permissions let you edit anyone's message or add more people.

## Before you start

What you need depends on the task:

| To do this | You need |
| --- | --- |
| See reports about direct messages | To be a moderator, with **Give users warnings directly** |
| Edit another member's message | **Edit any message**, and to be in the direct message |
| Add people when the starter hasn't allowed it, or beyond your usual limit | **Always invite participants to direct messages**, and to be in the direct message |

Otherwise, the ordinary rules for [inviting members to a direct message](../../using/direct-messages/invite-members.md) apply.

## Steps

Follow the section for what you want to do.

### Deal with a reported message

1. In the [staff bar](../basics/staff-bar.md) at the top of the page, select **Moderator**, then **Reports**. If there's no **Reports** entry, your board [sends reports to a forum](../reports/reports-in-a-forum.md) instead.
2. Open the report. Its title starts with "Direct message reply in" and the direct message's title. You see the text of the reported message and the reporter's reason, but not the rest of the conversation.
3. If you need the context, ask someone in the direct message to [invite you](../../using/direct-messages/invite-members.md). The member who started it can normally do this. Others can only if the starter allowed it. Once you're in, you see everything from the beginning, and everyone in it can see that you've joined.
4. Decide what to do about the member. Select their name in the report to open their profile, where you can [warn them](../warnings/warn-a-member.md) or [ban them](../members/ban-a-member.md). If they're a spammer, [clean up their content](../members/clean-up-a-spammer.md).
5. [Resolve or reject the report](../reports/resolve-a-report.md).

You can't delete a single message. An administrator can [delete every direct message a member has started](../../running/members/users/delete-a-members-direct-messages.md).

### Edit a message

1. Open the direct message and select **Edit** below the message.

   :::danger
   XenForo doesn't keep the earlier text, mark the message as edited or tell its author. It isn't in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md) either. Copy the original first, and tell the people involved what you changed.
   :::

2. Change the text, then select **Save**.

If there's no **Edit** on any message, the direct message may be closed. Nobody can edit messages in a closed one, including moderators. The member who started it can open it again.

### Add people

1. In the direct message, find **Direct message participants** (at the side of the page, or below the messages on a narrow screen) and select **Invite more**.

2. In **Invite members**, enter their usernames.

   :::danger
   Everyone you add can read the whole direct message from the beginning, and you can't remove them. Check that nothing in it should stay private.
   :::

3. Select **Invite**.

Members' [privacy settings](../../using/settings/control-your-privacy.md) still apply. If you get "You may not send a direct message to the following recipients", the people named don't accept direct messages from you, or their account is banned or disabled. [**Bypass user privacy**](../concepts/bypassing-member-privacy.md) gets past the privacy settings, but not a ban or a disabled account.

## Check that it worked

A resolved report is no longer among the open reports. An edited message shows its new text, and people you added are listed under **Direct message participants**.

## Undo the change

- **Edited message:** edit it again and paste in the original.
- **Added people:** you can't remove them. They can [leave](../../using/direct-messages/leave-a-direct-message.md), but they may already have read it.

To reopen a report, see [Resolve, reject or reopen a report](../reports/resolve-a-report.md).

## Related

- [Find and review reports](../reports/review-reports.md)
- [See the IP address used to post content](../members/content-ip-address.md): includes direct messages you're in
- [Direct message moderator permissions](../../reference/permissions/direct-message-moderator.md)
