---
title: Official add-ons
description: "The add-ons XenForo publishes: Media Gallery, Resource Manager, Enhanced Search, the importers, Amazon S3 and vBulletin redirects."
type: explanation
covers: []
replaces:
  - /manual/official-addons
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo publishes six [add-ons](../concepts/board/add-ons.md), packages of code that add features to a XenForo [board](../concepts/board/index.md). Three add features your members use. The other three help administrators bring in an old forum or store files somewhere else. A board works without any of them, so as an administrator you install only the ones you need.

## Features for your members

- [XenForo Media Gallery](./media-gallery/index.md): a place on the board for images, videos, audio and media from other sites. Members add them to categories you create, or to albums of their own.
- [XenForo Resource Manager](./resource-manager/index.md): a library of files, downloads and articles that members publish. Each resource has its own page, with updates and reviews, and it can have versions.
- [XenForo Enhanced Search](./enhanced-search/index.md): faster search with better results, mainly for larger boards. It can also show members similar threads. It uses Elasticsearch, a separate search program.

## Tools for administrators

- [XenForo Importers](./importers/index.md): copies members, [forums](../concepts/forums/index.md), [threads and posts](../concepts/content/threads-and-posts.md) from other forum software, such as phpBB or vBulletin, into XenForo. You can also use it to merge another XenForo board into yours.
- [XenForo Redirects for vBulletin](./vbulletin-redirects/index.md): for a board imported from vBulletin. It sends people who follow old vBulletin links to the same content in XenForo.
- [Amazon S3 SDK for XenForo](./amazon-s3/index.md): lets a self-hosted board keep avatars, [attachment thumbnails](../concepts/system/attachments-and-file-storage.md) and other public files in Amazon S3 or DigitalOcean Spaces, which are online file storage services, instead of on its own server. You set it up in [`config.php`](../installing/config/index.md), XenForo's settings file on the server.

If you're moving from other forum software, [plan the whole move](../installing/back-up-and-move/switch-from-other-software.md) before you install the importers.

## Get an official add-on

On a self-hosted board, Media Gallery, Resource Manager and Enhanced Search are extras that you [buy for your license](../account/licenses/buy-add-ons-and-extras.md). XenForo can then [download and install them for you](../running/system/add-ons/install-official-add-ons.md).

You don't buy the importers separately. [Download them](../account/licenses/download.md) with your XenForo license, then [install the add-on](../running/system/add-ons/install-an-add-on.md) yourself.

:::note[XenForo Cloud]
Every XenForo Cloud plan includes Media Gallery, Resource Manager and Enhanced Search, and [they're updated for you](../xenforo-cloud/software-xenforo-cloud-updates.md). If one isn't installed, look for it under **Installable add-ons** at **Add-ons > Add-ons** in the [admin control panel](../running/system/admin-control-panel/index.md).
:::

## Related

- [Install and manage add-ons](../running/system/add-ons/index.md): upgrade, turn off or remove an add-on
- [Find an add-on's options](../running/system/add-ons/find-an-add-ons-options.md)
