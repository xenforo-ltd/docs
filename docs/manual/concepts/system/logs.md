---
title: Logs
description: Which logs XenForo keeps, what each records, and how long they're kept.
type: explanation
covers:
  - concept:XF:logs
replaces:
  - /manual/maintenance/logs
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo keeps logs: dated records of errors, of what staff have done, and of what the board has done automatically. Administrators use them to find out why something went wrong, or who changed something. They're in the admin control panel under **Logs**, and an administrator needs the **View logs** [admin permission](../groups-and-permissions/administrators.md) to read them.

These logs are kept in the board's database. They're separate from any that your web server keeps.

## Errors

| Log | What it records | Kept by default |
| --- | --- | --- |
| [**Server error log**](../../running/system/logs-and-maintenance/review-server-error-log.md) | Faults in XenForo or an [add-on](../board/add-ons.md), and emails that couldn't be sent | 30 days |
| [**Email bounce log**](../../running/system/logs-and-maintenance/view-the-email-bounce-log.md) | Returned emails, if you've set up [bounce handling](./email-bounces.md) | 30 days (fixed) |

The server error log is the first place to look when a page shows an error. Each entry gives the error message and the technical detail that a developer needs to trace it.

## Users

| Log | What it records | Kept by default |
| --- | --- | --- |
| [**Admin log**](../../running/system/logs-and-maintenance/view-the-admin-log.md) | Each form an administrator submits in the admin control panel, with their IP address and most of what they entered, which can include passwords and keys | 60 days |
| [**Moderator log**](../../running/system/logs-and-maintenance/view-the-moderator-log.md) | Actions by moderators on content and members, such as moving a [thread](../content/threads-and-posts.md) or editing someone else's post | Forever |
| [**User change log**](../../running/system/logs-and-maintenance/view-the-user-change-log.md) | Changes to members' accounts and settings, with the old and new values | 60 days |
| [**Username change log**](../../running/system/logs-and-maintenance/view-the-username-change-log.md) | Changes of username, including requests waiting for approval | Until the member is deleted |
| [**Cookie consent log**](../../running/spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md) | Which kinds of cookies visitors agreed to, if you ask for consent | 90 days |

The moderator log only covers people who are set up as [moderators](../../moderating/basics/index.md). An administrator who isn't also a moderator can moderate content without appearing in it.

Some entries in the user change log aren't deleted after that time: username changes, acceptance of the terms and privacy policy, and whether the member agreed to receive emails from administrators.

## Spam

| Log | What it records | Kept by default |
| --- | --- | --- |
| [**Spam trigger log**](../../running/spam-and-safety/spam/view-the-spam-trigger-log.md) | Content and registrations that the spam checks rejected or held for approval, and why | 30 days (fixed) |
| [**Spam cleaner log**](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md) | Each use of the spam cleaner (the tool that removes a spammer's content and can ban them), with a control to reverse it | Forever |
| [**Rejected user log**](../../running/spam-and-safety/spam/view-the-rejected-user-log.md) | Registrations rejected by a moderator or by the spam checks | Until the member is deleted |

## Content and miscellaneous

| Log | What it records | Kept by default |
| --- | --- | --- |
| [**Image proxy log** and **Link proxy log**](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md) | Outside images and links in posts, with how often they're viewed or followed, if you use the [image and link proxy](./image-and-link-proxy.md) | 90 days after the last request |
| [**oEmbed log**](../../running/system/logs-and-maintenance/view-the-oembed-log.md) | Requests for [embedded media](../content/media-embeds.md) from some sites | 90 days after the last request |
| [**Payment provider log**](../../running/members/user-upgrades/look-up-a-payment.md) | Messages from payment services, including payments, cancellations and errors | Forever |
| [**Sitemap log**](../../running/communication-and-seo/search-engines/view-the-sitemap-log.md) | Each time XenForo built the sitemap that search engines read | 60 days (fixed) |

The menu also has **Statistics**, which shows [graphs of activity on the board](../../running/system/logs-and-maintenance/view-board-statistics.md) rather than a log.

## How long logs are kept

XenForo deletes old entries automatically as its [cron entries](./cron-entries.md) run. You can change most of the periods under **Setup > Options > Logging options**, where `0` keeps entries forever. Most of these are advanced options, so you may need to [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

Two groups work differently:

- **Marked "fixed", or with no option:** the periods for the email bounce, spam trigger and sitemap logs can't be changed. The username change, spam cleaner, rejected user and payment provider logs aren't cleared by age, and have no option either.
- **The admin log:** its period is set by `adminLogLength` in [`config.php`](../../installing/config/admin-api-and-payments.md), so it can't be changed from the admin control panel. On XenForo Cloud, you can't edit `config.php`, so you can't change it.

The same option group sets how long XenForo keeps some records that aren't in the **Logs** menu, such as the edit history of posts and the IP addresses members have used.

Longer periods give you more history but make the database larger. Several logs also hold personal information, such as IP addresses, so consider your privacy obligations before you extend them.

## Related

- [Search the logs](../../running/system/logs-and-maintenance/search-the-logs.md): search several logs at once
- [Logging options](../../reference/options/logging.md)
- ["Server errors have been logged" appears](../../troubleshooting/errors/server-errors-logged.md)
