---
title: xf-addon commands
description: The xf-addon commands for add-on development, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-addon:build-release
  - cli:XF:xf-addon:bump-version
  - cli:XF:xf-addon:create
  - cli:XF:xf-addon:export
  - cli:XF:xf-addon:install-step
  - cli:XF:xf-addon:sync-json
  - cli:XF:xf-addon:uninstall-step
  - cli:XF:xf-addon:upgrade-step
  - cli:XF:xf-addon:validate-json
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The `xf-addon` commands create an add-on, export its data, check it and build a release. They're for add-on developers. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../manual/installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-addon:build-release` {#xf-addon-build-release}

Performs an export of the current XML data and saves a ZIP file to `_releases`

```bash
php cmd.php xf-addon:build-release [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-on ID |
| `--skip-hashes` | Skips generating hashes and including them in the built release. |

**Read more:** [Build an add-on release](../../guides/add-ons/build-a-release.md)

## `xf-addon:bump-version` {#xf-addon-bump-version}

Bumps the version of the specified add-on

```bash
php cmd.php xf-addon:bump-version [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-On ID |
| `--version-id=<value>` | If provided, this will be used as the new version ID |
| `--version-string=<value>` | If provided, this will be used as the new version string |
| `--from-json` | Bump the add-on version in the database from the specified `addon.json` |
| `-f`, `--force` | Skip validation of version ID (ignores downgrades) |

**Read more:** [Build an add-on release](../../guides/add-ons/build-a-release.md), [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `xf-addon:create` {#xf-addon-create}

Creates an XF add-on and writes out the basic `addon.json` file.

```bash
php cmd.php xf-addon:create
```

**Read more:** [Create an add-on](../../guides/add-ons/create-an-add-on.md)

## `xf-addon:export` {#xf-addon-export}

Exports the XML files for an add-on

```bash
php cmd.php xf-addon:export <id>
```

| Argument | Description |
| --- | --- |
| `<id>` | Add-On ID |

**Read more:** [Build an add-on release](../../guides/add-ons/build-a-release.md)

## `xf-addon:install-step` {#xf-addon-install-step}

Runs a specific step from the specified add-on Setup class.

```bash
php cmd.php xf-addon:install-step <id> <step>
```

| Argument | Description |
| --- | --- |
| `<id>` | Add-on ID |
| `<step>` | The step number to run. |

**Read more:** [Write a Setup class](../../guides/add-ons/write-a-setup-class.md)

## `xf-addon:sync-json` {#xf-addon-sync-json}

Syncs the contents of the add-on JSON file to the database, updating the title, version and JSON hash as necessary

```bash
php cmd.php xf-addon:sync-json [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-on ID |
| `-f`, `--force` | Skip validation of version ID (ignores downgrades) |

**Read more:** [addon.json properties](../../guides/add-ons/addon-json.md)

## `xf-addon:uninstall-step` {#xf-addon-uninstall-step}

Runs a specific step from the specified add-on Setup class.

```bash
php cmd.php xf-addon:uninstall-step <id> <step>
```

| Argument | Description |
| --- | --- |
| `<id>` | Add-on ID |
| `<step>` | The step number to run. |

**Read more:** [Write a Setup class](../../guides/add-ons/write-a-setup-class.md)

## `xf-addon:upgrade-step` {#xf-addon-upgrade-step}

Runs a specific step from the specified add-on Setup class.

```bash
php cmd.php xf-addon:upgrade-step <id> <version> <step>
```

| Argument | Description |
| --- | --- |
| `<id>` | Add-on ID |
| `<version>` | The version number to run. |
| `<step>` | The step number to run. |

**Read more:** [Write a Setup class](../../guides/add-ons/write-a-setup-class.md)

## `xf-addon:validate-json` {#xf-addon-validate-json}

Validates the contents of the add-on JSON file to ensure all of the required values exist and are of the correct type.

```bash
php cmd.php xf-addon:validate-json <id>
```

| Argument | Description |
| --- | --- |
| `<id>` | Add-on ID |

**Read more:** [addon.json properties](../../guides/add-ons/addon-json.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Write a Setup class](../../guides/add-ons/write-a-setup-class.md)
- [Build an add-on release](../../guides/add-ons/build-a-release.md)
- [addon.json properties](../../guides/add-ons/addon-json.md)
- [Create an add-on](../../guides/add-ons/create-an-add-on.md)
- [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)
- [Use the command line tools](../../../manual/installing/command-line/use-the-command-line.md)
- [Development commands](./index.md)
