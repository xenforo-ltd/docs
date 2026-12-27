---
title: Choose the board's index page
description: "Choose what visitors see first when they open your board: the forum list, new posts, or another page such as one you wrote yourself."
type: how-to
covers:
  - acp-task:XF:choose-the-index-page
replaces:
  - /manual/configuration/index-page
  - /manual/configuration/options-list/index-page
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The index page is what people see when they open your [board](../../../concepts/board/index.md)'s own address, such as `https://example.com/community/`. On a new board, it's the list of [forums](../../../concepts/forums/index.md). An administrator can show the newest posts there instead, or another page, such as a welcome page. You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- To use a page of your own, [create the page](../../forums-and-content/nodes/create-a-page.md) first.
- Choose a page that guests are allowed to see. Otherwise, people who aren't logged in see only a login form when they open the board.

## Steps

### Show new posts

1. In the [admin control panel](../admin-control-panel/index.md), go to **Setup > Options > Basic options**.
2. In **Forums default page**, select **New posts**.
3. Select **Save**.

The **Forums** tab now opens the new posts too. The forum list is still there, as **Forum list** under that tab.

### Show another page

1. On your board, open the page you want to use, and find its route: the part of the address after the board's own address, without `index.php?`. For example, in `https://example.com/community/pages/welcome/`, it's `pages/welcome/`.

2. In the admin control panel, go to **Setup > Options > Basic options**.

3. Find **Index page route**. If it isn't there, [show advanced options](../admin-control-panel/show-advanced-options.md).

4. Enter the route, with the `/` at the end:

   | To show | Enter |
   | --- | --- |
   | The forum list, or new posts if you chose them above | `forums/` |
   | The **What's new** page | `whats-new/` |
   | A page you created | `pages/welcome/`, with the page's own **URL portion** in place of `welcome` |
   | [XenForo Media Gallery](../../../official-add-ons/media-gallery/index.md) | `media/` |
   | [XenForo Resource Manager](../../../official-add-ons/resource-manager/index.md) | `resources/` |

   If you use a [route filter](../../communication-and-seo/search-engines/create-a-route-filter.md) to change the page's address, enter XenForo's original route, not your replacement.

5. Select **Save**.

The page's old address now redirects to the board's address. The forum list moves to `forums/`, and the **Forums** tab still opens it.

### Link the logo to your own website

If the board is part of a larger website, you can also send people back to that website's front page. On the same options page:

1. Enter the website's address in **Home page URL**. This adds a **Home** tab to the board.
2. Select **Link logo to home page URL** to make the logo open the website, or clear it to make the logo open the board's index page.
3. In **Root breadcrumb**, an advanced option, choose the first link in the breadcrumbs, the trail of links above the page's content that shows where you are. **Home** is your website, and **None** leaves it out.
4. Select **Save**.

## Check that it worked

Log out, or open a private browser window, and go to the board's own address. You should see the page you chose, as a guest does.

If you linked your own website, the **Home** tab should open it. Selecting the logo should open the website or the index page, whichever you chose.

If you see "The requested page could not be found.", the route is wrong. The admin control panel still works at `admin.php` in the board's address, so go back and correct **Index page route**.

## Undo the change

Set **Index page route** to `forums/` and **Forums default page** to **Forums**, then save.

If you changed the website link settings, put their earlier values back and save.

## Related

- [Set the board title and URL](./set-the-board-title-and-url.md)
- [Add or edit a navigation entry](../../appearance/navigation-and-widgets/add-a-navigation-entry.md): give a page its own tab
- [Set up a widget](../../appearance/navigation-and-widgets/set-up-a-widget.md): add blocks, such as new posts, beside the forum list
