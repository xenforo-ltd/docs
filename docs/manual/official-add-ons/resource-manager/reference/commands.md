---
title: Resource Manager commands
description: The command line commands the Resource Manager add-on adds, with their arguments and options.
type: reference
covers:
  - cli:XFRM:xf-embed-metadata:xfrm-resource-updates
  - cli:XFRM:xf-rebuild:xfrm-icon-optimization
  - cli:XFRM:xf-rebuild:xfrm-resource-items
  - cli:XFRM:xf-rebuild:xfrm-user-resource-counts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The XenForo Resource Manager add-on adds these commands, for administrators of the server. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-embed-metadata:xfrm-resource-updates` {#xf-embed-metadata-xfrm-resource-updates}

Rebuilds embed metadata for resource updates.

```bash
php cmd.php xf-embed-metadata:xfrm-resource-updates [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 1000. |
| `--types=<value>` | Comma-separated list of metadata types to rebuild. Supported: quotes, attachments, embeds, images, unfurls. Default: all supported types. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, re-running the command discards any prior progress and restarts from the beginning. |

**Read more:** [Rebuild resource data](../running/rebuild-resource-data.md)

## `xf-rebuild:xfrm-icon-optimization` {#xf-rebuild-xfrm-icon-optimization}

Optimizes icons to WebP format.

```bash
php cmd.php xf-rebuild:xfrm-icon-optimization [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild resource data](../running/rebuild-resource-data.md)

## `xf-rebuild:xfrm-resource-items` {#xf-rebuild-xfrm-resource-items}

Rebuilds resource item counters.

```bash
php cmd.php xf-rebuild:xfrm-resource-items [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild resource data](../running/rebuild-resource-data.md)

## `xf-rebuild:xfrm-user-resource-counts` {#xf-rebuild-xfrm-user-resource-counts}

Rebuilds resource related user counters.

```bash
php cmd.php xf-rebuild:xfrm-user-resource-counts [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild resource data](../running/rebuild-resource-data.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Rebuild resource data](../running/rebuild-resource-data.md)
- [Use the command line tools](../../../installing/command-line/use-the-command-line.md)
- [Resource Manager reference](./index.md)
