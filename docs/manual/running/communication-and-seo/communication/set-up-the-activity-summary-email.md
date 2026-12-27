---
title: Set up the activity summary email
description: Turn on the activity summary email, choose what goes in it, and send a test.
type: how-to
covers:
  - acp-task:XF:set-up-the-activity-summary-email
  - acp-navigation:XF:activitySummary
  - route:XF:admin:activity-summary
replaces:
  - /manual/communication/activity-summary
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

The activity summary is an email that XenForo sends to members who haven't visited for a while, with recent [threads and posts](../../../concepts/content/threads-and-posts.md) to bring them back. It's on by default. An administrator can turn it off, change when it's sent and send a test. You need two [admin permissions](../../../concepts/groups-and-permissions/administrators.md): **Manage activity summary** to open the page, and **Manage options** to change the settings.

## Before you start

- Check that your board can send email: [send a test message](../../../installing/email/test-outbound-email.md).
- Know who gets it: members with **Receive activity summary email** selected in their preferences and a valid account that isn't banned. On a new board it's off for new members until they turn it on. [Configure registration](../../members/registration-and-login/configure-registration.md) covers asking for their choice when they register.

## Steps

1. In the admin control panel, go to **Communication > Activity summary**.

2. Look at the list of sections, which are the parts of the email. A new board has **Latest threads** and **Latest posts**. At least one section must be turned on, or nothing is sent. To change them, see [Add an activity summary section](./add-an-activity-summary-section.md).

3. Below the list, select **Enable activity summary email**, or clear it to turn the email off. Turning it off also puts the three numbers of days in step 4 back to their defaults, so note yours first if you might turn it on again.

4. Set the number of days in each field:

   | Field | Default | What it does |
   | --- | --- | --- |
   | **Start sending summary email when user has been inactive for** | 14 | How long a member must have been away before the first email. The email also covers this many days of content. |
   | **Send summary email while user is inactive every** | 14 | The shortest time between two emails to the same member |
   | **Stop sending summary email when user has been inactive for** | 180 | When XenForo gives up on a member. With 0, it never does. |

5. In **Activity summary email batch limit**, set how many members can be emailed each time the summaries go out, which is once a day by default. It starts at 100. Raise it if more members than that are due each day, or some will wait.

6. Select **Save**.

7. At the top of the page, select **Send test email**, then **Send test email** again to confirm. The test goes to your own address, even while the summary email is turned off. If you had turned the summary email off in your own preferences, a test that sends an email turns it on again.

## Check that it worked

XenForo shows "Test activity summary email sent to", followed by your address. Look in your inbox for an email whose subject is your board's title and "See what you have missed".

If it doesn't arrive, there may have been nothing to put in it: XenForo shows the same message, but sends no email, when no section has recent content that you can see. If there is recent content, see [Email isn't sending](../../../troubleshooting/email/email-not-sending.md).

The real emails are sent by the **Send activity summary email** [cron entry](../../../concepts/system/cron-entries.md), a scheduled task. It runs every day at 14:20 UTC by default, and does nothing while an import from other forum software is running.

:::note[XenForo Cloud]
On XenForo Cloud, the time of day can be different. To see it, go to **Tools > Cron entries** and look at **Next run** under **Send activity summary email**. You need the **Manage cron entries** admin permission.
:::

## Undo the change

Clear **Enable activity summary email** and save to stop the emails. Note your numbers of days first, as step 3 explains.

## Related

- [Choose which emails you receive](../../../using/notifications/email-preferences.md): how a member turns the summary on or off
- [Batch update members](../../members/users/batch-update-members.md): turn it on or off for many members
- [Email options](../../../reference/options/email.md): the same settings, with the rest of the email options

