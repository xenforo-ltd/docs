---
title: xf-dev import commands
description: The xf-dev commands that import development output from files into the database, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-dev:import
  - cli:XF:xf-dev:import-activity-summary-definitions
  - cli:XF:xf-dev:import-admin-navigation
  - cli:XF:xf-dev:import-admin-permissions
  - cli:XF:xf-dev:import-advertising-positions
  - cli:XF:xf-dev:import-api-scopes
  - cli:XF:xf-dev:import-bb-code-media-sites
  - cli:XF:xf-dev:import-bb-codes
  - cli:XF:xf-dev:import-class-extensions
  - cli:XF:xf-dev:import-code-event-listeners
  - cli:XF:xf-dev:import-code-events
  - cli:XF:xf-dev:import-content-types
  - cli:XF:xf-dev:import-cron-entries
  - cli:XF:xf-dev:import-help-pages
  - cli:XF:xf-dev:import-member-stats
  - cli:XF:xf-dev:import-navigation
  - cli:XF:xf-dev:import-options
  - cli:XF:xf-dev:import-permissions
  - cli:XF:xf-dev:import-phrases
  - cli:XF:xf-dev:import-routes
  - cli:XF:xf-dev:import-style-properties
  - cli:XF:xf-dev:import-template-modifications
  - cli:XF:xf-dev:import-templates
  - cli:XF:xf-dev:import-widget-definitions
  - cli:XF:xf-dev:import-widget-positions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

These commands read development data from the files in an add-on's `_output` folder into the database. They're for add-on developers, and run only when development mode is on. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-dev:import` {#xf-dev-import}

Imports all data from development files

```bash
php cmd.php xf-dev:import [options]
```

| Option | Description |
| --- | --- |
| `-a`, `--addon=<value>` | Add-on to limit to importing (default: all) |

**Read more:** [Development output](../../../concepts/add-ons/development-output.md), [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)

## `xf-dev:import-activity-summary-definitions` {#xf-dev-import-activity-summary-definitions}

Imports activity summary definitions from development files

```bash
php cmd.php xf-dev:import-activity-summary-definitions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-admin-navigation` {#xf-dev-import-admin-navigation}

Imports admin navigation from development files

```bash
php cmd.php xf-dev:import-admin-navigation [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-admin-permissions` {#xf-dev-import-admin-permissions}

Imports admin permissions from development files

```bash
php cmd.php xf-dev:import-admin-permissions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-advertising-positions` {#xf-dev-import-advertising-positions}

Imports advertising positions from development files

```bash
php cmd.php xf-dev:import-advertising-positions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-api-scopes` {#xf-dev-import-api-scopes}

Imports API scopes from development files

```bash
php cmd.php xf-dev:import-api-scopes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-bb-code-media-sites` {#xf-dev-import-bb-code-media-sites}

Imports bb code media sites from development files

```bash
php cmd.php xf-dev:import-bb-code-media-sites [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-bb-codes` {#xf-dev-import-bb-codes}

Imports bb codes from development files

```bash
php cmd.php xf-dev:import-bb-codes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-class-extensions` {#xf-dev-import-class-extensions}

Imports class extensions from development files

```bash
php cmd.php xf-dev:import-class-extensions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

**Read more:** [Extend a class](../../../guides/extending/extend-a-class.md)

## `xf-dev:import-code-event-listeners` {#xf-dev-import-code-event-listeners}

Imports code event listeners from development files

```bash
php cmd.php xf-dev:import-code-event-listeners [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

**Read more:** [Listen to a code event](../../../guides/extending/listen-to-a-code-event.md)

## `xf-dev:import-code-events` {#xf-dev-import-code-events}

Imports code events from development files

```bash
php cmd.php xf-dev:import-code-events [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-content-types` {#xf-dev-import-content-types}

Imports content types from development files

```bash
php cmd.php xf-dev:import-content-types [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-cron-entries` {#xf-dev-import-cron-entries}

Imports cron entries from development files

```bash
php cmd.php xf-dev:import-cron-entries [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-help-pages` {#xf-dev-import-help-pages}

Imports help pages from development files

```bash
php cmd.php xf-dev:import-help-pages [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-member-stats` {#xf-dev-import-member-stats}

Imports member stats from development files

```bash
php cmd.php xf-dev:import-member-stats [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-navigation` {#xf-dev-import-navigation}

Imports navigation from development files

```bash
php cmd.php xf-dev:import-navigation [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-options` {#xf-dev-import-options}

Imports options from development files

```bash
php cmd.php xf-dev:import-options [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-permissions` {#xf-dev-import-permissions}

Imports permissions from development files

```bash
php cmd.php xf-dev:import-permissions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-phrases` {#xf-dev-import-phrases}

Imports phrases from development files

```bash
php cmd.php xf-dev:import-phrases [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

**Read more:** [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)

## `xf-dev:import-routes` {#xf-dev-import-routes}

Imports routes from development files

```bash
php cmd.php xf-dev:import-routes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-style-properties` {#xf-dev-import-style-properties}

Imports style properties from development files

```bash
php cmd.php xf-dev:import-style-properties [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-template-modifications` {#xf-dev-import-template-modifications}

Imports template modifications from development files

```bash
php cmd.php xf-dev:import-template-modifications [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-templates` {#xf-dev-import-templates}

Imports templates from development files

```bash
php cmd.php xf-dev:import-templates [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

**Read more:** [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)

## `xf-dev:import-widget-definitions` {#xf-dev-import-widget-definitions}

Imports widget definitions from development files

```bash
php cmd.php xf-dev:import-widget-definitions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:import-widget-positions` {#xf-dev-import-widget-positions}

Imports widget positions from development files

```bash
php cmd.php xf-dev:import-widget-positions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)
- [Extend a class](../../../guides/extending/extend-a-class.md)
- [Listen to a code event](../../../guides/extending/listen-to-a-code-event.md)
- [Development output](../../../concepts/add-ons/development-output.md)
- [Development mode](../../../concepts/add-ons/development-mode.md)
- [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md)
- [xf-dev commands](./index.md)
