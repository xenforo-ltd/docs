---
title: Import vBulletin with vBulletin Blog
description: Bring vBulletin Blog entries, comments, tags and attachments into a XenForo forum, together with the rest of a vBulletin 3.7, 3.8 or 4 forum.
type: how-to
covers:
  - acp-task:XFI:vbulletin-blog
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

vBulletin Blog is an add-on that gives vBulletin members their own blogs. When you move a vBulletin 3.7, 3.8 or 4 forum that has it to XenForo, use the import on this page instead of the ordinary one. It copies the forum and the blogs together. An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

XenForo has no personal blogs, so every entry from every blog becomes a [thread](../../../concepts/content/threads-and-posts.md) in one forum that you choose. The entry's author starts the thread, and the comments are its replies. Tags and attachments come too, and blog moderators become moderators of that forum. The names and descriptions of the separate blogs aren't kept.

:::warning
Drafts are imported as ordinary, visible threads, and the import doesn't copy blog privacy settings. Everyone who can view the forum can read every entry that isn't deleted or awaiting approval. Keep that forum private, or the board closed, until you've checked them.
:::

## Before you start

- Follow **Before you start** in [Import from vBulletin 3](./import-from-vbulletin-3.md) or [Import from vBulletin 4](./import-from-vbulletin-4.md). It includes backing up your board.
- If vBulletin keeps blog attachments as files, that folder or a complete copy must be on your board's server too. Have its full path.
- Decide whether to [keep the old forum's content IDs](../content-ids.md). If you do, don't create a forum for the blogs, because adding one makes that option unavailable. XenForo creates it for you.
- If you don't keep the IDs, [create a forum](../../../running/forums-and-content/nodes/create-a-forum.md) for the blog entries, and [make it private](../../../running/members/groups-and-permissions/make-a-forum-private.md) for now.

## Steps

1. Follow steps 1 to 3 in [Import from vBulletin 3](./import-from-vbulletin-3.md) or [Import from vBulletin 4](./import-from-vbulletin-4.md), but at step 2, select **vBulletin 3.7, 3.8 with vBulletin Blog** or **vBulletin 4.x with vBulletin Blog**.
2. On the next page, under **Data to import**, leave **Users** and everything that starts with **Blog** selected. An entry is left out if its author isn't imported.
3. On the page of settings that follows, find **Parent node** under **Blogs**. A [node](../../../concepts/forums/index.md) is an entry in the forum list, such as a forum. Choose the forum you created. Check this one: another forum may already be selected. If you're keeping the old IDs, type a name for the forum instead.
4. If **Path to attachments directory** is shown again under **Blogs**, enter the full path of the folder with the blog attachments. For vBulletin 4 there can be two of these boxes. The first is for blog attachments left from vBulletin 3. The last is for vBulletin 4's own, which are in the same folder as the forum's attachments.
5. Set the other settings as step 5 for your version describes, then start and finalize the import as its steps 6 and 7 describe.

## Check that it worked

Do the checks for your version of vBulletin first. Then open the blog forum. If you kept the old IDs, it's in a category called **Imported content**, at the end of the forum list. Compare a few entries with the old blogs, including their comments and attachments.

Look for drafts and private entries that shouldn't be there. [Delete them](../../../moderating/threads/delete-threads.md) or [move them](../../../moderating/threads/move-threads.md) to a private forum. Then set the forum's permissions to let in the members who should see it.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The import only reads the old forum, so you can run it again.

## Related

- [Import smilies after a vBulletin import](./import-vbulletin-smilies.md)
- [Set up vBulletin redirects](../../vbulletin-redirects/set-up-redirects.md)
- [An import stops or fails](../import-fails.md)
