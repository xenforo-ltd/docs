---
title: Troubleshooting
description: Find the fix for problems with installing, upgrading, logging in, email, add-ons and board features.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

When something on your [board](../concepts/board/index.md) stops working or shows an error, find the page here that matches what you see. Each one describes a problem, then goes through its likely causes and how to fix them. Most fixes are for [administrators](../concepts/groups-and-permissions/administrators.md), the people who run the board, and some need access to its server. If you're a member and can't fix a problem yourself, tell your board's administrators what you see.

Some pages apply only to a self-hosted board, which runs on your own server, and say so at the top. If XenForo hosts your board, also look under [XenForo Cloud](#xenforo-cloud).

## Clues to the cause

The exact wording of an error message is the best clue, so copy it before you leave the page. Many of the pages below quote the message they fix. Most errors open under the heading "Oops! We ran into some problems.", so copy the message below the heading too: see ["Oops! We ran into some problems" appears](./errors/unexpected-error.md).

A message such as "An unexpected error occurred. Please try again later." doesn't say what went wrong. XenForo usually records the details in its server error log. To read it, go to **Logs > Errors > Server error log** in the [admin control panel](../running/system/admin-control-panel/index.md), the area where administrators manage the board. You need the **View logs** admin permission. [Review the server error log](../running/system/logs-and-maintenance/review-server-error-log.md) explains the entries.

The admin control panel's first page, the dashboard, also warns you about some problems, such as logged errors and scheduled jobs that haven't run. See [Read the admin control panel dashboard](../running/system/admin-control-panel/read-the-dashboard.md).

If the problem began after a change, such as an upgrade or a different setting, start with that change. [Add-ons](../concepts/board/add-ons.md), the packages that add features to XenForo, can cause problems anywhere on the board. To find out whether one is involved, you can [disable all add-ons at once](../running/system/add-ons/disable-all-add-ons.md), but their features stop working for everyone while they're off. If an add-on stops you opening the admin control panel, see [An add-on has broken the board](./add-ons/add-on-broke-the-board.md).

## Installing and upgrading

[Installation and upgrade problems](./installing-and-upgrading/index.md) covers the installer, the upgrader, and what can go wrong afterward.

While you install:

- [The installer can't find config.php](./installing-and-upgrading/config-not-found.md)
- [The installer says XenForo is already installed](./installing-and-upgrading/already-installed.md)
- [The installer says database tables already exist](./installing-and-upgrading/tables-already-exist.md)

While you upgrade:

- [The installer doesn't find the upgrade](./installing-and-upgrading/installer-offers-fresh-install.md)
- [The upgrader says files are incomplete](./installing-and-upgrading/uploaded-files-incomplete.md)
- [The upgrade stopped partway](./installing-and-upgrading/upgrade-stopped.md)
- [The site says it's being upgraded](./installing-and-upgrading/site-being-upgraded.md)
- [You don't have permission to upgrade](./installing-and-upgrading/no-upgrade-permission.md)
- [A one-click upgrade isn't possible](./installing-and-upgrading/one-click-upgrade-unavailable.md)
- [The upgrade check fails](./installing-and-upgrading/upgrade-check-fails.md)

After an upgrade or a server change:

- [Pages look broken after an upgrade](./installing-and-upgrading/pages-broken-after-upgrade.md)
- [The dashboard warns about an old config file](./installing-and-upgrading/old-config-file.md)
- [The server no longer meets requirements](./installing-and-upgrading/requirements-no-longer-met.md)
- [The file health check reports problems](./installing-and-upgrading/file-health-check-problems.md)

## Errors and a slow board

[Error messages and server problems](./errors/index.md) covers errors that can appear anywhere on the board, and the server behind it:

- ["Oops! We ran into some problems" appears](./errors/unexpected-error.md)
- [You see a database error](./errors/database-error.md)
- ["Server errors have been logged" appears](./errors/server-errors-logged.md)
- [PHP runs out of memory](./errors/out-of-memory.md)
- [The board is slow](./errors/board-is-slow.md)
- [A directory isn't writable](./errors/directory-not-writable.md)
- [Command line tools refuse to run](./errors/command-line-wrong-user.md)
- [Cache settings cause errors](./errors/cache-errors.md)
- [Scheduled jobs aren't running](./errors/jobs-not-running.md)
- [Rebuild jobs are waiting or stuck](./errors/rebuild-jobs-waiting.md)
- [Emoji can't be saved](./errors/emoji-not-saving.md)

## Logging in and reaching the board

[Login and access problems](./access/index.md) covers people who can't log in, can't open a page or can't reach the board:

- [You can't log in or stay logged in](./access/cannot-stay-logged-in.md)
- [An account is locked after failed logins](./access/account-locked.md)
- [Two-step verification locks out an admin](./access/admin-locked-out-two-step.md)
- [A member can't see a forum or thread](./access/member-cant-see-content.md)
- ["Security error occurred" when submitting a form](./access/security-error.md)
- [Visitors see that the board is closed](./access/board-closed.md)
- [The board redirects to the wrong address](./access/wrong-board-url.md)
- [Friendly URLs return "not found"](./access/friendly-urls-not-found.md)

## Email

[Email problems](./email/index.md) covers the email your board sends:

- [Email isn't sending](./email/email-not-sending.md)
- [Email goes to spam](./email/email-goes-to-spam.md)
- [Email to a member is bouncing](./email/email-bouncing.md)

## Add-ons

[Add-on problems](./add-ons/index.md) covers installing and running add-ons:

- [An add-on has broken the board](./add-ons/add-on-broke-the-board.md)
- [An add-on is stuck part-way](./add-ons/add-on-stuck.md)
- [An add-on archive won't install](./add-ons/archive-install-fails.md)

Some [official add-ons](../official-add-ons/index.md), the ones made by XenForo, have pages of their own:

- Media Gallery: [Your upload isn't showing yet](../official-add-ons/media-gallery/posting/upload-not-showing.md)
- Media Gallery: [Video or audio uploads aren't processed](../official-add-ons/media-gallery/running/video-uploads-fail.md)
- Enhanced Search: [Elasticsearch connection and indexing errors](../official-add-ons/enhanced-search/setup/connection-and-indexing-errors.md)
- Enhanced Search: [Your Elasticsearch version is too old](../official-add-ons/enhanced-search/setup/elasticsearch-version-too-old.md)
- Importers: [An import stops or fails](../official-add-ons/importers/import-fails.md)
- XenForo Redirects for vBulletin: [Old vBulletin links don't redirect](../official-add-ons/vbulletin-redirects/redirects-not-working.md)

## Posting, uploads, search and payments

[Feature problems](./features/index.md) covers one part of the board not working while the rest does:

- [Uploads fail or files are too large](./features/uploads-fail.md)
- [Images can't be processed](./features/images-not-processed.md)
- [Proxied images don't load](./features/proxied-images-not-loading.md): images from other sites appear broken
- [Link previews don't appear](./features/link-previews-missing.md)
- [Search returns missing or no results](./features/search-results-missing.md)
- [Push notifications can't be enabled](./features/push-notifications-cannot-enable.md)
- [Payments aren't upgrading accounts](./features/payments-not-processing.md)

Two more pages are for one person who can't do something others can:

- [You can't post or reply](../using/posting/cant-post-or-reply.md)
- [A moderation option is missing](../moderating/basics/moderator-tool-missing.md)

## XenForo Cloud

These pages are for boards on [XenForo Cloud](../xenforo-cloud/index.md), XenForo's hosted service:

- [An add-on upload is refused](../xenforo-cloud/add-on-upload-refused.md)
- [A backup can't be downloaded](../xenforo-cloud/backups/backup-download-unavailable.md)
- [The PHP information page shows a permission error](../xenforo-cloud/php-information-permission-error.md)

## Related

- [Get help with XenForo](../get-started/get-help.md): where to ask when none of these pages fixes the problem
- [Check logs and maintain the board](../running/system/logs-and-maintenance/index.md)
- [Back up your board](../installing/back-up-and-move/back-up.md): do this before a fix that changes files or data
