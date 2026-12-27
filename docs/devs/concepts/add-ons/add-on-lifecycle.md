---
title: The add-on lifecycle and versioning
description: How an add-on is installed, upgraded, rebuilt, disabled and uninstalled, and how version IDs and version strings drive upgrade steps.
type: explanation
covers:
  - concept:XF:addon-lifecycle
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An [add-on](../../../manual/concepts/board/add-ons.md)'s files do nothing until an administrator installs it. From then on, XenForo keeps a record of the add-on in the database, with its version and whether it's enabled. Each action, such as an upgrade, brings that record and the add-on's data into line with the files. As an add-on developer, you need to know what XenForo does itself, when your own code runs, and how the version number decides which of it runs.

Your code goes in the add-on's [Setup class](../../guides/add-ons/write-a-setup-class.md). The add-on's data means the records it ships in its [`_data` folder](./add-on-structure.md), such as [options](../../../manual/concepts/board/options.md), [templates](../systems/templates.md), [phrases](../systems/phrases.md), [permissions](../systems/permissions.md) and [routes](../architecture/routing.md). XenForo adds, updates and removes those for you.

## What each action does

| Action | Setup steps | Add-on's data | Setup method at the end |
| --- | --- | --- | --- |
| Install | Install steps | Imported | `postInstall()` |
| Upgrade | Upgrade steps for versions above the installed one | Imported | `postUpgrade()` |
| Rebuild | None | Imported | `postRebuild()` |
| Disable or enable | None | Stays in the database | `onActiveChange()` |
| Uninstall | Uninstall steps | Deleted | None |

A [rebuild](../../../manual/running/system/add-ons/rebuild-an-add-on.md) imports the data of the installed version again, to repair an add-on.

Before an install, upgrade or rebuild, XenForo checks the add-on's [requirements](../../guides/add-ons/declare-requirements.md), and its files if it has a `hashes.json`.

An import makes the database match the files. It adds what's new, updates what changed and deletes what the new version no longer has. It keeps the administrator's own choices, such as the value of an option and whether a cron entry is on.

Disabling deletes nothing. The add-on's [class extensions](../architecture/class-extensions.md), [code event listeners](../architecture/code-events.md), routes, navigation, [template modifications](../../../manual/concepts/styles-and-languages/template-modifications.md), permissions, widgets and cron entries stop working until it's enabled again. Its tables and settings stay. Upgrading a disabled add-on enables it.

Uninstalling leaves the add-on's files on the server, so the administrator can install it again. Your tables, and any columns you added to XenForo's tables, stay in the database unless your uninstall steps remove them.

## While an action is running

From the start of an install, upgrade, rebuild or uninstall until the data has been imported or deleted, XenForo switches off the add-on's class extensions and code event listeners. Its pages show "This area is temporarily unavailable while it is being upgraded. Please try again shortly." This keeps new code from running against old tables.

The consequence for you is that Setup steps can't depend on your own extensions, listeners or newly added data. In an upgrade step, for example, a column that your class extension adds to the `XF\Entity\User` entity isn't there. Use the database directly, or do the work in `postInstall()` or `postUpgrade()`, which run after the import.

If a step fails, the action stops there, and the add-on is marked **Action pending** in the list at **Add-ons > Add-ons** in the admin control panel. XenForo remembers the last install or upgrade step that finished, so running the action again continues with the next one.

Other add-ons can react to these actions with [code events](../../reference/code-events/add-ons-entities-and-users.md) such as `addon_post_install` and `addon_pre_uninstall`.

## Version IDs and version strings

`addon.json` has two versions:

- **`version_id`** is a whole number, and the only one XenForo compares. It offers an upgrade when the number in the file is higher than the installed one.
- **`version_string`** is what administrators see, such as `1.1.0 Beta 2`.

Raise `version_id` in every release, including betas. XenForo doesn't support going back to a lower number.

Any rising number works, but use XenForo's own pattern, `aabbccde`: major version, minor version, patch, stage and build. The stage is `1` for alpha, `3` for beta, `5` for release candidate and `7` for stable.

| Version ID | Version string |
| --- | --- |
| `1000010` | 1.0.0 Alpha |
| `1000032` | 1.0.0 Beta 2 |
| `1000051` | 1.0.0 Release Candidate 1 |
| `1000070` | 1.0.0 |
| `1010370` | 1.1.3 |

With this pattern, a stable release is always higher than its betas, and [`xf-addon:create` and `xf-addon:bump-version`](../../reference/commands/xf-addon.md) can work out the version string for you.

## How versions choose the upgrade steps

An upgrade step has a version ID in its name: `upgrade1010070Step1()`. When a board upgrades, XenForo runs every step whose number is higher than the installed version, lowest first. A board that goes straight from 1.0.0 to 1.2.0 therefore also runs the steps for 1.1.0.

Give each step the ID of the first release that contains it. If the change first ships in 1.1.0 Beta 1 (`1010031`), a step named for the final 1.1.0 (`1010070`) also runs when a board installs the beta, because XenForo doesn't check for steps above the new version. It then runs a second time on the upgrade to 1.1.0.

A new install runs no upgrade steps. The install steps must create the latest tables themselves.

On your development board, `xf-addon:bump-version` changes the version in the file and the database together. No upgrade is offered, and the upgrade steps don't run.

## Related

- [Write a Setup class](../../guides/add-ons/write-a-setup-class.md): the methods, with examples
- [Create and alter database tables](../../guides/add-ons/create-database-tables.md)
- [Build an add-on release](../../guides/add-ons/build-a-release.md)
- [Install and manage add-ons](../../../manual/running/system/add-ons/index.md): the same actions, as an administrator sees them
- [An add-on is stuck part-way](../../../manual/troubleshooting/add-ons/add-on-stuck.md)
