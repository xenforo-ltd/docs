---
title: Tag a thread
description: Add tags when you start a thread, or change them afterwards.
type: how-to
covers:
  - feature:XF:tags
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A tag is a keyword you add to a [thread](../../concepts/content/threads-and-posts.md), such as "recipes" or "windows". Selecting a tag lists everything on the board that has it, so tags help people find threads on the same subject in different [forums](../../concepts/forums/index.md). Members can tag the threads they start if their [user group](../../concepts/groups-and-permissions/user-groups.md) has the **Tag own thread** [permission](../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

## Before you start

- Tagging is off on a new board. An administrator has to [turn it on](../../running/forums-and-content/threads/turn-on-tagging.md).
- To make up a tag that nobody has used, you also need the **Create new content tag** permission. Registered members have it by default.
- To tag a thread someone else started, you need the **Tag any thread** or **Manage any tags** permission.

## Steps

### Add tags to a new thread

1. Go to the forum and [start a thread](./start-a-thread.md) with the **Post thread** button. The button can have another name, depending on the forum.
2. In the **Tags** box, below the message, start typing. By default, after three characters, XenForo suggests tags that already exist.
3. Select a suggestion, or type your own tag followed by a comma. A tag can be more than one word.
4. Repeat for each tag, then post the thread.

If the forum needs a minimum number of tags, the text under the box says how many.

### Change the tags on a thread

You can't do this while the thread is locked (closed to replies), unless you can lock and unlock it.

1. Open the thread.
2. Under its title, select the tag icon beside the list of tags. If the thread has no tags, the list says **None**. The **Edit tags** window opens.
3. Add tags as above. To remove one, select the cross on it.
4. Select **Save**.

Tags listed under **Uneditable tags** were added by someone else. You can remove those only if you have the right permission, such as **Manage tags by others in own thread** for a thread you started.

### If XenForo doesn't accept your tags

| Message | What to do |
| --- | --- |
| "You may not create new tags." | Replace the tags it names with ones from the suggestions. |
| "Some tags were not valid because they are too short, too long, or contain disallowed text." | Change the tags it names. By default, a new tag must have 3 to 50 characters. |
| "You may only apply 10 tags to this content." | Remove some of your tags. The number depends on the board's settings. |
| "This content may only have 20 tags in total." | The thread is full. Remove a tag before you add another. |

## Check that it worked

The tags appear under the thread's title, in lowercase. Select one to see everything else that has it.

## Undo the change

Open **Edit tags** again, remove the tags you added, and select **Save**.

## Related

- [Browse and search tags](../finding-content/browse-tags.md)
- [Edit your thread](./edit-your-thread.md)
- [Edit or remove tags on any thread](../../moderating/threads/edit-thread-tags.md): for moderators
