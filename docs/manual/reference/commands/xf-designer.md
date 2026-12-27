---
title: xf-designer commands
description: The xf-designer commands of XenForo's command line tool, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-designer:archive-export
  - cli:XF:xf-designer:archive-import
  - cli:XF:xf-designer:disable
  - cli:XF:xf-designer:enable
  - cli:XF:xf-designer:export
  - cli:XF:xf-designer:export-style-properties
  - cli:XF:xf-designer:export-templates
  - cli:XF:xf-designer:import
  - cli:XF:xf-designer:import-style-properties
  - cli:XF:xf-designer:import-templates
  - cli:XF:xf-designer:metadata-migrate
  - cli:XF:xf-designer:rebuild-metadata
  - cli:XF:xf-designer:revert-template
  - cli:XF:xf-designer:sync-templates
  - cli:XF:xf-designer:touch-template
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The `xf-designer` commands turn on designer mode for a style, and copy its templates and style properties between the database and files. They're for people who build styles in their own editor. [Edit a style as files](../../running/appearance/styles/edit-a-style-as-files.md) has the steps. They work only when `$config['designer']['enabled']` is `true` in `src/config.php`: see [Development settings in config.php](../../../devs/guides/development-tools/config-settings.md). Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-designer:archive-export` {#xf-designer-archive-export}

Exports specified designer mode style to an archive for easier distribution. Exported to designer mode path in the `_archive` directory.

```bash
php cmd.php xf-designer:archive-export [options] <designer-mode>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `-a`, `--addon-id=<value>` | If specified, only templates and properties of the specified style will be exported. |
| `-i`, `--independent=<value>` | If selected, any customizations in parent styles will be included as if they were made in this style. |
| `-s`, `--skip-export` | If specified, exporting style from the database will be skipped. |

## `xf-designer:archive-import` {#xf-designer-archive-import}

Overwrites specified designer mode style from a specified style archive path.

```bash
php cmd.php xf-designer:archive-import [options] <designer-mode> <archive>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `<archive>` | Path to valid style archive (Zip). |
| `-f`, `--force` | Skip import checks. |

## `xf-designer:disable` {#xf-designer-disable}

Disables designer mode on the specified style

```bash
php cmd.php xf-designer:disable [options] <designer-mode>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `--clear` | If set, existing designer mode directory will be deleted. |

## `xf-designer:enable` {#xf-designer-enable}

Enables designer mode on the specified style

```bash
php cmd.php xf-designer:enable <style-id> <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<style-id>` | Style ID |
| `<designer-mode>` | Designer mode ID |

**Read more:** [Development settings in config.php](../../../devs/guides/development-tools/config-settings.md)

## `xf-designer:export` {#xf-designer-export}

Exports modified templates from the database to the file system for the specified designer mode.

```bash
php cmd.php xf-designer:export <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:export-style-properties` {#xf-designer-export-style-properties}

Exports style properties for the specified designer mode ID.

```bash
php cmd.php xf-designer:export-style-properties <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:export-templates` {#xf-designer-export-templates}

Exports templates for the specified designer mode ID.

```bash
php cmd.php xf-designer:export-templates <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:import` {#xf-designer-import}

Imports designer files from the file system for the specified designer mode.

```bash
php cmd.php xf-designer:import <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:import-style-properties` {#xf-designer-import-style-properties}

Imports style properties from specified designer mode files

```bash
php cmd.php xf-designer:import-style-properties <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:import-templates` {#xf-designer-import-templates}

Imports templates from specified designer mode files

```bash
php cmd.php xf-designer:import-templates <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:metadata-migrate` {#xf-designer-metadata-migrate}

Converts designer mode metadata between the legacy `_metadata.json` and NDJSON `_metadata.jsonl` formats

```bash
php cmd.php xf-designer:metadata-migrate [options] <designer-mode>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `--to-legacy` | Convert back to the legacy `_metadata.json` format, for styles still developed on older XenForo versions |

## `xf-designer:rebuild-metadata` {#xf-designer-rebuild-metadata}

Rebuilds metadata hashes based on file system content

```bash
php cmd.php xf-designer:rebuild-metadata <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:revert-template` {#xf-designer-revert-template}

Reverts the specified template.

```bash
php cmd.php xf-designer:revert-template [options] <designer-mode> <template>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `<template>` | Template to mark as modified. Must include the type prefix, e.g. `public:template_name` |
| `-f`, `--force` | If specified, no confirmation is required. |

## `xf-designer:sync-templates` {#xf-designer-sync-templates}

Syncs the contents of the template files to the DB for the specified designer mode, applying version number updates

```bash
php cmd.php xf-designer:sync-templates <designer-mode>
```

| Argument | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |

## `xf-designer:touch-template` {#xf-designer-touch-template}

Marks the specified template as modified in the specified style and exports it.

```bash
php cmd.php xf-designer:touch-template [options] <designer-mode> <template>
```

| Argument or option | Description |
| --- | --- |
| `<designer-mode>` | Designer mode ID |
| `<template>` | Template to mark as modified. Must include the type prefix, e.g. `public:template_name` |
| `-c`, `--custom` | If specified, allows the creation of a custom template. |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Edit a style as files](../../running/appearance/styles/edit-a-style-as-files.md)
- [Development settings in config.php](../../../devs/guides/development-tools/config-settings.md)
- [Use the command line tools](../../installing/command-line/use-the-command-line.md)
- [Command line commands](./index.md)
