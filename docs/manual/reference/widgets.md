---
title: Widget definitions
description: The widget definitions XenForo includes, and what a widget of each kind shows.
type: reference
covers:
  - widget:XF:birthdays
  - widget:XF:featured_content
  - widget:XF:find_member
  - widget:XF:forum_statistics
  - widget:XF:html
  - widget:XF:member_stat
  - widget:XF:members_online
  - widget:XF:new_posts
  - widget:XF:new_profile_posts
  - widget:XF:new_threads
  - widget:XF:newest_members
  - widget:XF:online_statistics
  - widget:XF:php_callback
  - widget:XF:search_forum
  - widget:XF:share_page
  - widget:XF:thread_poll
  - widget:XF:thread_statistics
  - widget:XF:trending_content
  - widget:XF:visitor_panel
replaces: []
verified: ""
sidebar_position: 7
---

A widget definition is a kind of [widget](../concepts/board/widgets.md) you can add to your board. These are the ones XenForo includes. Administrators choose one when they add a widget in the admin control panel at **Appearance > Widgets**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Widget | Description | Definition ID | Read more |
| --- | --- | --- | --- |
| Today's birthdays | A block containing a heap of avatars of users whose birthday is today. | `birthdays` | |
| Featured content | Displays featured content. | `featured_content` | [Browse featured content](../using/finding-content/featured-content.md), [Add a featured content handler](../../devs/guides/discovery/add-a-featured-content-handler.md) |
| Find member | Adds an auto complete block to the page which allows you to find a member's profile by their username. | `find_member` | [Browse the members list](../using/profiles/members-list.md) |
| Forum statistics | Displays a block which shows the forum's current statistics on things like total discussions, messages and members. | `forum_statistics` | |
| HTML | Widget that lets you add custom HTML. This widget supports XenForo template syntax. | `html` | [Set up a widget](../running/appearance/navigation-and-widgets/set-up-a-widget.md) |
| Member stat | Displays the list of users from the specified member stat cache. | `member_stat` | [Create a member statistic](../running/members/profiles-and-trophies/create-a-member-statistic.md) |
| Members online | Displays a summary of the number of online users, guests and robots, plus a summary of online members and people you follow. | `members_online` | [Widgets and widget positions](../concepts/board/widgets.md), [See who is online](../using/profiles/whos-online.md) |
| New posts | Displays a block containing a list of X threads which have most recently been posted in. | `new_posts` | [Widgets and widget positions](../concepts/board/widgets.md), [Set up a widget](../running/appearance/navigation-and-widgets/set-up-a-widget.md) |
| New profile posts | Displays a block containing a list of X recent profile posts. | `new_profile_posts` | |
| New threads | Displays a block containing a list of X threads which have most recently been created. | `new_threads` | |
| Newest members | A block containing a heap of avatars of users who have recently registered. | `newest_members` | [Browse the members list](../using/profiles/members-list.md) |
| Online statistics | Displays a block of statistics with a break down of the current visitors on the forum and whether they are registered, guests, or robots. | `online_statistics` | [See who is online](../using/profiles/whos-online.md) |
| PHP callback | Allows you to render the contents of a widget using a PHP callback. The callback should return the `\XF\Widget\WidgetRenderer` object, set up with the template name and params necessary to render the widget. | `php_callback` | |
| Search forum | Displays a block containing a list of X threads from a search forum. | `search_forum` | [Browse a search forum](../using/forums/search-forums.md), [Create a search forum](../running/forums-and-content/nodes/create-a-search-forum.md) |
| Share this page | Adds a set of sharing buttons into a block to allow the current page to be shared across social media. | `share_page` | [Share a thread or post](../using/posting/share-content.md) |
| Thread poll | Displays the specified poll in a widget. | `thread_poll` | [Vote in a poll](../using/posting/vote-in-a-poll.md) |
| Thread statistics | Displays a block showing the current statistics for the specified thread including views, attachments, dates etc. | `thread_statistics` | |
| Trending content | Displays trending content, calculated from metrics recorded in the content activity log. | `trending_content` | [Add a trending content handler](../../devs/guides/discovery/add-a-trending-content-handler.md), [Browse trending content](../using/finding-content/trending-content.md) |
| Visitor panel | Displays the visitor's avatar and basic information to the visitor about themselves. | `visitor_panel` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up a widget](../running/appearance/navigation-and-widgets/set-up-a-widget.md)
- [Browse the members list](../using/profiles/members-list.md)
- [See who is online](../using/profiles/whos-online.md)
- [Widgets and widget positions](../concepts/board/widgets.md)
- [Create a search forum](../running/forums-and-content/nodes/create-a-search-forum.md)
- [Feature new threads automatically](../running/forums-and-content/nodes/feature-new-threads-automatically.md)
- [Reference](./index.md)
