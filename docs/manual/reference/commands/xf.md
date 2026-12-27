---
title: xf commands
description: The xf commands of XenForo's command line tool, with their arguments and options.
type: reference
covers:
  - cli:XF:xf:addon-disable
  - cli:XF:xf:addon-enable
  - cli:XF:xf:addon-install
  - cli:XF:xf:addon-list
  - cli:XF:xf:addon-rebuild
  - cli:XF:xf:addon-uninstall
  - cli:XF:xf:addon-upgrade
  - cli:XF:xf:convert-search-innodb
  - cli:XF:xf:convert-utf8mb4
  - cli:XF:xf:file-check
  - cli:XF:xf:file-clean-up
  - cli:XF:xf:import
  - cli:XF:xf:import-finalize
  - cli:XF:xf:install
  - cli:XF:xf:rebuild-master-data
  - cli:XF:xf:repair-db
  - cli:XF:xf:run-jobs
  - cli:XF:xf:style-archive-export
  - cli:XF:xf:style-archive-import
  - cli:XF:xf:upgrade
replaces: []
verified: ""
sidebar_position: 2
---

The `xf` commands install, upgrade and maintain XenForo and its add-ons. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf:addon-disable` {#xf-addon-disable}

Disables the specified add-on. If no add-on ID is provided, all enabled add-ons will be disabled.

```bash
php cmd.php xf:addon-disable [<id>]
```

| Argument | Description |
| --- | --- |
| `[<id>]` | Add-On ID |

**Read more:** [An add-on has broken the board](../../troubleshooting/add-ons/add-on-broke-the-board.md), [Enable or disable an add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md)

## `xf:addon-enable` {#xf-addon-enable}

Enable the specified add-on. If no add-on ID is provided, all disabled add-ons will be enabled.

```bash
php cmd.php xf:addon-enable [<id>]
```

| Argument | Description |
| --- | --- |
| `[<id>]` | Add-On ID |

**Read more:** [Enable or disable an add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md), [The add-on lifecycle and versioning](../../../devs/concepts/add-ons/add-on-lifecycle.md)

## `xf:addon-install` {#xf-addon-install}

Installs the specified add-on

```bash
php cmd.php xf:addon-install [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-On ID or path to add-on zip file |
| `-f`, `--force` | Skip verifying that the add-on is installable |

**Read more:** [Install an add-on](../../running/system/add-ons/install-an-add-on.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md), [The add-on lifecycle and versioning](../../../devs/concepts/add-ons/add-on-lifecycle.md)

## `xf:addon-list` {#xf-addon-list}

Lists installed add-ons

```bash
php cmd.php xf:addon-list [options]
```

| Option | Description |
| --- | --- |
| `--active` | Only show active add-ons |
| `--inactive` | Only show inactive add-ons |
| `--json` | Output as JSON |

**Read more:** [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md)

## `xf:addon-rebuild` {#xf-addon-rebuild}

Rebuilds the specified add-on data.

```bash
php cmd.php xf:addon-rebuild [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-On ID |
| `-f`, `--force` | Skip verifying that the add-on is rebuildable |

**Read more:** [Rebuild an add-on](../../running/system/add-ons/rebuild-an-add-on.md), [An add-on is stuck part-way](../../troubleshooting/add-ons/add-on-stuck.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md)

## `xf:addon-uninstall` {#xf-addon-uninstall}

Uninstalls the specified add-on

```bash
php cmd.php xf:addon-uninstall [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-On ID |
| `-f`, `--force` | Skip verifying that the add-on is uninstallable |

**Read more:** [Uninstall an add-on](../../running/system/add-ons/uninstall-an-add-on.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md), [The add-on lifecycle and versioning](../../../devs/concepts/add-ons/add-on-lifecycle.md)

## `xf:addon-upgrade` {#xf-addon-upgrade}

Upgrades the specified add-on

```bash
php cmd.php xf:addon-upgrade [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Add-On ID or path to add-on zip file |
| `-f`, `--force` | Skip verifying that the add-on is upgradeable |
| `-s`, `--skip-unavailable` | Skip add-on if not installed, cannot be upgraded, or is disabled. |

**Read more:** [Upgrade an add-on](../../running/system/add-ons/upgrade-an-add-on.md), [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md), [The add-on lifecycle and versioning](../../../devs/concepts/add-ons/add-on-lifecycle.md)

## `xf:convert-search-innodb` {#xf-convert-search-innodb}

```bash
php cmd.php xf:convert-search-innodb
```

**Read more:** [Convert the search tables to InnoDB](../../installing/maintenance/convert-search-to-innodb.md), [Database settings in config.php](../../installing/config/database.md)

## `xf:convert-utf8mb4` {#xf-convert-utf8mb4}

Converts XenForo tables to utf8mb4

```bash
php cmd.php xf:convert-utf8mb4
```

**Read more:** [Convert the database to utf8mb4](../../installing/maintenance/convert-to-utf8mb4.md), [Emoji can't be saved](../../troubleshooting/errors/emoji-not-saving.md), [Database settings in config.php](../../installing/config/database.md)

## `xf:file-check` {#xf-file-check}

Performs a file health check

```bash
php cmd.php xf:file-check [options]
```

| Option | Description |
| --- | --- |
| `-a`, `--addon=<value>` | Add-on to limit to checking (default: all) |
| `-l`, `--log-results` | Log file health check results. This produces no command output and cannot be used with `--addon` option. |

**Read more:** [Use the command line tools](../../installing/command-line/use-the-command-line.md), [Run a file health check](../../installing/maintenance/check-file-health.md)

## `xf:file-clean-up` {#xf-file-clean-up}

Cleans up legacy files which are no longer used.

```bash
php cmd.php xf:file-clean-up [options] <addon>
```

| Argument or option | Description |
| --- | --- |
| `<addon>` | Add-on ID to clean up for |
| `--dry-run` | List files to be deleted without taking any action. |

**Read more:** [Clean up unused files](../../installing/upgrade/clean-up-unused-files.md)

## `xf:import` {#xf-import}

Executes an import configured via the control panel

```bash
php cmd.php xf:import [options]
```

| Option | Description |
| --- | --- |
| `--processes=<value>` | If provided and set to a value more than 1, the importer will execute in parallel with this many processes. |
| `--finalize` | If set, the import will be automatically finalized when the data import step completes. |

**Read more:** [An import stops or fails](../../official-add-ons/importers/import-fails.md), [Run an import from the command line](../../official-add-ons/importers/run-an-import-from-the-command-line.md), [The import system](../../../devs/concepts/systems/import-system.md)

## `xf:import-finalize` {#xf-import-finalize}

Finalize an import configured via the control panel

```bash
php cmd.php xf:import-finalize
```

**Read more:** [Finalize an import](../../official-add-ons/importers/finalize-an-import.md), [Run an import from the command line](../../official-add-ons/importers/run-an-import-from-the-command-line.md), [The import system](../../../devs/concepts/systems/import-system.md)

## `xf:install` {#xf-install}

Installs XenForo

```bash
php cmd.php xf:install [options]
```

| Option | Description |
| --- | --- |
| `--user=<value>` | Name of the administrator user (default: Admin) |
| `--password=<value>` | Password of the administrator user |
| `--email[=<value>]` | Primary board email and email for administrator user (default: (empty)) |
| `--title=<value>` | Board title (default: XenForo) |
| `--url=<value>` | Board URL (default: `http://localhost`) |
| `--skip-statistics` | If set, the question to opt into anonymous server statistics collection will be skipped. |
| `--clear` | If set, existing application tables will be cleared before installing. If not set and tables are found, an error will be triggered. |

**Read more:** [Install XenForo from the command line](../../installing/install/install-from-command-line.md), [The installer says database tables already exist](../../troubleshooting/installing-and-upgrading/tables-already-exist.md), [Set up a development environment](../../../devs/get-started/set-up-a-development-environment.md)

## `xf:rebuild-master-data` {#xf-rebuild-master-data}

Rebuilds the core XF master data.

```bash
php cmd.php xf:rebuild-master-data
```

**Read more:** [Rebuild master data](../../running/system/logs-and-maintenance/rebuild-master-data.md)

## `xf:repair-db` {#xf-repair-db}

Fixes missing database tables

```bash
php cmd.php xf:repair-db [options]
```

| Option | Description |
| --- | --- |
| `--fix` | If set, any missing tables will be created. Without this, missing tables will just be listed. |

**Read more:** [Restore your board from a backup](../../installing/back-up-and-move/restore.md), [Repair missing database tables](../../installing/command-line/repair-database.md)

## `xf:run-jobs` {#xf-run-jobs}

Runs any outstanding jobs.

```bash
php cmd.php xf:run-jobs [options]
```

| Option | Description |
| --- | --- |
| `--max-execution-time[=<value>]` | Sets a max execution time in seconds. Use 0 to run until all jobs have completed. (default: `55`) |
| `--wait` | Waits for more jobs until the max execution time has been reached. This option has no effect if the max execution time is 0. |
| `--manual-only` | Ensures that only manually triggered jobs are run |

**Read more:** [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md), [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md), [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md)

## `xf:style-archive-export` {#xf-style-archive-export}

Exports the specified style to an archive.

```bash
php cmd.php xf:style-archive-export [options] <style-id>
```

| Argument or option | Description |
| --- | --- |
| `<style-id>` | Style ID |
| `-d`, `--destination=<value>` | Destination to store the exported archive. Default: current working directory. |
| `-a`, `--addon-id=<value>` | If specified, only templates and properties of the specified style will be exported. |
| `-i`, `--independent=<value>` | If selected, any customizations in parent styles will be included as if they were made in this style. |

**Read more:** [Export a style](../../running/appearance/styles/export-a-style.md)

## `xf:style-archive-import` {#xf-style-archive-import}

Imports a style from a specified style archive path. By default imported as new style with no parent.

```bash
php cmd.php xf:style-archive-import [options] <archive>
```

| Argument or option | Description |
| --- | --- |
| `<archive>` | Path to valid style archive (Zip). |
| `-t`, `--target=<value>` | Import the style as a child or overwrite an existing style. (default: `child`) |
| `-p`, `--parent-style-id=<value>` | Import as a child of the specified style. Set to 0 for "No parent". (default: `0`) |
| `-o`, `--overwrite-style-id=<value>` | Import and overwrite the specified style. |
| `-f`, `--force` | Skip import checks. |

**Read more:** [Install a style](../../running/appearance/styles/import-a-style.md)

## `xf:upgrade` {#xf-upgrade}

Upgrades XenForo

```bash
php cmd.php xf:upgrade [options]
```

| Option | Description |
| --- | --- |
| `--skip-statistics` | If set (and not already configured), the question to opt into anonymous server statistics collection will be skipped. |

**Read more:** [Upgrade XenForo from the command line](../../installing/upgrade/upgrade-from-command-line.md), [The upgrade stopped partway](../../troubleshooting/installing-and-upgrading/upgrade-stopped.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md)
- [The add-on lifecycle and versioning](../../../devs/concepts/add-ons/add-on-lifecycle.md)
- [Use the command line tools](../../installing/command-line/use-the-command-line.md)
- [Database settings in config.php](../../installing/config/database.md)
- [Enable or disable an add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md)
- [Configure and run an import](../../official-add-ons/importers/run-an-import.md)
- [Command line commands](./index.md)
