---
title: xf-rebuild commands
description: The xf-rebuild commands of XenForo's command line tool, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-rebuild:attachment-optimization
  - cli:XF:xf-rebuild:attachment-thumbnails
  - cli:XF:xf-rebuild:avatar-optimization
  - cli:XF:xf-rebuild:forums
  - cli:XF:xf-rebuild:icon-usage
  - cli:XF:xf-rebuild:message-counts
  - cli:XF:xf-rebuild:profile-banner-optimization
  - cli:XF:xf-rebuild:reaction-score
  - cli:XF:xf-rebuild:search
  - cli:XF:xf-rebuild:sitemap
  - cli:XF:xf-rebuild:stats
  - cli:XF:xf-rebuild:threads
  - cli:XF:xf-rebuild:users
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The `xf-rebuild` commands rebuild caches, counters and other data XenForo works out from your content. They're for administrators of the server, and suit large boards, where the same jobs take a long time in a browser. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-rebuild:attachment-optimization` {#xf-rebuild-attachment-optimization}

Optimizes attachments to WebP format.

```bash
php cmd.php xf-rebuild:attachment-optimization [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)

## `xf-rebuild:attachment-thumbnails` {#xf-rebuild-attachment-thumbnails}

Rebuilds attachment thumbnails

```bash
php cmd.php xf-rebuild:attachment-thumbnails [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Images can't be processed](../../troubleshooting/features/images-not-processed.md), [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)

## `xf-rebuild:avatar-optimization` {#xf-rebuild-avatar-optimization}

Optimizes avatars to WebP format.

```bash
php cmd.php xf-rebuild:avatar-optimization [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)

## `xf-rebuild:forums` {#xf-rebuild-forums}

Rebuilds forum counters.

```bash
php cmd.php xf-rebuild:forums [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)

## `xf-rebuild:icon-usage` {#xf-rebuild-icon-usage}

Analyzes icon usage and rebuilds sprites.

```bash
php cmd.php xf-rebuild:icon-usage [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

## `xf-rebuild:message-counts` {#xf-rebuild-message-counts}

Rebuilds user message counts.

```bash
php cmd.php xf-rebuild:message-counts [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)

## `xf-rebuild:profile-banner-optimization` {#xf-rebuild-profile-banner-optimization}

Optimizes profile banners to WebP format.

```bash
php cmd.php xf-rebuild:profile-banner-optimization [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)

## `xf-rebuild:reaction-score` {#xf-rebuild-reaction-score}

Rebuilds user reaction score.

```bash
php cmd.php xf-rebuild:reaction-score [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)

## `xf-rebuild:search` {#xf-rebuild-search}

Rebuilds the search index.

```bash
php cmd.php xf-rebuild:search [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |
| `--type=<value>` | Content type to rebuild search index for. Default: all (can be used more than once) |
| `--truncate` | Delete the existing index before rebuilding. Default: false |

**Read more:** [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md), [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md), [Search and the search index](../../concepts/system/search.md)

## `xf-rebuild:sitemap` {#xf-rebuild-sitemap}

Rebuilds XML sitemap.

```bash
php cmd.php xf-rebuild:sitemap [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

## `xf-rebuild:stats` {#xf-rebuild-stats}

Rebuilds daily statistics.

```bash
php cmd.php xf-rebuild:stats [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |
| `--delete` | Delete existing cached data. Default: false |

**Read more:** [Rebuild daily statistics](../../running/system/logs-and-maintenance/rebuild-daily-statistics.md)

## `xf-rebuild:threads` {#xf-rebuild-threads}

Rebuilds thread counters.

```bash
php cmd.php xf-rebuild:threads [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |
| `--position_rebuild` | Rebuild position and post counters. This will slow the process down and is only needed if posts are shown in an incorrect order or to show users when they have posted in a thread. Default: false |

**Read more:** [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)

## `xf-rebuild:users` {#xf-rebuild-users}

Rebuilds user counters and caches.

```bash
php cmd.php xf-rebuild:users [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)
- [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)
- [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)
- [Rebuild daily statistics](../../running/system/logs-and-maintenance/rebuild-daily-statistics.md)
- [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md)
- [Search and the search index](../../concepts/system/search.md)
- [Use the command line tools](../../installing/command-line/use-the-command-line.md)
- [Command line commands](./index.md)
