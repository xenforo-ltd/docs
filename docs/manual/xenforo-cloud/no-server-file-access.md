---
title: XenForo Cloud without server file access
description: XenForo Cloud has no FTP or server file access, so add-ons and style assets are uploaded through the admin control panel.
type: explanation
covers:
  - concept:XF:cloud-no-server-file-access
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo Cloud, XenForo's hosted service, doesn't give you direct access to the server your [board](../concepts/board/index.md) runs on. There's no FTP or SSH, the usual ways to copy files to a server or run commands on it. Administrators do those jobs in the [admin control panel](../running/system/admin-control-panel/index.md) instead, and XenForo looks after the server.

## Where to do each job instead

| Job | Where to do it on XenForo Cloud |
| --- | --- |
| Install or upgrade an [add-on](../concepts/board/add-ons.md) | Upload its ZIP file at **Add-ons > Add-ons**. See [Install an add-on on XenForo Cloud](../running/system/add-ons/install-on-xenforo-cloud.md). |
| Install a [style](../concepts/styles-and-languages/styles.md) (a design for the board) | [Import its file](../running/appearance/styles/import-a-style.md). A style in a ZIP file brings its images with it. |
| Change the logo or an image in a style | Upload the image from the style's settings. See [Change the logo and favicon](../running/appearance/styles/change-the-logo.md) and [Upload an image for a style](../running/appearance/styles/upload-a-style-image.md). |
| Add a smilie or [reaction](../concepts/content/reactions.md) image | Upload it when you [add the smilie](../running/forums-and-content/posting/add-a-smilie.md) or [create the reaction](../running/forums-and-content/posting/create-a-reaction.md). |
| Upload an image to use anywhere else, such as in a [template](../concepts/styles-and-languages/templates.md) | Use the [file manager](./files/index.md). |
| Change `robots.txt` or `ads.txt` | Edit it in the board's options. See [Customize robots.txt](./files/customize-robots-txt.md) and [Customize ads.txt](./files/customize-ads-txt.md). |
| Get a copy of the board's data | [Download a backup](./backups/download-a-backup.md). |

## What you can't do

- **Edit `config.php`.** This file holds settings such as the database login, and XenForo manages it on XenForo Cloud. The pages about it in this manual are for boards on their owner's server.
- **Run XenForo's command-line tools.** Some of their jobs, such as [rebuilding caches](../running/system/logs-and-maintenance/rebuild-caches.md), can also be done in the admin control panel.
- **Upload any type of file.** The file manager takes only images: GIF, JPEG, PNG, SVG and WebP. It doesn't take fonts, scripts or web pages.

## When instructions mention the server

Instructions for add-ons and styles are often written for boards on their owner's server:

- **"Upload the files to your server"**: upload the ZIP file in the admin control panel instead.
- **"Add this line to `config.php`" or "run this command"**: you can't do this on XenForo Cloud. Ask the developer whether there's another way before you buy or install the add-on.

If an add-on causes errors, [disable it](../running/system/add-ons/enable-or-disable-an-add-on.md) in the admin control panel. If the admin control panel doesn't open either, [contact support](../account/customer-area/contact-support.md), because the other way to turn off add-ons is in `config.php`.

## Related

- [The control panel on XenForo Cloud](./how-cloud-changes-the-admin-control-panel.md): other differences in the admin control panel
- [Add-on approval on XenForo Cloud](./add-on-approval.md)
- [XenForo Cloud and self-hosted XenForo](../get-started/cloud-or-self-hosted.md): if you need access to the server
