---
title: Forum and content URLs
description: The URLs of the board's forum, thread, search and other content pages.
type: reference
covers:
  - route:XF:public:attachments
  - route:XF:public:categories
  - route:XF:public:edit-history
  - route:XF:public:editor
  - route:XF:public:featured
  - route:XF:public:find-new
  - route:XF:public:find-threads
  - route:XF:public:forums
  - route:XF:public:forums/new-posts
  - route:XF:public:goto
  - route:XF:public:help
  - route:XF:public:index
  - route:XF:public:inline-mod
  - route:XF:public:link-forums
  - route:XF:public:misc
  - route:XF:public:pages
  - route:XF:public:posts
  - route:XF:public:recent-activity
  - route:XF:public:reports
  - route:XF:public:search
  - route:XF:public:search-forums
  - route:XF:public:spam-cleaner
  - route:XF:public:sw
  - route:XF:public:tags
  - route:XF:public:threads
  - route:XF:public:threads/post
  - route:XF:public:whats-new
  - route:XF:public:whats-new/posts
  - route:XF:public:whats-new/profile-posts
  - route:XFMG:public:media/album-comments
  - route:XFMG:public:media/album-ratings
  - route:XFMG:public:media/albums/dialog
  - route:XFMG:public:media/media-comments
  - route:XFMG:public:media/media-ratings
replaces: []
verified: ""
sidebar_position: 3
---

These are routes of the public side of your board, for administrators who write route filters, menu links or redirects. The URLs start from your board's own URL. Replace each part in angle brackets with the value it names, such as the title or ID of a thread. Without [friendly URLs](../../installing/server/set-up-friendly-urls.md), `index.php?` comes before the route, and XenForo leaves titles out when [Include content title in URLs](../options/basic.md#includeTitleInUrls) is off.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## XenForo

| Route | URL |
| --- | --- |
| `attachments` | `attachments/<filename>.<attachment_id>/` |
| `categories` | `categories/<node_name>/` or `categories/<title>.<node_id>/` |
| `edit-history` | `edit-history/<edit_history_id>/` |
| `editor` | `editor/` |
| `featured` | `featured/` |
| `find-new` | `find-new/<path>` |
| `find-threads` | `find-threads/` |
| `forums` | `forums/<node_name>/` or `forums/<title>.<node_id>/` |
| `forums/new-posts` | `forums/-/new-posts` |
| `goto` | `goto/` |
| `help` | `help/<page_name>/` |
| `index` | `index/` |
| `inline-mod` | `inline-mod/` |
| `link-forums` | `link-forums/<node_name>/` or `link-forums/<title>.<node_id>/` |
| `misc` | `misc/` |
| `pages` | `pages/<node_name>/` |
| `posts` | `posts/<post_id>/` |
| `recent-activity` | `recent-activity/` |
| `reports` | `reports/<report_id>/` |
| `search` | `search/<search_id>/` |
| `search-forums` | `search-forums/<node_name>/` or `search-forums/<title>.<node_id>/` |
| `spam-cleaner` | `spam-cleaner/<username>.<user_id>/` |
| `sw` | `sw/` |
| `tags` | `tags/<tag_url>/` |
| `threads` | `threads/<title>.<thread_id>/` |
| `threads/post` | `threads/<title>.<thread_id>/post-<post_id>` |
| `whats-new` | `whats-new/` |
| `whats-new/posts` | `whats-new/posts/<find_new_id>/` |
| `whats-new/profile-posts` | `whats-new/profile-posts/<find_new_id>/` |

## Media Gallery

| Route | URL |
| --- | --- |
| `media/album-comments` | `media/album-comments/<title>.<album_id>/` |
| `media/album-ratings` | `media/album-ratings/<title>.<album_id>/` |
| `media/albums/dialog` | `media/albums/dialog/` |
| `media/media-comments` | `media/media-comments/<title>.<media_id>/` |
| `media/media-ratings` | `media/media-ratings/<title>.<media_id>/` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md)
- [Board URLs](./index.md)
