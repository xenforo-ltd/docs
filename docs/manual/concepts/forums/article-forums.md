---
title: Article forums
description: A forum type that shows threads as articles, with the first post emphasized and a different list layout, for news and blogs.
type: explanation
covers:
  - concept:XF:article-forums
replaces:
  - /manual/forums/articles
  - /manual/forums/types/available/articles
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An article forum is a [type of forum](./forum-types.md) where each [thread](../content/threads-and-posts.md) is an article: the first post is the article, and the replies are comments on it. It suits news, guides and blogs. An administrator creates the forum and chooses how it lists its articles. If only your staff should publish, [limit who can post threads in it](../../running/members/groups-and-permissions/let-only-some-groups-post.md); other members can still comment.

## How an article looks

The article is set apart from the comments, with details about its author below it. It stays above the comments on every page. From page two onward, a long article is collapsed, with a **Click to expand...** link to open it.

Articles can also be longer than other posts. The first post of an article can have three times the board's limits for message length, images and media embeds. Those limits are in the [message options](../../reference/options/message.md). Comments have the normal limits.

## Display styles

**Display style**, in the forum's settings, decides what visitors see when they open the forum:

| Display style | What the forum shows |
| --- | --- |
| **Standard** | The ordinary list of thread titles. This is the default. |
| **Preview** | A block for each article, with its cover image, title and opening text |
| **Expanded** | The articles themselves, one after another, like the front page of a blog |

With **Expanded**, **Article snippet length** sets how many characters of each article to show. It starts at 500, and 0 shows the whole article. With **Preview** or **Expanded**, you can also set a different number of articles per page.

Visitors need the **View thread content** [permission](../groups-and-permissions/permissions.md) to see the **Preview** or **Expanded** style. Anyone without it gets the standard list. These two styles also leave out [redirects](./thread-types.md#redirects), the entries left behind when a thread is moved elsewhere.

## Cover images

The cover image comes from the article itself, so there's no separate field for it. XenForo uses the first attached image that's placed in the text. If there isn't one, it uses the first image added to the text by its web address, and then any other attached image. An article with no images has no cover.

## Articles in other forums

You can also allow articles in a [discussion forum](./discussion-forums.md), next to other threads. An article looks the same there once it's open, but the display styles belong to article forums, so the forum lists it by title.

## Related

- [Create a forum](../../running/forums-and-content/nodes/create-a-forum.md)
- [Read and publish in an article forum](../../using/forums/article-forums.md)
- [Feature new threads automatically](../../running/forums-and-content/nodes/feature-new-threads-automatically.md): promote each article as it's published
