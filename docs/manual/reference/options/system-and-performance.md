---
title: System and performance options
description: The options under Setup > Options > System and performance, with what each one controls.
type: reference
covers:
  - option:XF:allowGuestRte
  - option:XF:enableNotices
  - option:XF:enableSearch
  - option:XF:jobRunTrigger
  - option:XF:lostPasswordTimeLimit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 24
---

These [options](../../concepts/board/options.md) are in the **System and performance** group. Administrators change them in the admin control panel at **Setup > Options > System and performance**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Job run trigger {#jobRunTrigger}

Long-running and scheduled tasks are deferred to the job system. By default, activity on the forum triggers these jobs to run. This can be changed to trigger independently of forum activity but additional setup is required.

**Note:** If you select "Server based trigger" you are required to configure your server (such as with `crontab` or `cron.d`) manually to execute the following command once per minute: `php /path/to/xf/cmd.php xf:run-jobs`

- **Option ID:** `jobRunTrigger`
- **Type:** One of: Activity based trigger; Server based trigger
- **Default:** Activity based trigger
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Performance settings in config.php](../../installing/config/performance.md), [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md), [Background jobs and the job queue](../../concepts/system/background-jobs.md)

## Enable search engine {#enableSearch}

With this option disabled, the search engine will not function.

- **Option ID:** `enableSearch`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > Search options**
- **Read more:** [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md), [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md), [Search the board](../../using/finding-content/search-the-board.md)

## Enable notices system {#enableNotices}

If you don't use the notices system, you can completely disable it and save a query on session creation.

- **Option ID:** `enableNotices`
- **Type:** On or off
- **Default:** On
- **Read more:** [Read and dismiss notices](../../using/getting-around/dismiss-notices.md), [Create a notice](../../running/communication-and-seo/communication/create-a-notice.md)

## Allow guests to use the rich text editor {#allowGuestRte}

If a text editor is shown to guests, this controls whether they will be given the option to use the formatting controls provided by the rich text editor. Disabling this can increase performance for guests if you allow guest posting or use the "write before registering" feature.

- **Option ID:** `allowGuestRte`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > User options**
- **Read more:** [Format text in the editor](../../using/editor/format-text.md)

## Minimum time between lost password requests {#lostPasswordTimeLimit}

To prevent flooding, you may require a delay between lost password requests. Enter a length of time in seconds that users must wait.

- **Option ID:** `lostPasswordTimeLimit`
- **Type:** A whole number, 0 or more, in seconds
- **Default:** 180 seconds
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User options**
- **Read more:** [Reset a lost password](../../using/account/reset-your-password.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Only check for stable upgrades](./basic.md#upgradeCheckStableOnly)
- [Enable news feed](./news-feed.md#enableNewsFeed)
- [Minimum time between messages](./message.md#floodCheckLength)
- [Minimum time between discussions](./message.md#floodCheckLengthDiscussion)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md)
- [Performance settings in config.php](../../installing/config/performance.md)
- [Create a notice](../../running/communication-and-seo/communication/create-a-notice.md)
- [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md)
- [Read and dismiss notices](../../using/getting-around/dismiss-notices.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
