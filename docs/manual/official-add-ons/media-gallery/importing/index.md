---
title: Media Gallery imports
description: Bring media and albums into the Media Gallery from another gallery or forum software.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A gallery import copies the albums, pictures and comments of an older gallery into the [XenForo Media Gallery](../index.md), an [add-on](../../../concepts/board/add-ons.md) that gives your [board](../../../concepts/board/index.md) a place for images, video and audio. It's for administrators who have moved a forum to XenForo, or are merging two boards, and want its gallery too. The importers are part of the Media Gallery and need the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan a gallery import.
:::

## Galleries you can import

| Your old gallery | Guide |
| --- | --- |
| XenForo Media Gallery 2.0, 2.1, 2.2 or 2.3 on another board | [Import from another Media Gallery](./import-from-xenforo-media-gallery.md) |
| Invision Community Gallery 4.x | [Import from Invision Community Gallery](./import-from-invision-gallery.md) |
| Photopost Pro 8.x | [Import from Photopost Pro](./import-from-photopost-pro.md) |
| Photopost vBGallery, the gallery add-on for vBulletin | [Import from Photopost vBGallery](./import-from-vbgallery.md) |
| The albums built into vBulletin 3.8 or 4.2 | [Import vBulletin albums](./import-vbulletin-albums.md) |

## Members come first

A gallery import doesn't create members. It needs to know which member on your board each old account became, so you import the old forum first, using the [XenForo Importers](../../importers/index.md) add-on. That import leaves behind an [import log table](../../importers/import-log-table.md), a list of old and new ID numbers, and you give its name to the gallery import. The exception is a [Photopost Pro](./import-from-photopost-pro.md) gallery that used this board's own accounts, which needs no forum import.

XenForo runs one import at a time. Finish and [finalize](../../importers/finalize-an-import.md) the forum import before you start the gallery.

## What happens to the files

The importer reads the old database and copies each file from the old gallery's folders, so your board's server must be able to reach both. A file it can't find or read is left out without an error message. So is a file type the importer doesn't accept. That's why each guide ends by comparing the totals with the old gallery.

## What happens to your existing gallery

You can import into a gallery that already has content. The imported [categories](../concepts/categories.md) and [albums](../concepts/albums.md) are added beside your own, with new ID numbers. The old ID numbers can be kept only when your gallery is empty, and keeping them deletes **Example category**, the one the Media Gallery is installed with. See [Keeping content IDs during an import](../../importers/content-ids.md).

Two settings on your board decide who sees the result:

- **Category permissions** are copied only from another XenForo Media Gallery. From other software, a category that was private can become visible to everyone who can view your gallery. [Close the board](../../../running/system/logs-and-maintenance/close-the-board.md) while you import, then [set the permissions of each category](../running/set-category-permissions.md).
- **Personal albums**, the ones outside any category, are hidden while the **Allow personal albums** option is off. See [Turn on personal albums](../running/turn-on-personal-albums.md).

## Related

- [Prepare for an import](../../importers/prepare-for-an-import.md)
- [Import requirements](../../importers/import-requirements.md)
- [An import stops or fails](../../importers/import-fails.md)
- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move
