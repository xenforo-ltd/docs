---
title: Add, edit or delete tags
description: Create, rename or delete tags, and see how often each is used.
type: how-to
covers:
  - acp-task:XF:manage-tags
  - acp-navigation:XF:tags
  - route:XF:admin:tags
replaces:
  - /manual/content/attributes/tags
  - /manual/content/tags
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[Tags](../../../using/posting/tag-a-thread.md) are keywords on [threads](../../../concepts/content/threads-and-posts.md) and other content. Members usually create them as they post, so a board collects misspelled and unwanted ones. An administrator can see every tag and how much it's used, add tags for members to choose from, and rename or delete them. A change here applies to everything that has the tag. To change the tags on one thread, see [Edit or remove tags on any thread](../../../moderating/threads/edit-thread-tags.md).

## Before you start

- If you're going to delete tags, [back up your board](../../../installing/back-up-and-move/back-up.md) first. On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- You need the **Manage tags** [admin permission](../../../concepts/groups-and-permissions/administrators.md).
- [Turn on tagging](./turn-on-tagging.md), or members won't see any tags.

## Steps

### Find a tag

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Content > Tags**. **Total** is how many items have the tag, leaving out deleted ones and those waiting for approval. **Last used** is when it was last added to one.
2. To narrow the list, enter part of the tag in **Tag contains...** and select **Go**. To see the most used tags first, set **Ordered by:** to **Total**.
3. To see what has a tag, select **View** in its row.

### Add a tag

1. Go to **Content > Tags** and select **Add tag**.
2. In **Tag**, enter the tag. XenForo saves it in lowercase. The limits on members' tags don't apply here, except that a tag can't be longer than 100 characters.
3. Leave **URL version** empty. It's the tag's part of its web address, and XenForo makes it from the tag.
4. Leave **Permanent** ticked. Without it, XenForo deletes the tag when the last item that has it loses it.
5. Select **Save**. XenForo now suggests the tag to members as they type.

### Rename a tag

1. Go to **Content > Tags** and select the tag.
2. Change **Tag**. The address stays the same unless you also change **URL version**. If you do, links to the old address stop working.
3. Select **Save**, and wait while XenForo updates the content that has the tag.

If you see "Tags must be unique. The specified tag already exists.", [merge the two tags](./merge-tags.md) instead.

### Delete a tag

1. Go to **Content > Tags** and select the delete icon in the tag's row.

   :::danger
   Deleting a tag removes it from everything that has it. The threads and other items stay, but XenForo keeps no record of which ones had the tag. This can't be undone.
   :::

2. Select **Delete**, and wait while XenForo updates the content.

Members who can create tags can make the same one again. To prevent that, add it to **Disallowed words in tags** when you [configure tagging](./turn-on-tagging.md). That also blocks longer tags that contain the word.

## Check that it worked

The list at **Content > Tags** shows your change. Open a thread that had the tag: the tags under its title show the new name, or no longer include the deleted tag.

## Undo the change

Rename a tag back in the same way. If you deleted one, you can add it again, but you have to tag each item again too. The only way to get those back together is to restore a backup, which also loses everything posted since.

## Related

- [Merge tags](./merge-tags.md)
- [Turn on and configure tagging](./turn-on-tagging.md): who can create tags, and the limits
- [Browse and search tags](../../../using/finding-content/browse-tags.md)
