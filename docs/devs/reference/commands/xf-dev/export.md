---
title: xf-dev export commands
description: The xf-dev commands that export an add-on's development output to files, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-dev:export
  - cli:XF:xf-dev:export-activity-summary-definitions
  - cli:XF:xf-dev:export-admin-navigation
  - cli:XF:xf-dev:export-admin-permissions
  - cli:XF:xf-dev:export-advertising-positions
  - cli:XF:xf-dev:export-api-scopes
  - cli:XF:xf-dev:export-bb-code-media-sites
  - cli:XF:xf-dev:export-bb-codes
  - cli:XF:xf-dev:export-class-extensions
  - cli:XF:xf-dev:export-code-event-listeners
  - cli:XF:xf-dev:export-code-events
  - cli:XF:xf-dev:export-content-types
  - cli:XF:xf-dev:export-cron-entries
  - cli:XF:xf-dev:export-help-pages
  - cli:XF:xf-dev:export-member-stats
  - cli:XF:xf-dev:export-navigation
  - cli:XF:xf-dev:export-options
  - cli:XF:xf-dev:export-permissions
  - cli:XF:xf-dev:export-phrases
  - cli:XF:xf-dev:export-routes
  - cli:XF:xf-dev:export-style-properties
  - cli:XF:xf-dev:export-template-modifications
  - cli:XF:xf-dev:export-templates
  - cli:XF:xf-dev:export-widget-definitions
  - cli:XF:xf-dev:export-widget-positions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

These commands write development data from the database to the files in an add-on's `_output` folder. They're for add-on developers, and run only when development mode is on. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-dev:export` {#xf-dev-export}

Exports all data to development files

```bash
php cmd.php xf-dev:export [options]
```

| Option | Description |
| --- | --- |
| `-a`, `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Development output](../../../concepts/add-ons/development-output.md), [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)

## `xf-dev:export-activity-summary-definitions` {#xf-dev-export-activity-summary-definitions}

Exports activity summary definitions to development files

```bash
php cmd.php xf-dev:export-activity-summary-definitions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

## `xf-dev:export-admin-navigation` {#xf-dev-export-admin-navigation}

Exports Admin navigation to development files

```bash
php cmd.php xf-dev:export-admin-navigation [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a control panel page](../../../guides/controllers-and-routes/add-a-control-panel-page.md)

## `xf-dev:export-admin-permissions` {#xf-dev-export-admin-permissions}

Exports Admin permissions to development files

```bash
php cmd.php xf-dev:export-admin-permissions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add an admin permission](../../../guides/options-and-permissions/add-an-admin-permission.md)

## `xf-dev:export-advertising-positions` {#xf-dev-export-advertising-positions}

Exports advertising positions to development files

```bash
php cmd.php xf-dev:export-advertising-positions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add an advertising position](../../../guides/widgets/add-an-advertising-position.md)

## `xf-dev:export-api-scopes` {#xf-dev-export-api-scopes}

Exports API scopes to development files

```bash
php cmd.php xf-dev:export-api-scopes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add an API scope](../../../guides/api-and-webhooks/add-an-api-scope.md)

## `xf-dev:export-bb-code-media-sites` {#xf-dev-export-bb-code-media-sites}

Exports bb code media sites to development files

```bash
php cmd.php xf-dev:export-bb-code-media-sites [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Ship a BB code media site](../../../guides/bb-code/add-a-media-site.md)

## `xf-dev:export-bb-codes` {#xf-dev-export-bb-codes}

Exports bb codes to development files

```bash
php cmd.php xf-dev:export-bb-codes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Ship a custom BB code](../../../guides/bb-code/add-a-bb-code.md)

## `xf-dev:export-class-extensions` {#xf-dev-export-class-extensions}

Exports class extensions to development files

```bash
php cmd.php xf-dev:export-class-extensions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Extend a class](../../../guides/extending/extend-a-class.md)

## `xf-dev:export-code-event-listeners` {#xf-dev-export-code-event-listeners}

Exports code event listeners to development files

```bash
php cmd.php xf-dev:export-code-event-listeners [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Listen to a code event](../../../guides/extending/listen-to-a-code-event.md)

## `xf-dev:export-code-events` {#xf-dev-export-code-events}

Exports code events to development files

```bash
php cmd.php xf-dev:export-code-events [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Define and fire a custom code event](../../../guides/extending/define-a-code-event.md)

## `xf-dev:export-content-types` {#xf-dev-export-content-types}

Exports content types to development files

```bash
php cmd.php xf-dev:export-content-types [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Register a content type](../../../guides/content/register-a-content-type.md)

## `xf-dev:export-cron-entries` {#xf-dev-export-cron-entries}

Exports cron entries to development files

```bash
php cmd.php xf-dev:export-cron-entries [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a cron entry](../../../guides/jobs-and-commands/add-a-cron-entry.md)

## `xf-dev:export-help-pages` {#xf-dev-export-help-pages}

Exports help pages to development files

```bash
php cmd.php xf-dev:export-help-pages [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

## `xf-dev:export-member-stats` {#xf-dev-export-member-stats}

Exports member stats to development files

```bash
php cmd.php xf-dev:export-member-stats [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

## `xf-dev:export-navigation` {#xf-dev-export-navigation}

Exports Navigation to development files

```bash
php cmd.php xf-dev:export-navigation [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a navigation entry to your add-on](../../../guides/controllers-and-routes/add-a-navigation-entry.md)

## `xf-dev:export-options` {#xf-dev-export-options}

Exports options to development files

```bash
php cmd.php xf-dev:export-options [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add an option](../../../guides/options-and-permissions/add-an-option.md)

## `xf-dev:export-permissions` {#xf-dev-export-permissions}

Exports Permissions to development files

```bash
php cmd.php xf-dev:export-permissions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a permission](../../../guides/options-and-permissions/add-a-permission.md)

## `xf-dev:export-phrases` {#xf-dev-export-phrases}

Exports phrases to development files

```bash
php cmd.php xf-dev:export-phrases [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md), [Ship a phrase](../../../guides/templates/add-a-phrase.md)

## `xf-dev:export-routes` {#xf-dev-export-routes}

Exports Routes to development files

```bash
php cmd.php xf-dev:export-routes [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a public page](../../../guides/controllers-and-routes/add-a-public-page.md)

## `xf-dev:export-style-properties` {#xf-dev-export-style-properties}

Exports style properties to development files

```bash
php cmd.php xf-dev:export-style-properties [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Ship a style property](../../../guides/templates/add-a-style-property.md)

## `xf-dev:export-template-modifications` {#xf-dev-export-template-modifications}

Exports template modifications to development files

```bash
php cmd.php xf-dev:export-template-modifications [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Ship a template modification](../../../guides/templates/modify-a-template.md)

## `xf-dev:export-templates` {#xf-dev-export-templates}

Exports templates to development files

```bash
php cmd.php xf-dev:export-templates [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md), [Ship a template](../../../guides/templates/add-a-template.md)

## `xf-dev:export-widget-definitions` {#xf-dev-export-widget-definitions}

Exports widget definitions to development files

```bash
php cmd.php xf-dev:export-widget-definitions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Create a widget definition](../../../guides/widgets/create-a-widget.md)

## `xf-dev:export-widget-positions` {#xf-dev-export-widget-positions}

Exports widget positions to development files

```bash
php cmd.php xf-dev:export-widget-positions [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to exporting (default: all) |

**Read more:** [Add a widget position](../../../guides/widgets/add-a-widget-position.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Import and export development output](../../../guides/development-tools/import-and-export-development-output.md)
- [Extend a class](../../../guides/extending/extend-a-class.md)
- [Listen to a code event](../../../guides/extending/listen-to-a-code-event.md)
- [Define and fire a custom code event](../../../guides/extending/define-a-code-event.md)
- [Add a public page](../../../guides/controllers-and-routes/add-a-public-page.md)
- [Development mode](../../../concepts/add-ons/development-mode.md)
- [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md)
- [xf-dev commands](./index.md)
