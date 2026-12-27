---
title: Merge tags
description: Combine a tag into another so content tagged with one is tagged with the other.
type: how-to
covers:
  - acp-task:XF:merge-tags
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Merging replaces one [tag](../../../using/posting/tag-a-thread.md) with another. Use it when members have used two keywords for the same subject, such as "photo" and "photos". Everything that has the first tag gets the second, and the first is deleted. This is a job for an administrator.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- You need the **Manage tags** [admin permission](../../../concepts/groups-and-permissions/administrators.md).
- Decide which tag to keep. It must already exist: if it doesn't, [rename the tag](./manage-tags.md#rename-a-tag) instead of merging.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Content > Tags**.

2. Find the tag you want to get rid of, and select **Merge** in its row. It's shown as the **Source tag**.

3. In **Target tag**, enter the tag you want to keep.

   :::danger
   Merging deletes the source tag. XenForo keeps no record of which items had it, so this can't be undone.
   :::

4. Check that the two tags are the right way round, then select **Merge**, and wait while XenForo updates the content.

An item that already had both tags keeps the one you chose. Links to the deleted tag's page stop working.

Members who can create tags can make the old one again. To prevent that, add it to **Disallowed words in tags** when you [configure tagging](./turn-on-tagging.md). That also blocks longer tags that contain the word.

## Check that it worked

In the list at **Content > Tags**, the source tag is gone. Select **View** beside the tag you kept: the items that had the source tag are now listed there.

## Undo the change

You can't separate merged tags. You can [add the old tag again](./manage-tags.md#add-a-tag), but you have to put it back on each item yourself.

## Related

- [Add, edit or delete tags](./manage-tags.md)
- [Turn on and configure tagging](./turn-on-tagging.md)
- [Edit or remove tags on any thread](../../../moderating/threads/edit-thread-tags.md): for moderators
