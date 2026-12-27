---
title: View the spam trigger log
description: See which registrations and messages the spam checks held or refused, and which check was the reason.
type: how-to
covers:
  - acp-task:XF:view-the-spam-trigger-log
  - acp-navigation:XF:spamTriggerLog
  - route:XF:admin:logs/spam-trigger
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

The spam trigger log lists the registrations and messages that XenForo's [spam checks](./set-up-spam-checks.md) held for approval or refused. Look here when a genuine person says they were blocked, or to see whether your checks are too strict. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Logs > Spam > Spam trigger log**. The newest entries come first, and XenForo keeps them for 30 days.
2. Find the entry by username and date. Guests are shown as **Unknown account**. The line under the name says:
   - **Moderated**: held for someone to approve in the [approval queue](../../../moderating/approvals/approval-queue.md).
   - **Rejected**: refused.
3. Select the entry to open it. **Request state** shows what the person sent, including the text of a refused message. It can contain personal information such as an email address, so don't post it in public.

## What each reason means

The reason is next to the username. An entry can have more than one.

| Reason | What it means |
| --- | --- |
| "StopForumSpam matched" | The username, email address or IP address is in the Stop Forum Spam database. The numbers are how often each was reported. |
| "DNSBL matched" | The IP address is on a DNS block list (DNSBL), a list of addresses used by spammers, such as Project Honey Pot. |
| "Shared IP with banned users" | A banned member, named in the entry, recently used the same IP address. |
| "Shared IP with rejected users" | The same, for a member whose registration was rejected. |
| "Pre-registration action content matched" | The person wrote a post [before registering](../../../using/account/post-before-registering.md), and it looked like spam. |
| "Spam phrase matched" | The message contains the phrase shown, from your **Spam phrases** option. |
| "Akismet matched" | The Akismet service judged the message to be spam. |

People in the same household, school or company can share an IP address, so a shared address alone doesn't prove that someone is a spammer.

## Check that it worked

If you found the reason, you know which check to change in [Set up spam checks](./set-up-spam-checks.md). To let the person through:

- **Held registration or message**: approve it in the approval queue.
- **Refused registration**: [accept the rejected member](./view-the-rejected-user-log.md).
- **Refused message**: ask them to post it again after you've changed the check. XenForo didn't save it on the board.

If it happened in the last 30 days and there's no entry, a spam check didn't stop them. Failed CAPTCHAs and forms sent before the registration timer ended aren't logged here.

## Related

- [View the rejected user log](./view-the-rejected-user-log.md)
- [Stop spam](./index.md)
- [Look up an IP address](../../../moderating/members/look-up-an-ip-address.md): see who else used it
- [Search the logs](../../system/logs-and-maintenance/search-the-logs.md)
