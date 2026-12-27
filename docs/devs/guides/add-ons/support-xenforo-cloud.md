---
title: Make an add-on work on XenForo Cloud
description: Build an add-on that customers can install by upload and run without access to files, config.php or the command line.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

[XenForo Cloud](../../../manual/get-started/cloud-or-self-hosted.md) customers can install third-party [add-ons](../../../manual/concepts/board/add-ons.md), but they work only in the admin control panel. They can't change code files on the server, edit `src/config.php` or run commands. As an add-on developer, check your add-on against this page if any of your customers use XenForo Cloud.

## Before you start

- [Build a release](./build-a-release.md) of the add-on. XenForo Cloud customers install the ZIP file as it is.
- Set up a self-hosted test board that [allows installs from archives](../../../manual/running/system/add-ons/allow-add-on-archive-installs.md), so you can install the way they do.

## Steps

1. Build the ZIP file with `xf-addon:build-release`, and offer that file for download. The customer uploads it at **Add-ons > Add-ons** with **Install/upgrade from archive**, so it must hold one add-on, in `upload/src/addons/<add-on ID>`. Don't put it inside another ZIP file.
2. Replace every setting that you ask people to add to `config.php` with an [option](../options-and-permissions/add-an-option.md).
3. Replace every command that you ask people to run:
   - For work at install or upgrade time, use a [Setup class](./write-a-setup-class.md), split into batches if it's slow.
   - For work that an administrator starts, [add a rebuild job](../jobs-and-commands/add-a-rebuild-job.md) to **Tools > Data maintenance > Rebuild caches**.
   - For regular work, [add a cron entry](../jobs-and-commands/add-a-cron-entry.md).
4. Put everything the add-on needs in the ZIP file, including its [Composer packages](./bundle-composer-dependencies.md). Customers can't add code files another way or run Composer.
5. Read and write files through [XenForo's file system](../../concepts/data/file-system.md), with paths that start with `data://` or `internal-data://`. Don't write to the add-on's own folder or put together server file paths yourself.
6. [Declare the requirements](./declare-requirements.md) in `addon.json`: the XenForo and PHP versions, and each PHP extension you use. XenForo checks them before it installs the add-on.
7. Keep up with XenForo releases. XenForo Cloud boards are [updated for the customer](../../../manual/xenforo-cloud/software-xenforo-cloud-updates.md), so test your add-on with each new version.

## Check that it worked

On the test board, use only the admin control panel:

1. Upload the ZIP file with **Install/upgrade from archive**, and finish the install.
2. Set up the add-on and use each feature. If you have to open a file or a command line, a XenForo Cloud customer can't do that part.
3. Upload the next version the same way, and check that the upgrade finishes.

This shows that the add-on installs and works without server access. It doesn't run XenForo Cloud's own checks. XenForo Cloud checks each version that a customer uploads, and can allow it, hold it for XenForo to review, or refuse it. [Add-on approval on XenForo Cloud](../../../manual/xenforo-cloud/add-on-approval.md) describes what the customer sees. Following the steps above doesn't guarantee approval. If you have a question about a review of your add-on, [contact XenForo](https://xenforo.com/contact/).

## Related

- [Install an add-on on XenForo Cloud](../../../manual/running/system/add-ons/install-on-xenforo-cloud.md)
- [An add-on upload is refused](../../../manual/xenforo-cloud/add-on-upload-refused.md)
- [Working without server file access](../../../manual/xenforo-cloud/no-server-file-access.md)
- [Build an add-on release](./build-a-release.md)
