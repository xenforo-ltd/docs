---
title: Create a route filter
description: Change part of your board's page addresses, such as forums to community, or send visitors from an old address to the right page.
type: how-to
covers:
  - acp-task:XF:create-a-route-filter
  - acp-navigation:XF:routeFilters
  - route:XF:admin:route-filters
replaces:
  - /manual/configuration/route-filters
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A route is the part of a page's address that tells XenForo which page to show. In `https://example.com/threads/welcome.1/`, the route is `threads/welcome.1/`. A route filter replaces the start of a route with text you choose. Use one to translate or rename a word in your [board's](../../../concepts/board/index.md) addresses, to give a page a shorter address, or to redirect an old address. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- **Find the route.** Open the page on your board and copy the part of its address after your board's own address. Leave out `index.php?` if it's there.
- **Pick a replacement that nothing else uses.** If you choose a word that XenForo or an [add-on](../../../concepts/board/add-ons.md) already uses for its own pages, such as `threads` or `members`, those pages stop working. [Board URLs](../../../reference/board-urls/index.md) lists the words XenForo uses.

## Steps

### Change an address

1. In the admin control panel, go to **Setup > Navigation > Route filters**, then select **Add route filter**.

2. In **Find route**, enter XenForo's own route. In **Replace with**, enter what you want instead. For example:

   | To | Find route | Replace with |
   | --- | --- | --- |
   | Use "community" instead of "forums" | `forums/` | `community/` |
   | Shorten the address of a [page you created](../../forums-and-content/nodes/create-a-page.md) | `pages/our-team/` | `our-team/` |

3. Leave **Enabled** selected and **Incoming URL conversion only** clear, then select **Save**.

XenForo keeps the rest of the address, so the first example also changes `forums/news.2/` to `community/news.2/`. If several filters match, only the one with the longest matching text is used.

### Redirect an old address

Use this when a page's old address no longer works.

1. Go to **Setup > Navigation > Route filters**, then select **Add route filter**.
2. In **Find route**, enter the route of the page to send people to, such as `forums/news.2/`.
3. In **Replace with**, enter the old address without your board's address, such as `old-news/`. This way round is correct: the filter turns the old address back into XenForo's route.
4. Select **Incoming URL conversion only**, so that XenForo doesn't start using the old address in its own links.
5. Select **Save**.

An old address without `index.php?` reaches XenForo only if your web server has the rules from [Set up friendly URLs](../../../installing/server/set-up-friendly-urls.md). The first part of the address, before the first `/`, can't contain a period or a question mark, so this doesn't work for addresses such as `page.php?id=5`.

### Match addresses that vary

A wildcard stands for text that differs from page to page:

| Wildcard | Matches |
| --- | --- |
| `{name}` | Anything except `/` |
| `{name:digit}` | Only digits |
| `{name:string}` | Anything except `/` and `.` |

Choose your own `name` for each, and write it exactly the same way in both fields. For example, to put a [thread](../../../concepts/content/threads-and-posts.md)'s number before its title, change `threads/{title:string}.{id:digit}/` to `threads/{id:digit}-{title:string}/`. You can't use a wildcard before the first `/`.

## Check that it worked

- **A changed address:** open the board and go to a page that the filter covers, such as a [forum](../../../concepts/forums/index.md). Your version should be in the browser's address bar. The original address of a forum or thread now redirects to it.
- **A redirect:** open the old address. You should arrive at the right page.

Open a few other parts of the board too, such as a member's profile, to make sure that the filter didn't affect them.

When an option asks for a route, such as **Index page route** (an [advanced option](../../system/admin-control-panel/show-advanced-options.md)) in **Setup > Options > Basic options**, keep entering XenForo's own route, not your replacement.

## Undo the change

Clear the filter's toggle in the list to turn it off, or delete it. Links go back to XenForo's own addresses, and any that people saved or shared with your version stop working. To keep those working, edit the filter and select **Incoming URL conversion only** instead.

## Related

- [Set up friendly URLs](../../../installing/server/set-up-friendly-urls.md): remove `index.php?` from addresses
- [Friendly URLs return "not found"](../../../troubleshooting/access/friendly-urls-not-found.md)
- [Change your board's domain or folder](../../../installing/back-up-and-move/change-url.md)
- [Add or edit a navigation entry](../../appearance/navigation-and-widgets/add-a-navigation-entry.md): change the word shown in the menu, which a route filter doesn't do
