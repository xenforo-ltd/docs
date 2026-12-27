---
title: xf-embed-metadata commands
description: The xf-embed-metadata commands of XenForo's command line tool, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-embed-metadata:conversation-messages
  - cli:XF:xf-embed-metadata:posts
  - cli:XF:xf-embed-metadata:profile-post-comments
  - cli:XF:xf-embed-metadata:profile-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The `xf-embed-metadata` commands rebuild the data XenForo stores with each message about what's embedded in it. They're for administrators of the server. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-embed-metadata:conversation-messages` {#xf-embed-metadata-conversation-messages}

Rebuilds embed metadata for direct message conversations.

```bash
php cmd.php xf-embed-metadata:conversation-messages [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 1000. |
| `--types=<value>` | Comma-separated list of metadata types to rebuild. Supported: quotes, attachments, embeds, images, unfurls. Default: all supported types. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, re-running the command discards any prior progress and restarts from the beginning. |

## `xf-embed-metadata:posts` {#xf-embed-metadata-posts}

Rebuilds embed metadata for posts.

```bash
php cmd.php xf-embed-metadata:posts [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 1000. |
| `--types=<value>` | Comma-separated list of metadata types to rebuild. Supported: quotes, attachments, embeds, images, unfurls. Default: all supported types. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, re-running the command discards any prior progress and restarts from the beginning. |

## `xf-embed-metadata:profile-post-comments` {#xf-embed-metadata-profile-post-comments}

Rebuilds embed metadata for profile post comments.

```bash
php cmd.php xf-embed-metadata:profile-post-comments [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 1000. |
| `--types=<value>` | Comma-separated list of metadata types to rebuild. Supported: quotes, attachments, embeds, images, unfurls. Default: all supported types. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, re-running the command discards any prior progress and restarts from the beginning. |

## `xf-embed-metadata:profile-posts` {#xf-embed-metadata-profile-posts}

Rebuilds embed metadata for profile posts.

```bash
php cmd.php xf-embed-metadata:profile-posts [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 1000. |
| `--types=<value>` | Comma-separated list of metadata types to rebuild. Supported: quotes, attachments, embeds, images, unfurls. Default: all supported types. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, re-running the command discards any prior progress and restarts from the beginning. |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Use the command line tools](../../installing/command-line/use-the-command-line.md)
- [Command line commands](./index.md)
