---
title: Other xf-dev commands
description: The xf-dev commands for code generation, checks, metadata and recompiling, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-dev:analyze-icons
  - cli:XF:xf-dev:class-lint
  - cli:XF:xf-dev:class-use-function
  - cli:XF:xf-dev:compare-schema
  - cli:XF:xf-dev:entity-class-properties
  - cli:XF:xf-dev:file-phraser
  - cli:XF:xf-dev:generate-api-docs
  - cli:XF:xf-dev:generate-entity-dw
  - cli:XF:xf-dev:generate-finders
  - cli:XF:xf-dev:generate-options-stub
  - cli:XF:xf-dev:generate-phpstorm-meta
  - cli:XF:xf-dev:generate-schema-entity
  - cli:XF:xf-dev:info
  - cli:XF:xf-dev:install-ai-agents
  - cli:XF:xf-dev:lint-templates
  - cli:XF:xf-dev:metadata-clean
  - cli:XF:xf-dev:metadata-fix
  - cli:XF:xf-dev:metadata-migrate
  - cli:XF:xf-dev:rebuild-caches
  - cli:XF:xf-dev:rebuild-metadata
  - cli:XF:xf-dev:recompile
  - cli:XF:xf-dev:recompile-phrases
  - cli:XF:xf-dev:recompile-style-properties
  - cli:XF:xf-dev:recompile-templates
  - cli:XF:xf-dev:sync-templates
  - cli:XF:xf-dev:template-modification-phraser
  - cli:XF:xf-dev:template-phraser
  - cli:XF:xf-dev:touch-template
  - cli:XF:xf-dev:unused-phrase-finder
  - cli:XF:xf-dev:update-version
  - cli:XF:xf-dev:upgrade-step
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

These commands generate code, check it, and rebuild templates, phrases and metadata during development. They're for add-on developers, and most run only when development mode is on. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-dev:analyze-icons` {#xf-dev-analyze-icons}

Analyzes icon usage and rebuilds sprites.

```bash
php cmd.php xf-dev:analyze-icons
```

**Read more:** [Use icons in an add-on](../../../guides/templates/use-icons.md)

## `xf-dev:class-lint` {#xf-dev-class-lint}

Checks that all classes can be loaded without conflicts

```bash
php cmd.php xf-dev:class-lint
```

**Read more:** [Set up IDE helpers](../../../guides/development-tools/set-up-ide-helpers.md)

## `xf-dev:class-use-function` {#xf-dev-class-use-function}

Parses functions used within each class and adds them to a use function declaration.

```bash
php cmd.php xf-dev:class-use-function <addon>
```

| Argument | Description |
| --- | --- |
| `<addon>` | Add-on ID to generate use function statements for. Note: Existing use function statements will be overwritten. |

## `xf-dev:compare-schema` {#xf-dev-compare-schema}

Compares database schemas for consequential differences

```bash
php cmd.php xf-dev:compare-schema [options] <db> [<db2>]
```

| Argument or option | Description |
| --- | --- |
| `<db>` | Database to compare against |
| `[<db2>]` | Second database to compare against (defaults to database in `config.php` if not specified) |
| `--ignore-collation` | If specified, column collations will not be compared |
| `--ignore-default` | If specified, column defaults will not be compared |
| `--table-prefix=<value>` | If specified, only tables matching this prefix will be compared. |

**Read more:** [Create and alter database tables](../../../guides/add-ons/create-database-tables.md)

## `xf-dev:entity-class-properties` {#xf-dev-entity-class-properties}

Applies class properties to type hint columns, getters and relations

```bash
php cmd.php xf-dev:entity-class-properties <addon-or-entity>
```

| Argument | Description |
| --- | --- |
| `<addon-or-entity>` | Add-on ID or specific Entity short name to generate Entity class properties for. Note: Existing class properties will be overwritten. |

**Read more:** [Create an entity](../../../guides/data/create-an-entity.md), [Set up IDE helpers](../../../guides/development-tools/set-up-ide-helpers.md)

## `xf-dev:file-phraser` {#xf-dev-file-phraser}

Analyzes and applies phrase replacements in add-on PHP files

```bash
php cmd.php xf-dev:file-phraser [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on ID to process |
| `--file=<value>` | Single file path relative to the add-on root |
| `--all` | Process all phrasable files for the add-on (default when `--file` is omitted) |
| `--phrase-prefix=<value>` | Prefix for generated phrase names |
| `--dry-run` | Analyze and preview only; do not apply changes |
| `--yes` | Skip confirmation prompts |
| `--json` | Output as JSON |
| `--preview-lines=<value>` | Context lines around each change (default: `2`) |

**Read more:** [Ship a phrase](../../../guides/templates/add-a-phrase.md)

## `xf-dev:generate-api-docs` {#xf-dev-generate-api-docs}

Generates the REST API documentation

```bash
php cmd.php xf-dev:generate-api-docs [options] <ids>...
```

| Argument or option | Description |
| --- | --- |
| `<ids>...` | List of add-on IDs to include (space separated) |
| `--renderer=<value>` | The type of renderer to use |
| `--target=<value>` | Target location to write the output to |
| `--generic` | Describe a generic XenForo installation rather than this board, as on docs.xenforo.com (openApi renderer only) |
| `--force` | Force writing to the target |
| `--filters=<value>` | List of routes to include e.g. `--filters 'GET threads/' --filters 'GET threads/{id}/'` (can be used more than once) |

**Read more:** [Document REST API endpoints](../../../guides/api-and-webhooks/document-api-endpoints.md)

## `xf-dev:generate-entity-dw` {#xf-dev-generate-entity-dw}

Generates an entity from a legacy DataWriter

```bash
php cmd.php xf-dev:generate-entity-dw [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Identifier for the DataWriter and Entity (`Prefix:Type` format) |
| `--write` | If enabled, writes to the appropriate file |

**Read more:** [Create an entity](../../../guides/data/create-an-entity.md)

## `xf-dev:generate-finders` {#xf-dev-generate-finders}

Generates skeleton finders from entities

```bash
php cmd.php xf-dev:generate-finders <addon>
```

| Argument | Description |
| --- | --- |
| `<addon>` | Add-on ID to generate Finder classes for. |

**Read more:** [Create a finder](../../../guides/data/create-a-finder.md)

## `xf-dev:generate-options-stub` {#xf-dev-generate-options-stub}

Generates an option stub file for static analysis

```bash
php cmd.php xf-dev:generate-options-stub [options] [<path>]
```

| Argument or option | Description |
| --- | --- |
| `[<path>]` | Path to save the generated stub file (default: `Options.stub`) |
| `--print` | If enabled, the stub is printed instead of written to a file |
| `--addon=<value>` | Limit the stub to options owned by the given add-on(s). Defaults to core only. (can be used more than once) |

**Read more:** [Set up IDE helpers](../../../guides/development-tools/set-up-ide-helpers.md), [Add an option](../../../guides/options-and-permissions/add-an-option.md)

## `xf-dev:generate-phpstorm-meta` {#xf-dev-generate-phpstorm-meta}

Generates a `.phpstorm.meta.php` file for dynamic return type hinting

```bash
php cmd.php xf-dev:generate-phpstorm-meta [options] [<path>]
```

| Argument or option | Description |
| --- | --- |
| `[<path>]` | Path to save the generated `.phpstorm.meta.php` file. (default: `.phpstorm.meta.php`) |
| `--print` | If enabled, prints instead of writing |

**Read more:** [Set up IDE helpers](../../../guides/development-tools/set-up-ide-helpers.md)

## `xf-dev:generate-schema-entity` {#xf-dev-generate-schema-entity}

Generates schema code from an entity

```bash
php cmd.php xf-dev:generate-schema-entity <id>
```

| Argument | Description |
| --- | --- |
| `<id>` | Identifier for the Entity (`Prefix:Type` format) |

**Read more:** [Create and alter database tables](../../../guides/add-ons/create-database-tables.md)

## `xf-dev:info` {#xf-dev-info}

Get useful info about this XenForo installation.

```bash
php cmd.php xf-dev:info
```

## `xf-dev:install-ai-agents` {#xf-dev-install-ai-agents}

Install AI agent convention files

```bash
php cmd.php xf-dev:install-ai-agents [options]
```

| Option | Description |
| --- | --- |
| `-f`, `--force` | Also replace files that were edited and links that point elsewhere |
| `--no-symlinks` | Copy skills into `.claude/skills` instead of symlinking them |
| `--dry-run` | Show what would be written without making changes |
| `--check` | Make no changes, and fail if the installed files are out of date |

**Read more:** [Install AI agent convention files](../../../guides/development-tools/install-ai-agent-files.md)

## `xf-dev:lint-templates` {#xf-dev-lint-templates}

Validates that all template files compile without errors

```bash
php cmd.php xf-dev:lint-templates [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on ID to process |

**Read more:** [Ship a template](../../../guides/templates/add-a-template.md)

## `xf-dev:metadata-clean` {#xf-dev-metadata-clean}

Cleans up the metadata JSON files and removes missing entries

```bash
php cmd.php xf-dev:metadata-clean
```

**Read more:** [Development output](../../../concepts/add-ons/development-output.md)

## `xf-dev:metadata-fix` {#xf-dev-metadata-fix}

Internal use only: Compare metadata files across branches in order to automatically fix conflicts.

```bash
php cmd.php xf-dev:metadata-fix <root>
```

| Argument | Description |
| --- | --- |
| `<root>` | Path to XF root to compare against. |

**Read more:** [Development output](../../../concepts/add-ons/development-output.md)

## `xf-dev:metadata-migrate` {#xf-dev-metadata-migrate}

Converts development output metadata between the legacy `_metadata.json` and NDJSON `_metadata.jsonl` formats

```bash
php cmd.php xf-dev:metadata-migrate [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit conversion to |
| `--to-legacy` | Convert back to the legacy `_metadata.json` format, for add-ons still developed on older XenForo versions |

## `xf-dev:rebuild-caches` {#xf-dev-rebuild-caches}

Rebuilds various caches

```bash
php cmd.php xf-dev:rebuild-caches
```

## `xf-dev:rebuild-metadata` {#xf-dev-rebuild-metadata}

Rebuilds metadata hashes based on file system content

```bash
php cmd.php xf-dev:rebuild-metadata
```

**Read more:** [Development output](../../../concepts/add-ons/development-output.md)

## `xf-dev:recompile` {#xf-dev-recompile}

Recompiles all template/phrase data

```bash
php cmd.php xf-dev:recompile
```

## `xf-dev:recompile-phrases` {#xf-dev-recompile-phrases}

Recompiles phrases

```bash
php cmd.php xf-dev:recompile-phrases
```

## `xf-dev:recompile-style-properties` {#xf-dev-recompile-style-properties}

Recompiles style properties

```bash
php cmd.php xf-dev:recompile-style-properties
```

## `xf-dev:recompile-templates` {#xf-dev-recompile-templates}

Recompiles parsed templates

```bash
php cmd.php xf-dev:recompile-templates
```

## `xf-dev:sync-templates` {#xf-dev-sync-templates}

Syncs the contents of the template files to the DB, applying version number updates

```bash
php cmd.php xf-dev:sync-templates [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on to limit to importing (default: all) |

## `xf-dev:template-modification-phraser` {#xf-dev-template-modification-phraser}

Analyzes and applies phrase replacements in template modifications

```bash
php cmd.php xf-dev:template-modification-phraser [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on ID to process |
| `--modification=<value>` | Modification id or type:key |
| `--all` | Process all phrasable template modifications for the add-on (default when `--modification` is omitted) |
| `--phrase-prefix=<value>` | Prefix for generated phrase names |
| `--dry-run` | Analyze and preview only; do not apply changes |
| `--yes` | Skip confirmation prompts |
| `--json` | Output as JSON |
| `--preview-lines=<value>` | Context lines around each change (default: `2`) |

**Read more:** [Ship a template modification](../../../guides/templates/modify-a-template.md)

## `xf-dev:template-phraser` {#xf-dev-template-phraser}

Analyzes and applies phrase replacements in templates

```bash
php cmd.php xf-dev:template-phraser [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on ID to process |
| `--template=<value>` | Template in type:title format |
| `--all` | Process all phrasable templates for the add-on (default when `--template` is omitted) |
| `--phrase-prefix=<value>` | Prefix for generated phrase names |
| `--dry-run` | Analyze and preview only; do not apply changes |
| `--yes` | Skip confirmation prompts |
| `--json` | Output as JSON |
| `--preview-lines=<value>` | Context lines around each change (default: `2`) |

**Read more:** [Ship a phrase](../../../guides/templates/add-a-phrase.md)

## `xf-dev:touch-template` {#xf-dev-touch-template}

Updates the version number of the specified template

```bash
php cmd.php xf-dev:touch-template <template>
```

| Argument | Description |
| --- | --- |
| `<template>` | Template name (in type:name format) |

**Read more:** [Ship a template](../../../guides/templates/add-a-template.md)

## `xf-dev:unused-phrase-finder` {#xf-dev-unused-phrase-finder}

Finds and optionally deletes unused master phrases for an add-on

```bash
php cmd.php xf-dev:unused-phrase-finder [options]
```

| Option | Description |
| --- | --- |
| `--addon=<value>` | Add-on ID to process |
| `--json` | Output as JSON |
| `--show-unknown` | Show unknown used phrase titles in text mode |
| `--delete=<value>` | Comma-separated phrase IDs or titles to delete (unused only) |
| `--delete-all` | Delete all currently unused phrases |
| `--yes` | Skip confirmation prompts |

**Read more:** [Ship a phrase](../../../guides/templates/add-a-phrase.md)

## `xf-dev:update-version` {#xf-dev-update-version}

Updates the XF version to the same version as in the XF files.

```bash
php cmd.php xf-dev:update-version
```

## `xf-dev:upgrade-step` {#xf-dev-upgrade-step}

Runs a specific upgrade step from a specified upgrade class.

```bash
php cmd.php xf-dev:upgrade-step <version> <step>
```

| Argument | Description |
| --- | --- |
| `<version>` | The upgrade version to execute, e.g. 2000010 |
| `<step>` | The step number to run |

**Read more:** [Write a Setup class](../../../guides/add-ons/write-a-setup-class.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up IDE helpers](../../../guides/development-tools/set-up-ide-helpers.md)
- [Ship a phrase](../../../guides/templates/add-a-phrase.md)
- [Development output](../../../concepts/add-ons/development-output.md)
- [Create and alter database tables](../../../guides/add-ons/create-database-tables.md)
- [Create an entity](../../../guides/data/create-an-entity.md)
- [Development mode](../../../concepts/add-ons/development-mode.md)
- [Use the command line tools](../../../../manual/installing/command-line/use-the-command-line.md)
- [xf-dev commands](./index.md)
