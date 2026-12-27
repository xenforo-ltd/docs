---
title: Resource discussion threads
description: How a resource creates and links to a forum thread for discussion, and what happens when it is updated or deleted.
type: explanation
covers:
  - concept:XFRM:discussion-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [resource](../index.md) can have a [thread](../../../concepts/content/threads-and-posts.md) in one of your forums, where people ask questions and talk about it. XenForo starts the thread and keeps it in step with the resource. Administrators choose which [categories](./categories.md) have threads, and moderators need to know what happens to a thread when they rename, move or delete its resource.

## How a resource gets a thread

Each category of resources can name a [forum](../../../concepts/forums/index.md) for its threads. When someone adds a resource there, XenForo starts a thread in that forum in the author's name, even if the author can't normally post in it. The thread takes the resource's title. If the resource has a price, `[Paid]` is added after it, unless an administrator has changed the wording.

The first post links to the resource and quotes the start of its description. For a [resource without a file](./resource-types.md), such as an article, nothing is quoted.

A thread is started only when a resource is added. Choosing a forum for a category later doesn't create threads for the resources already in it. A moderator can [connect an existing thread](../moderating/change-the-discussion-thread.md) to a resource instead.

## How they link to each other

People who can view the thread see a **Discussion** tab and a **Join the discussion** button on the resource. The thread shows the resource's title and tabs at the top. Someone who can't view the forum sees no link to it.

Replies in the thread aren't [reviews](./reviews-and-ratings.md) and don't affect the rating.

## What happens when the resource changes

| Change to the resource | What happens to the thread |
| --- | --- |
| The author posts an [update](./versions-and-updates.md) | A post is added in the author's name, with the start of the update and a link to it |
| It's renamed, or gains or loses a price | The thread's title changes to match |
| It moves to a category that uses another forum | The thread moves to that forum |
| It moves to a category with no forum chosen | The thread is [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md) |
| It's deleted | By default, the thread is closed, `[Deleted]` is added to its title, and a post says that the resource is no longer available |
| It's restored | The thread is reopened, or restored if the thread was deleted, and gets its usual title back. The post about the deletion stays |

Administrators can change what deletion does at **Setup > Options > XenForo Resource Manager**: set **Resource deletion thread action**. The thread can be deleted, closed or left open, and the new title and the post are optional. The title doesn't change if a visible resource is permanently deleted.

The link works in one direction. Closing, moving or deleting the thread doesn't change the resource.

## Resources waiting for approval

If a new resource has to wait for [approval](./hidden-resources.md), so does its thread. With the default settings:

- The thread's title ends in `[Deleted]` during the wait. Nobody has deleted anything, and the title is corrected when the resource is approved.
- Approving the resource doesn't approve the thread. A moderator has to approve both.

An update that waits for approval also has a post in the thread that needs approving separately.

Unapproving a visible resource closes and renames its thread in the same way as deleting it, but doesn't add a post.

## Related

- [Create discussion threads automatically](../running/create-discussion-threads-automatically.md)
- [Change a resource's discussion thread](../moderating/change-the-discussion-thread.md): connect another thread, or disconnect the current one
- [Discuss a resource in its thread](../using/discuss-a-resource.md)
- [Resource Manager options](../reference/options.md)
