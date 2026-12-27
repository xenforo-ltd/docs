---
title: Spam management options
description: The options under Setup > Options > Spam management, with what each one controls.
type: reference
covers:
  - option:XF:akismetKey
  - option:XF:approveSharedBannedRejectedIp
  - option:XF:includeCaptchaPrivacyPolicy
  - option:XF:maxContentSpamMessages
  - option:XF:registrationCheckDnsBl
  - option:XF:registrationTimer
  - option:XF:sharedIpsCheckLimit
  - option:XF:spamDefaultOptions
  - option:XF:spamMessageAction
  - option:XF:spamPhrases
  - option:XF:spamThreadAction
  - option:XF:spamUserCriteria
  - option:XF:stopForumSpam
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 22
---

These [options](../../concepts/board/options.md) are in the **Spam management** group. Administrators change them in the admin control panel at **Setup > Options > Spam management**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Stop Forum Spam {#stopForumSpam}

- **Option ID:** `stopForumSpam`
- **Type:** Several settings
- **Default:** see below
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md), [Stop spam](../../running/spam-and-safety/spam/index.md), [Approvals](../../moderating/approvals/index.md)

The default is:

- Check new registrations against the StopForumSpam database: On
- Moderate registrations when this many warning flags are detected: 1
- Reject registrations when this many warning flags are detected: 3
- Only count flags recorded within the last: 7 days
- Only count flags recorded at least this many times: 5
- Hash emails before submission: Off
- Submit spammer information to StopForumSpam using API key: Off

## DNS Blacklist & Project Honey Pot {#registrationCheckDnsBl}

Check IP addresses in DNS block lists when a new user registers to help prevent spam. If the StopForumSpam integration is not enabled, the Tornevall DNSBL will be checked.

- **Option ID:** `registrationCheckDnsBl`
- **Type:** Several settings
- **Default:** Check DNSBL on registration: On; Project Honey Pot key: Empty; Action: Require the registration to be manually approved by an admin
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md)

## Manually approve registration if user shares IP used by a banned or rejected user in last: {#approveSharedBannedRejectedIp}

This option allows the IP address of a new registration to be checked against IPs recently used by banned or rejected users. If one or more matches is found, the registration will need to be manually approved by an administrator.

- **Option ID:** `approveSharedBannedRejectedIp`
- **Type:** On or off, with a whole number, 1 or more, in days
- **Default:** On; 7 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md), [Approvals](../../moderating/approvals/index.md)

## Registration timer {#registrationTimer}

Use this option to set a minimum number of seconds that a registration must take before being submitted. This can help prevent spam registrations. Use 0 to disable this option.

- **Option ID:** `registrationTimer`
- **Type:** A whole number, 0 or more, in seconds
- **Default:** 10 seconds
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Register an account](../../using/account/register.md), [Configure registration](../../running/members/registration-and-login/configure-registration.md), [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md)

## Maximum messages to check for spam {#maxContentSpamMessages}

Users will only have their messages checked as spam until they have successfully posted this many messages. Use 0 to disable all spam checks.

- **Option ID:** `maxContentSpamMessages`
- **Type:** A whole number, 0 or more
- **Default:** 5
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md), [Stop spam](../../running/spam-and-safety/spam/index.md)

## Spam phrases {#spamPhrases}

When any of these phrases are entered in a message, the action below will be taken. Enter one phrase per line. You may use a \* as a wild card to match any words. If you start the line with /, the line will be treated as a regular expression (example: /test/i).

- **Option ID:** `spamPhrases`
- **Type:** Several settings
- **Default:** Action: Manually approve
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md), [Stop spam](../../running/spam-and-safety/spam/index.md), [Approvals](../../moderating/approvals/index.md)

## Akismet API key {#akismetKey}

[Akismet](https://akismet.com/signup/) is a service that scans comments and determines if they are spam. If you enter an Akismet API key here, user messages will be checked for spam. You can sign up for an API key via their site. If Akismet determines a message is spam, it will have to be manually approved before being displayed.

- **Option ID:** `akismetKey`
- **Type:** Text
- **Default:** Empty
- **Read more:** [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md), [Stop spam](../../running/spam-and-safety/spam/index.md)

## Spam cleaner user criteria {#spamUserCriteria}

The spam cleaner will only be available to act against users who meet these criteria. If any of these criteria are set to 0 (zero) they will be ignored.

- **Option ID:** `spamUserCriteria`
- **Type:** Several settings
- **Default:** Maximum message count: 30; Maximum days since registration: 30; Maximum reaction score received: 5
- **Read more:** [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md), [Stop spam](../../running/spam-and-safety/spam/index.md)

## Spam cleaner default options {#spamDefaultOptions}

These are the default options that will be checked when running the spam cleaner. The individual who actually runs the spam cleaner will have the opportunity to alter these options.

- **Option ID:** `spamDefaultOptions`
- **Type:** Any of: Move / delete spammer's threads; Delete spammer's messages; Delete direct messages by spammer; Ban spammer; Check spammer's IPs
- **Default:** Move / delete spammer's threads; Delete spammer's messages; Delete direct messages by spammer; Ban spammer; Check spammer's IPs
- **Read more:** [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md), [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md)

## Spam cleaner thread action {#spamThreadAction}

This controls what happens to threads started by spammers when the spam cleaner is applied against them.

- **Option ID:** `spamThreadAction`
- **Type:** One of: Permanently delete; Remove from public view; Move to forum
- **Default:** Remove from public view
- **Read more:** [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md), [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md)

## Spam cleaner message action {#spamMessageAction}

This controls what happens to messages made by spammers when the spam cleaner is applied against them. Note that if content does not support removal from view, it will be permanently deleted regardless of this setting.

- **Option ID:** `spamMessageAction`
- **Type:** One of: Permanently delete; Remove from public view
- **Default:** Remove from public view
- **Read more:** [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md), [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md)

## Shared IPs check limit {#sharedIpsCheckLimit}

When checking for other users having used the same IP addresses, this control limits the search to the last X days.

- **Option ID:** `sharedIpsCheckLimit`
- **Type:** A whole number, 1 or more, in days
- **Default:** 28 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User options**

## Include CAPTCHA privacy policy {#includeCaptchaPrivacyPolicy}

Some CAPTCHA providers may provide their own privacy policy that will be appended to the end of your site's privacy policy. You may wish to disable this if your privacy policy already covers the use of CAPTCHA.

- **Option ID:** `includeCaptchaPrivacyPolicy`
- **Type:** On or off
- **Default:** On
- **Read more:** [Set up CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [IP information URL](./external-service-provider.md#ipInfoUrl)
- [Enable CAPTCHA for guests](./basic.md#captcha)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md)
- [Stop spam](../../running/spam-and-safety/spam/index.md)
- [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md)
- [Approvals](../../moderating/approvals/index.md)
- [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
