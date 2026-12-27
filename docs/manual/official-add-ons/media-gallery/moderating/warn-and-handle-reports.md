---
title: Handle reported gallery content
description: Review reports about media, albums and gallery comments, and warn the member who posted them.
type: how-to
covers:
  - mod-action:XFMG:warn-report-gallery
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

Members can [report](../using/report-media.md) media, [albums](../concepts/albums.md) and comments in the Media Gallery that may break the rules. The reports arrive with all the others in the [report center](../../../moderating/reports/index.md), for [moderators](../../../moderating/concepts/moderators.md) to deal with. You can also give the member a [warning](../../../moderating/warnings/index.md) for the content, whether or not anyone reported it. What you need depends on the gallery [permissions](../../../concepts/groups-and-permissions/permissions.md) listed below.

## Before you start

The permissions depend on the type of content. In a [category](../concepts/categories.md), they can differ from the rest of the gallery.

| Content | To see reports, either of | To warn |
| --- | --- | --- |
| Media | **Edit any media items** or **Delete any media items** | **Give warnings on media items** |
| Albums | **Edit any album** or **Delete any album** | **Give warnings on albums** |
| Comments | **Edit any comment** or **Delete any comment** | **Give warnings on comments** |

You can warn once for each item. You can't warn administrators or other moderators.

## Steps

### Handle a report

1. [Open the report](../../../moderating/reports/review-reports.md). For media, it shows the item itself. For an album, it shows only the description.
2. Select **Go to content** to see the original. If it's in a private album, you also need **Bypass album privacy (view all albums and contents)** to open it.
3. Deal with the content. You can [edit it](./edit-members-media.md), [delete it](./delete-and-restore-media.md), or warn the member as below.
4. Go back to the report and [resolve or reject it](../../../moderating/reports/resolve-a-report.md). Warning the member or deleting the content doesn't close it.

### Warn the member

1. Open the media item or album, or find the comment.
2. Select **Warn**. It's in the row of links below the item's title and description, or below the comment. On a phone, open the **•••** menu in the same row if you don't see it.
3. [Fill in the warning](../../../moderating/warnings/warn-for-content.md), as you would for a post.
4. Under **Content action**, choose what happens to the content:
   - **Do nothing** leaves it as it is.
   - **Delete the content** [hides it from members](../../../concepts/content/soft-and-permanent-deletion.md). Hiding an album hides everything in it, including media that other members added. You see this choice only if you have permission to delete the content.
   - **Post a public warning** shows your text to everyone who can see the content.
5. Select **Warn** at the bottom of the form.

## Check that it worked

**Warn** has changed to **View warning**, if you have the **View warning details** permission. A public warning is at the top of the page for a media item or album, and above the text for a comment. A report you resolved or rejected is under **Recently closed reports**.

## Undo the change

- [Delete the warning](../../../moderating/warnings/expire-or-delete-a-warning.md), which also removes a public warning.
- [Restore the media or album](./delete-and-restore-media.md) if you deleted it. Deleting the warning doesn't bring it back.
- Restore a comment you deleted with **Undelete comments**, as in [Moderate several gallery items at once](./moderate-several-items.md). Deleting the warning doesn't bring this back either.
- [Reopen the report](../../../moderating/reports/resolve-a-report.md).

## Related

- [Clean up gallery spam](./check-ips-and-clean-spam.md): when the member is a spammer
- [Send a message with a warning](../../../moderating/warnings/send-a-message-with-a-warning.md)
- [Edit members' gallery comments](./edit-gallery-comments.md)
