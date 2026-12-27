---
title: Media Gallery commands
description: The command line commands the Media Gallery add-on adds, with their arguments and options.
type: reference
covers:
  - cli:XFMG:xf-rebuild:xfmg-album-thumbs
  - cli:XFMG:xf-rebuild:xfmg-albums
  - cli:XFMG:xf-rebuild:xfmg-media-items
  - cli:XFMG:xf-rebuild:xfmg-media-thumbs
  - cli:XFMG:xf-rebuild:xfmg-user-counts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The XenForo Media Gallery add-on adds these commands, for administrators of the server. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-rebuild:xfmg-album-thumbs` {#xf-rebuild-xfmg-album-thumbs}

Rebuilds album thumbnails.

```bash
php cmd.php xf-rebuild:xfmg-album-thumbs [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild gallery data](../running/rebuild-gallery-data.md)

## `xf-rebuild:xfmg-albums` {#xf-rebuild-xfmg-albums}

Rebuilds album counters.

```bash
php cmd.php xf-rebuild:xfmg-albums [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild gallery data](../running/rebuild-gallery-data.md)

## `xf-rebuild:xfmg-media-items` {#xf-rebuild-xfmg-media-items}

Rebuilds media item counters.

```bash
php cmd.php xf-rebuild:xfmg-media-items [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild gallery data](../running/rebuild-gallery-data.md)

## `xf-rebuild:xfmg-media-thumbs` {#xf-rebuild-xfmg-media-thumbs}

Rebuilds media item thumbnails.

```bash
php cmd.php xf-rebuild:xfmg-media-thumbs [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Thumbnails and posters](../concepts/thumbnails-and-posters.md), [Rebuild gallery data](../running/rebuild-gallery-data.md)

## `xf-rebuild:xfmg-user-counts` {#xf-rebuild-xfmg-user-counts}

Rebuilds media related user counters.

```bash
php cmd.php xf-rebuild:xfmg-user-counts [options]
```

| Option | Description |
| --- | --- |
| `--log-queries=<value>` | Enable query logger for this job. true / false Default: false |
| `-b`, `--batch=<value>` | Batch size for this job. Default: 500. |
| `--resume` | Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning. |

**Read more:** [Rebuild gallery data](../running/rebuild-gallery-data.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Rebuild gallery data](../running/rebuild-gallery-data.md)
- [Thumbnails and posters](../concepts/thumbnails-and-posters.md)
- [Use the command line tools](../../../installing/command-line/use-the-command-line.md)
- [Media Gallery reference](./index.md)
