---
title: xf-make commands
description: The xf-make commands for add-on development, with their arguments and options.
type: reference
covers:
  - cli:XF:xf-make:activity-summary-definition
  - cli:XF:xf-make:admin-navigation
  - cli:XF:xf-make:admin-permission
  - cli:XF:xf-make:advertising-position
  - cli:XF:xf-make:api-scope
  - cli:XF:xf-make:bb-code
  - cli:XF:xf-make:bb-code-media-site
  - cli:XF:xf-make:cli-command
  - cli:XF:xf-make:code-event
  - cli:XF:xf-make:content-type-field
  - cli:XF:xf-make:controller
  - cli:XF:xf-make:cron
  - cli:XF:xf-make:entity
  - cli:XF:xf-make:extension
  - cli:XF:xf-make:finder
  - cli:XF:xf-make:help-page
  - cli:XF:xf-make:job
  - cli:XF:xf-make:listener
  - cli:XF:xf-make:member-stat
  - cli:XF:xf-make:navigation
  - cli:XF:xf-make:option
  - cli:XF:xf-make:option-group
  - cli:XF:xf-make:permission
  - cli:XF:xf-make:permission-interface-group
  - cli:XF:xf-make:phrase
  - cli:XF:xf-make:repository
  - cli:XF:xf-make:route
  - cli:XF:xf-make:service
  - cli:XF:xf-make:stub-publish
  - cli:XF:xf-make:style-property
  - cli:XF:xf-make:style-property-group
  - cli:XF:xf-make:template
  - cli:XF:xf-make:template-modification
  - cli:XF:xf-make:widget-definition
  - cli:XF:xf-make:widget-position
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The `xf-make` commands create the files of a new part of an add-on, such as a controller, an entity or an option. They're for add-on developers, and run only when development mode is on. Run them on your server from the folder XenForo is installed in; [Use the command line tools](../../../manual/installing/command-line/use-the-command-line.md) explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `xf-make:activity-summary-definition` {#xf-make-activity-summary-definition}

Create an activity summary definition

```bash
php cmd.php xf-make:activity-summary-definition [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Definition ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-c`, `--class=<value>` | Definition class |
| `-t`, `--title=<value>` | Definition title |
| `-d`, `--description=<value>` | Definition description |

**Read more:** [Ship an activity summary section](../../guides/alerts-and-email/add-an-activity-summary-section.md)

## `xf-make:admin-navigation` {#xf-make-admin-navigation}

Create an admin navigation entry

```bash
php cmd.php xf-make:admin-navigation [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | The navigation ID (e.g. "myNavEntry" or "Vendor/Addon:myNavEntry") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-p`, `--parent=<value>` | Parent navigation ID |
| `-t`, `--title=<value>` | Navigation title phrase text |
| `-l`, `--link=<value>` | Route link |
| `-i`, `--icon=<value>` | FontAwesome icon class (e.g. "fa-cloud") |
| `-o`, `--order=<value>` | Display order (default: `10`) |
| `--permission=<value>` | Admin permission ID |
| `--hide-no-children` | Hide this entry if it has no visible children |

**Read more:** [Add a control panel page](../../guides/controllers-and-routes/add-a-control-panel-page.md)

## `xf-make:admin-permission` {#xf-make-admin-permission}

Create an admin permission

```bash
php cmd.php xf-make:admin-permission [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Admin permission ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Permission title |
| `-o`, `--order=<value>` | Display order (default: `0`) |

**Read more:** [Add an admin permission](../../guides/options-and-permissions/add-an-admin-permission.md)

## `xf-make:advertising-position` {#xf-make-advertising-position}

Create an advertising position

```bash
php cmd.php xf-make:advertising-position [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Advertising position ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Position title |
| `-d`, `--description=<value>` | Position description |
| `--argument=<value>` | Repeatable CSV argument definition: name,required (can be used more than once) |
| `--inactive` | Create the position as inactive |

**Read more:** [Add an advertising position](../../guides/widgets/add-an-advertising-position.md)

## `xf-make:api-scope` {#xf-make-api-scope}

Create an API scope

```bash
php cmd.php xf-make:api-scope [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | API scope ID, such as resource:read |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-d`, `--description=<value>` | Scope description |
| `--no-oauth` | Disallow use with OAuth clients |

**Read more:** [Add an API scope](../../guides/api-and-webhooks/add-an-api-scope.md)

## `xf-make:bb-code` {#xf-make-bb-code}

Create a custom BB code

```bash
php cmd.php xf-make:bb-code [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | BB code tag |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | BB code title |
| `-d`, `--description=<value>` | BB code description |
| `--example=<value>` | Example input |
| `--output=<value>` | Example output |
| `-m`, `--mode=<value>` | Mode: replace or callback (default: `replace`) |
| `--has-option=<value>` | Option mode: yes, no, or optional (default: `no`) |
| `--replace-html=<value>` | HTML replacement |
| `--replace-html-file=<value>` | Read HTML replacement from a file |
| `--replace-text=<value>` | Text replacement |
| `--callback-class=<value>` | Callback class |
| `--callback-method=<value>` | Callback method |
| `--inactive` | Create the BB code as inactive |

**Read more:** [Ship a custom BB code](../../guides/bb-code/add-a-bb-code.md)

## `xf-make:bb-code-media-site` {#xf-make-bb-code-media-site}

Create a BB code media site and its embed template

```bash
php cmd.php xf-make:bb-code-media-site [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Media site ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Site title |
| `--site-url=<value>` | Site URL |
| `--match-urls=<value>` | Line-separated URL match patterns |
| `--match-regex` | Treat match URLs as regular expressions |
| `--embed-html=<value>` | Embed template content |
| `--embed-html-file=<value>` | Read embed template content from a file |
| `--cookie-third-parties=<value>` | Third parties setting cookies |
| `--unsupported` | Mark the site as unsupported |
| `--inactive` | Create the site as inactive |

**Read more:** [Ship a BB code media site](../../guides/bb-code/add-a-media-site.md)

## `xf-make:cli-command` {#xf-make-cli-command}

Create a CLI command class

```bash
php cmd.php xf-make:cli-command [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The command class name (e.g. "MyCommand" or "Import/Users") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-c`, `--command-name=<value>` | CLI command name (e.g. "demo:my-task"). Auto-generated if not specified. |
| `-d`, `--description=<value>` | Command description |

**Read more:** [Add a CLI command](../../guides/jobs-and-commands/add-a-cli-command.md)

## `xf-make:code-event` {#xf-make-code-event}

Create a code event

```bash
php cmd.php xf-make:code-event [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Code event ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-d`, `--description=<value>` | Event description |
| `--hint-description=<value>` | Listener hint description |
| `--argument=<value>` | Repeatable CSV callback argument: name,type,description (can be used more than once) |

**Read more:** [Define and fire a custom code event](../../guides/extending/define-a-code-event.md)

## `xf-make:content-type-field` {#xf-make-content-type-field}

Create a content-type field

```bash
php cmd.php xf-make:content-type-field [options] <content-type> <field> <value>
```

| Argument or option | Description |
| --- | --- |
| `<content-type>` | Content type ID |
| `<field>` | Field name |
| `<value>` | Field value |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |

**Read more:** [Register a content type](../../guides/content/register-a-content-type.md)

## `xf-make:controller` {#xf-make-controller}

Create a new controller class

```bash
php cmd.php xf-make:controller [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the controller (e.g. "`Demo/Thing:ControllerName`" or "ControllerName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--type=<value>` | The type of controller: pub, admin, or api (default: `pub`) |
| `--admin-permission=<value>` | Admin permission to assert and create when missing |
| `--admin-permission-title=<value>` | Title for a created admin permission |
| `--api-scope=<value>` | Base API scope to assert; the read scope is created when missing |
| `--api-scope-description=<value>` | Description for the created read API scope |

**Read more:** [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md), [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:cron` {#xf-make-cron}

Create a cron class and register a cron entry

```bash
php cmd.php xf-make:cron [options] <entry>
```

| Argument or option | Description |
| --- | --- |
| `<entry>` | The cron entry ID (e.g. "Demo/Thing:myCleanUp" or "myCleanUp" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-c`, `--class=<value>` | Callback class name relative to add-on namespace (default: `Cron`) |
| `-m`, `--method=<value>` | Callback method name (default: same as `entry_id`) |
| `-t`, `--title=<value>` | Title phrase text (default: humanized `entry_id`) |
| `-s`, `--schedule=<value>` | Schedule preset: hourly, daily, weekly, monthly |
| `--hours=<value>` | Hours to run (comma-separated, 0-23, or -1 for any) |
| `--minutes=<value>` | Minutes to run (comma-separated, 0-59, or -1 for any) |
| `--dom=<value>` | Days of month to run (comma-separated, 1-31, or -1 for any) |
| `--dow=<value>` | Days of week to run (comma-separated, 0-6 where 0=Sunday, or -1 for any) |
| `--inactive` | Create the cron entry as inactive |

**Read more:** [Add a cron entry](../../guides/jobs-and-commands/add-a-cron-entry.md)

## `xf-make:entity` {#xf-make-entity}

Create a new entity class

```bash
php cmd.php xf-make:entity [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the entity (e.g. "`Demo/Thing:EntityName`" or "EntityName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `--finder` | Also create a Finder class |
| `--repository` | Also create a Repository class |
| `--all` | Create Entity, Finder, and Repository |
| `-t`, `--table=<value>` | The database table name |

**Read more:** [Create an entity](../../guides/data/create-an-entity.md), [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:extension` {#xf-make-extension}

Create a new class extension

```bash
php cmd.php xf-make:extension [options] <base-class>
```

| Argument or option | Description |
| --- | --- |
| `<base-class>` | The class to extend (e.g. "`Demo/Thing:XF`/Entity/Thread" or "XF/Entity/Thread" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-o`, `--execute-order=<value>` | Execution priority order (default: `10`) |
| `--inactive` | Create the extension as inactive |

**Read more:** [Extend a class](../../guides/extending/extend-a-class.md)

## `xf-make:finder` {#xf-make-finder}

Create a new finder class

```bash
php cmd.php xf-make:finder [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the finder (e.g. "`Demo/Thing:FinderName`" or "FinderName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `--entity=<value>` | The entity class name (short name, e.g., "Thing") |

**Read more:** [Create a finder](../../guides/data/create-a-finder.md)

## `xf-make:help-page` {#xf-make-help-page}

Create a help page and its phrases and template

```bash
php cmd.php xf-make:help-page [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Help page ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `--page-name=<value>` | URL portion |
| `-t`, `--title=<value>` | Page title |
| `-d`, `--description=<value>` | Page description |
| `--content=<value>` | Template content |
| `--content-file=<value>` | Read template content from a file |
| `-o`, `--order=<value>` | Display order (default: `1`) |
| `--advanced` | Enable advanced mode |
| `--inactive` | Create the page as inactive |

**Read more:** [Add a help page to your add-on](../../guides/controllers-and-routes/add-a-help-page.md)

## `xf-make:job` {#xf-make-job}

Create a new job class

```bash
php cmd.php xf-make:job [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the job (e.g. "`Demo/Thing:JobName`" or "JobName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |

**Read more:** [Create a job](../../guides/jobs-and-commands/create-a-job.md)

## `xf-make:listener` {#xf-make-listener}

Create a listener class and register an event listener

```bash
php cmd.php xf-make:listener [options] <event>
```

| Argument or option | Description |
| --- | --- |
| `<event>` | The event to listen for (e.g. "`Demo/Thing:app_setup`" or "`app_setup`" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-c`, `--class=<value>` | Callback class name relative to add-on namespace (default: `Listener`) |
| `-m`, `--method=<value>` | Callback method name (default: camelCase of `event_id`) |
| `-d`, `--description=<value>` | Description of the listener |
| `--hint=<value>` | Hint for the listener (e.g. class name for `entity_structure` event) |
| `-o`, `--execute-order=<value>` | Execution priority order (default: `10`) |
| `--inactive` | Create the listener as inactive |
| `--event-description=<value>` | Create a missing code event with this description |
| `--event-argument=<value>` | Repeatable CSV argument for a missing event: name,type,description (can be used more than once) |

**Read more:** [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)

## `xf-make:member-stat` {#xf-make-member-stat}

Create a member statistic

```bash
php cmd.php xf-make:member-stat [options] <key>
```

| Argument or option | Description |
| --- | --- |
| `<key>` | Member statistic key |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Statistic title |
| `--sort=<value>` | Sort field (default: `message_count`) |
| `--direction=<value>` | Sort direction: asc or desc (default: `desc`) |
| `-l`, `--limit=<value>` | User limit (default: `20`) |
| `-o`, `--order=<value>` | Display order (default: `10`) |
| `--cache-lifetime=<value>` | Cache lifetime in minutes (default: `60`) |
| `--hide-value` | Hide the statistic value |
| `--hide-overview` | Hide from the member overview |
| `--inactive` | Create the statistic as inactive |

**Read more:** [Add a member statistic to your add-on](../../guides/users/add-a-member-stat.md)

## `xf-make:navigation` {#xf-make-navigation}

Create a public navigation entry

```bash
php cmd.php xf-make:navigation [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Navigation ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Navigation title |
| `-p`, `--parent=<value>` | Parent navigation ID |
| `-o`, `--order=<value>` | Display order (default: `1`) |
| `--type=<value>` | Navigation type: basic, callback, or node (default: `basic`) |
| `-l`, `--link=<value>` | Basic navigation link |
| `--display-condition=<value>` | Basic navigation display condition |
| `--callback=<value>` | Callback navigation Class::method |
| `--context=<value>` | Callback navigation context |
| `--node-id=<value>` | Node ID for node navigation |
| `--with-children` | Include child nodes |
| `--node-title` | Use the node title |
| `--attribute=<value>` | Repeatable CSV HTML attribute: name,value (can be used more than once) |
| `--disabled` | Create the entry as disabled |

**Read more:** [Add a navigation entry to your add-on](../../guides/controllers-and-routes/add-a-navigation-entry.md)

## `xf-make:option` {#xf-make-option}

Create an option and register it with an option group

```bash
php cmd.php xf-make:option [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | The option ID (e.g. "myFeatureEnabled" or "Demo/Blog:featureEnabled") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Option title text (default: humanized from ID) |
| `-e`, `--explain=<value>` | Option explanation/description text |
| `--type=<value>` | Data type: string, integer, boolean, array, `positive_integer`, `unsigned_integer`, numeric, `unsigned_numeric` (default: `string`) |
| `--format=<value>` | Edit format: textbox, textarea, spinbox, onoff, radio, select, checkbox, template, callback, username |
| `--format-params=<value>` | Edit format parameters (e.g. key=value pairs for select, or template name) |
| `-d`, `--default=<value>` | Default value (type-appropriate) |
| `-g`, `--group=<value>` | Option group ID to add this option to |
| `--group-order=<value>` | Display order within the group (default: `100`) |
| `--group-title=<value>` | Create a missing option group with this title |
| `--validation=<value>` | Validation callback (Class::method format) |
| `--sub-options=<value>` | Sub-options for array type (comma-separated, or \* for any) |
| `--advanced` | Mark as an advanced option |

**Read more:** [Add an option](../../guides/options-and-permissions/add-an-option.md), [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:option-group` {#xf-make-option-group}

Create an option group

```bash
php cmd.php xf-make:option-group [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Option group ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Group title |
| `-d`, `--description=<value>` | Group description |
| `-i`, `--icon=<value>` | Font Awesome 5 Pro icon class |
| `-o`, `--order=<value>` | Display order (default: `1`) |
| `--advanced` | Mark the group as advanced |
| `--debug-only` | Show the group only in debug mode |

**Read more:** [Add an option group](../../guides/options-and-permissions/add-an-option-group.md)

## `xf-make:permission` {#xf-make-permission}

Create a user permission

```bash
php cmd.php xf-make:permission [options] <group> <id>
```

| Argument or option | Description |
| --- | --- |
| `<group>` | Permission group ID |
| `<id>` | Permission ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Permission title |
| `--type=<value>` | Permission type: flag or integer (default: `flag`) |
| `-i`, `--interface-group=<value>` | Permission interface group ID |
| `-o`, `--order=<value>` | Display order (default: `1`) |
| `--depends-on=<value>` | Permission ID this permission depends on |
| `--create-interface-group` | Create the interface group if missing |
| `--interface-group-title=<value>` | Title for a created interface group |
| `--interface-group-order=<value>` | Order for a created interface group (default: `1`) |
| `--interface-group-moderator` | Create a moderator interface group |

**Read more:** [Add a permission](../../guides/options-and-permissions/add-a-permission.md)

## `xf-make:permission-interface-group` {#xf-make-permission-interface-group}

Create a permission interface group

```bash
php cmd.php xf-make:permission-interface-group [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Interface group ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Group title |
| `-o`, `--order=<value>` | Display order (default: `1`) |
| `--moderator` | Mark as a moderator permission group |

**Read more:** [Add a permission interface group](../../guides/options-and-permissions/add-a-permission-interface-group.md)

## `xf-make:phrase` {#xf-make-phrase}

Create a phrase in the master language

```bash
php cmd.php xf-make:phrase [options] <title>
```

| Argument or option | Description |
| --- | --- |
| `<title>` | The phrase title (e.g. "`my_addon_welcome`" or "`my_group.welcome_message`") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--text=<value>` | The phrase text content |
| `--text-file=<value>` | Read phrase text from a file |
| `--global-cache` | Mark the phrase as globally cached |

**Read more:** [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md), [Ship a phrase](../../guides/templates/add-a-phrase.md)

## `xf-make:repository` {#xf-make-repository}

Create a new repository class

```bash
php cmd.php xf-make:repository [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the repository (e.g. "`Demo/Thing:RepositoryName`" or "RepositoryName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |

**Read more:** [Create a repository](../../guides/data/create-a-repository.md)

## `xf-make:route` {#xf-make-route}

Create a route and optionally its controller

```bash
php cmd.php xf-make:route [options] <prefix>
```

| Argument or option | Description |
| --- | --- |
| `<prefix>` | Route prefix (e.g. "articles" or "Demo/Blog:articles") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--type=<value>` | Route type: public, admin, or api (default: `public`) |
| `-s`, `--sub-name=<value>` | Sub-route name |
| `--format=<value>` | URL format pattern (e.g. "`:int<article_id>/`") |
| `-c`, `--controller=<value>` | Controller class name (relative to type namespace) |
| `--context=<value>` | Route context |
| `--action-prefix=<value>` | Action prefix |
| `--no-controller` | Skip controller creation |
| `--navigation-title=<value>` | Create a public or admin navigation entry with this title |
| `--navigation-id=<value>` | ID for the created navigation entry |
| `--navigation-parent=<value>` | Parent ID for the created navigation entry |
| `--admin-permission=<value>` | Admin permission asserted by an admin controller |
| `--admin-permission-title=<value>` | Title for a created admin permission |
| `--api-scope=<value>` | Base scope asserted by an API controller |
| `--api-scope-description=<value>` | Description for the created read API scope |
| `--force-related` | Overwrite existing related code and data artifacts |

**Read more:** [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md), [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:service` {#xf-make-service}

Create a new service class

```bash
php cmd.php xf-make:service [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | The name of the service (e.g. "`Demo/Thing:ServiceName`" or "ServiceName" with `--addon`) |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |

**Read more:** [Create a service](../../guides/data/create-a-service.md)

## `xf-make:stub-publish` {#xf-make-stub-publish}

Publish stub templates to an add-on for customization

```bash
php cmd.php xf-make:stub-publish [options] [<stub>]
```

| Argument or option | Description |
| --- | --- |
| `[<stub>]` | Specific stub to publish (e.g. "entity", "controller.pub") |
| `-a`, `--addon=<value>` | Target add-on ID |
| `--all` | Publish all stubs |
| `-f`, `--force` | Overwrite existing stubs |
| `-l`, `--list` | List available stubs and their placeholders |

**Read more:** [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:style-property` {#xf-make-style-property}

Create a style property definition

```bash
php cmd.php xf-make:style-property [options] <name>
```

| Argument or option | Description |
| --- | --- |
| `<name>` | Property name |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-g`, `--group=<value>` | Style property group |
| `--group-title=<value>` | Create a missing group with this title |
| `-t`, `--title=<value>` | Property title |
| `-d`, `--description=<value>` | Property description |
| `--type=<value>` | Property type: value or css (default: `value`) |
| `--value-type=<value>` | Value editor type (default: `string`) |
| `--value=<value>` | Default value |
| `--css-components=<value>` | Comma-separated CSS components |
| `-o`, `--order=<value>` | Display order (default: `0`) |
| `--variations` | Enable style variations |

**Read more:** [Ship a style property](../../guides/templates/add-a-style-property.md)

## `xf-make:style-property-group` {#xf-make-style-property-group}

Create a master style-property group

```bash
php cmd.php xf-make:style-property-group [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Style-property group name |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Group title |
| `-d`, `--description=<value>` | Group description |
| `-o`, `--order=<value>` | Display order (default: `0`) |

**Read more:** [Ship a style property](../../guides/templates/add-a-style-property.md)

## `xf-make:template` {#xf-make-template}

Create a template in the master style

```bash
php cmd.php xf-make:template [options] <title>
```

| Argument or option | Description |
| --- | --- |
| `<title>` | The template title (e.g. "`my_addon_page`" or "`widget_sidebar`") |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--type=<value>` | Template type: public, admin, email (default: `public`) |
| `-c`, `--content=<value>` | Template content (optional) |
| `--content-file=<value>` | Read template content from a file |

**Read more:** [Ship a template](../../guides/templates/add-a-template.md), [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)

## `xf-make:template-modification` {#xf-make-template-modification}

Create a template modification

```bash
php cmd.php xf-make:template-modification [options] <key>
```

| Argument or option | Description |
| --- | --- |
| `<key>` | Modification key |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--type=<value>` | Template type: public, admin, or email (default: `public`) |
| `--template=<value>` | Target template title |
| `-d`, `--description=<value>` | Modification description |
| `--action=<value>` | Action: `str_replace`, `preg_replace`, or callback (default: `str_replace`) |
| `--find=<value>` | Find expression |
| `--find-file=<value>` | Read the find expression from a file |
| `--replace=<value>` | Replacement text or callback |
| `--replace-file=<value>` | Read replacement text from a file |
| `-o`, `--order=<value>` | Execution order (default: `10`) |
| `--disabled` | Create the modification as disabled |

**Read more:** [Ship a template modification](../../guides/templates/modify-a-template.md)

## `xf-make:widget-definition` {#xf-make-widget-definition}

Create a widget definition

```bash
php cmd.php xf-make:widget-definition [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Definition ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-c`, `--class=<value>` | Widget class |
| `-t`, `--title=<value>` | Definition title |
| `-d`, `--description=<value>` | Definition description |

**Read more:** [Create a widget definition](../../guides/widgets/create-a-widget.md)

## `xf-make:widget-position` {#xf-make-widget-position}

Create a widget position

```bash
php cmd.php xf-make:widget-position [options] <id>
```

| Argument or option | Description |
| --- | --- |
| `<id>` | Widget position ID |
| `-a`, `--addon=<value>` | Add-on ID (not required if using `AddOn:Name` format) |
| `-f`, `--force` | Force operation even if target exists |
| `-t`, `--title=<value>` | Position title |
| `-d`, `--description=<value>` | Position description |
| `--inactive` | Create the position as inactive |

**Read more:** [Add a widget position](../../guides/widgets/add-a-widget-position.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Generate code with xf-make](../../guides/development-tools/generate-code-with-xf-make.md)
- [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md)
- [Ship a style property](../../guides/templates/add-a-style-property.md)
- [Extend a class](../../guides/extending/extend-a-class.md)
- [Development mode](../../concepts/add-ons/development-mode.md)
- [Use the command line tools](../../../manual/installing/command-line/use-the-command-line.md)
- [Development commands](./index.md)
