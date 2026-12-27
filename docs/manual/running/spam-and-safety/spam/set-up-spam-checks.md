---
title: Set up spam checks
description: Check registrations and new members' messages with Stop Forum Spam, Project Honey Pot, Akismet and phrases you choose.
type: how-to
covers:
  - acp-task:XF:set-up-spam-checks
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Spam checks look at new registrations and at new members' messages, and hold or refuse the ones that look like spam. Some are on from the start. Set up the rest when spam accounts or messages are getting through. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Make sure someone regularly checks the [approval queue](../../../moderating/approvals/approval-queue.md). Held accounts and messages wait there until a moderator decides.
- [Show advanced options](../../system/admin-control-panel/show-advanced-options.md). The registration checks are hidden until you do.
- Get a key for each service you want to add: [Akismet](https://akismet.com/signup/), which checks messages, or [Project Honey Pot](https://www.projecthoneypot.org/index.php), which lists suspicious IP addresses. Stop Forum Spam, a shared database of known spammers, needs a key only if you want to report spammers to it.
- These services receive personal data. Stop Forum Spam gets the username, email address and IP address of each person who registers, and Akismet gets the same details with each message it checks. Say so in your [privacy policy](../terms-and-privacy/set-terms-and-privacy-policy.md).

## Steps

All the settings are at **Setup > Options > Spam management** in the admin control panel. Change the ones you need, then select **Save**.

### Check registrations

1. Under **Stop Forum Spam**, keep **Check new registrations against the StopForumSpam database.** selected. It counts one flag each for a listed username, email address and IP address, so three at most. By default, a listing counts only if it was recorded within the last 7 days and at least 5 times.
2. Set how many flags hold a registration for approval, in **Moderate registrations when this many warning flags are detected** (1 by default), and how many reject it, in **Reject registrations when this many warning flags are detected** (3 by default). Lower numbers catch more spammers, and more genuine people.
3. To report spammers, select **Submit spammer information to StopForumSpam using API key** and enter your key. XenForo then reports each person you ban with the [spam cleaner](./configure-the-spam-cleaner.md).
4. To use Project Honey Pot, keep **Check DNSBL on registration** selected (a DNSBL is a list of suspicious IP addresses that XenForo looks up through DNS), enter your **Project Honey Pot key**, and choose an **Action**: hold the registration or block it. Without a key, this setting does nothing while the Stop Forum Spam check is on.
5. Keep **Manually approve registration if user shares IP used by a banned or rejected user in last:** selected to hold people who come back with a new account. The default is 7 days.
6. In **Registration timer**, set the fewest seconds the form must take. The default is 10. The **Register** button counts down, so a long time also delays genuine people.

### Check messages

1. In **Maximum messages to check for spam**, enter how many messages a member must have before XenForo stops checking them. The default is 5. `0` turns off message checks, except on contact form messages from guests.

2. In **Spam phrases**, enter one phrase per line. Capital letters make no difference. An asterisk matches any words, so this line also matches "watch free films online":

   ```text
   watch * online
   ```

   A line that starts with `/` is a regular expression, such as `/test/i`.

3. Under the phrases, choose an **Action**: **Manually approve** holds the message, and **Reject** refuses it.

4. To use Akismet, enter your **Akismet API key**. Messages it calls spam are held for approval.

[Threads, posts](../../../concepts/content/threads-and-posts.md) and profile posts can be held. [Direct messages](../../../using/direct-messages/index.md), contact form messages, signatures and the text about a member on their profile can't, so XenForo refuses them even when the action is **Manually approve**.

Administrators, moderators and members with the **Bypass spam check** [permission](../../../concepts/groups-and-permissions/permissions.md) skip the message checks.

## Check that it worked

Add a made-up phrase to **Spam phrases** and save. Then log in as a member who has fewer messages than the maximum, isn't an administrator or moderator and doesn't have **Bypass spam check**. Post the phrase in a [forum](../../../concepts/forums/index.md). The post waits for approval, or is refused with a message that starts "Your content can not be submitted." It's also in the [spam trigger log](./view-the-spam-trigger-log.md). Remove the phrase afterwards.

The same log shows the registrations that the checks hold or refuse.

## Undo the change

Change the settings back and save. The [default values](../../../reference/options/spam-management.md) are listed with the options. Anything already held stays in the approval queue until someone deals with it. A registration that was refused by mistake can be [accepted later](./view-the-rejected-user-log.md).

## Related

- [Set up CAPTCHA](./set-up-captcha.md)
- [Stop spam](./index.md): how the checks work with XenForo's other tools
- [Set user group permissions](../../members/groups-and-permissions/set-user-group-permissions.md): let a trusted group skip the checks
- [Configure registration](../../members/registration-and-login/configure-registration.md): approve every new member by hand
