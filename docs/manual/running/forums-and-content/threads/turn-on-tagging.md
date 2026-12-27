---
title: Turn on and configure tagging
description: Turn content tagging on, set limits on tags per item and their length, and control the tag cloud.
type: how-to
covers:
  - acp-task:XF:configure-tagging
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [tag](../../../using/posting/tag-a-thread.md) is a keyword that members add to a [thread](../../../concepts/content/threads-and-posts.md). Selecting a tag lists everything that has it, in any forum. Tagging is off until an administrator turns it on. The same option turns on tags for media items and resources, if your board has [XenForo Media Gallery](../../../official-add-ons/media-gallery/index.md) or [XenForo Resource Manager](../../../official-add-ons/resource-manager/index.md).

## Before you start

You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To change who can tag, you also need **Manage user groups**.

## Steps

### Turn tagging on and set the limits

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Setup > Options > Content tagging**.
2. Tick **Enable content tagging**.
3. Change any of the options in the table below, or leave them at their defaults.
4. Select **Save**.

| Option | What it controls | Default |
| --- | --- | --- |
| **Max content tags** | How many tags one thread or other item can have. 0 means no limit. | 20 |
| **Max content tags per user** | How many of those one member can add. 0 means no limit. | 10 |
| **Tag length limit** | The shortest and longest tag, in characters. 0 turns a limit off, but no tag can be longer than 100. | 3 to 50 |
| **Tag validation** | Words that tags can't contain, and a pattern (a regular expression) that tags must match | Empty |
| **Enable tag cloud with up to X tags:** | Whether the tag search page shows your most used tags, and how many | On, 100 |
| **Minimum tag cloud uses** | How often a tag must be used before it appears there | 1 |

**Tag validation** and **Minimum tag cloud uses** are hidden until you [show advanced options](../../system/admin-control-panel/show-advanced-options.md).

The length and validation limits apply only when a member creates a tag, so tags that already exist can still be used. Under **Tag validation**, **Disallowed words in tags** matches parts of words: "tar" also blocks "star". Tags can't contain your board's [censored words](../posting/censor-words.md) either.

### Choose who can tag

By default, members in the **Registered** user group can tag their own threads and create tags. To change that, [set the group's permissions](../../members/groups-and-permissions/set-user-group-permissions.md):

- **Tag own thread** and **Tag any thread** decide which threads they can add tags to.
- **Create new content tag** lets them make up tags. Without it, they can only use tags that exist, so you decide the list by [adding the tags yourself](./manage-tags.md).
- **Bypass user content tag limit** frees them from **Max content tags per user**.

To make members add tags when they start a thread in a forum, [edit the forum](../nodes/edit-a-node.md) and set **Minimum required tags**.

## Check that it worked

Start a thread as a member who can tag. The form has a **Tags** box. The board's search page also has a **Search tags** tab, with the tag cloud under **Popular tags** once some tags have been used.

## Undo the change

Clear **Enable content tagging** and select **Save**. Tags disappear from the board but aren't deleted. They come back if you turn tagging on again.

## Related

- [Add, edit or delete tags](./manage-tags.md)
- [Merge tags](./merge-tags.md)
- [Browse and search tags](../../../using/finding-content/browse-tags.md)
- [Edit or remove tags on any thread](../../../moderating/threads/edit-thread-tags.md): for moderators
- [Content tagging options](../../../reference/options/content-tagging.md)
