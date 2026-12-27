---
title: Create discussion threads automatically
description: Choose the forum and thread prefix used when a resource is posted.
type: how-to
covers:
  - acp-task:XFRM:link-category-to-forum
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[XenForo Resource Manager](../index.md) can start a [thread](../../../concepts/content/threads-and-posts.md) in one of your forums each time someone adds a resource, so that members have a place to ask questions about it. You choose the forum separately for each [resource category](../concepts/categories.md). You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the forum](../../../running/forums-and-content/nodes/create-a-forum.md), if you don't want to use one you already have. Its [forum type](../../../concepts/forums/forum-types.md) must be **General discussion**.
- Check who can view the forum. Only people who can view the thread see the link to it on the resource.
- If you want these threads to have a label before their titles, such as "Resource", [create a thread prefix](../../../running/forums-and-content/threads/create-a-thread-prefix.md) and make it available in the forum.

## Steps

1. In the admin control panel, go to **Resources > Resource categories**, then select the category.
2. In **Automatically create thread in forum**, choose the forum. Forums of other types are in the list, but you can't choose them.
3. If you want a prefix, choose it in **Automatically created thread prefix**. The list has the prefixes that are available in the forum you chose.
4. Select **Save**.

From now on, each new resource in the category gets a thread, started in its author's name. The author doesn't need permission to post in the forum. The first post has the resource's title, its tag line (the one-line summary) and a link to it. It also quotes the start of the description, except for a [fileless resource](../concepts/resource-types.md), one without a file. When the author posts an [update](../concepts/versions-and-updates.md), XenForo adds a reply about it.

### Change the text of the posts

The text of these posts comes from [phrases](../../../concepts/styles-and-languages/phrases.md), so you can reword it. This needs the **Manage languages and phrases** admin permission. [Customize the phrase](../../../running/appearance/languages/customize-a-phrase.md):

- `xfrm_resource_thread_create` is the first post of the thread.
- `xfrm_resource_thread_update` is the reply about an update.

Both contain [BB code](../../../reference/bb-codes.md), such as `[url]`. Names in braces, such as `{title}`, `{tag_line}` and `{snippet}` (the quoted description), are filled in by XenForo. You can move or remove them, but don't rename them. XenForo uses the language of the person who adds the resource or update, so change the phrase in each language your board offers. Posts that already exist keep their text.

### What the setting doesn't change

Choosing a forum affects only new resources in this category:

- Resources that were already in the category don't get a thread. A moderator can [link one to an existing thread](../moderating/change-the-discussion-thread.md).
- Threads that already exist stay in their forum if you choose a different one here.
- Categories inside this one aren't affected. Each has its own setting.

## Check that it worked

[Add a resource](../publishing/add-a-resource.md) to the category. Its page has a **Join the discussion** button and a **Discussion** tab. Select either one to open the thread, which is in the forum you chose, with the prefix before its title.

## Undo the change

Edit the category again, set **Automatically create thread in forum** to **(None)** and select **Save**. New resources no longer get a thread. Existing threads stay, and so do the replies that XenForo adds to them for updates.

## Related

- [Resource discussion threads](../concepts/discussion-threads.md): what happens to the thread when a resource is moved, updated or deleted
- [Resource Manager options](../reference/options.md): change the thread titles of paid and deleted resources
- [Discuss a resource in its thread](../using/discuss-a-resource.md): what members see
