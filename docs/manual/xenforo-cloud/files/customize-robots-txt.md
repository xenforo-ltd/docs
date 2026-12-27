---
title: Customize robots.txt
description: Change which parts of your XenForo Cloud board search engines and other crawlers are asked to leave alone.
type: how-to
covers:
  - acp-task:XF:cloud-edit-robots-txt
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

`robots.txt` is a small text file that asks crawlers, the programs that search engines and other services use to read websites, to stay away from parts of your board. XenForo Cloud provides one for you. Change it to turn away another crawler, or to let one in that the default turns away. You need to be an administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

The default file:

- asks seven crawlers, such as `SemrushBot`, to stay away from the whole board
- asks all others to stay out of some areas, such as the search, login and account pages, and lets them read the rest
- gives the address of your board's [sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md), the list of pages that helps search engines find your content.

`robots.txt` is a request, not a lock. To keep people out of part of the board, use [permissions](../../concepts/groups-and-permissions/node-permissions.md).

## Before you start

- [Show advanced options](../../running/system/admin-control-panel/show-advanced-options.md). The option is hidden until you do.
- Read [Google's introduction to robots.txt](https://developers.google.com/search/docs/advanced/robots/intro) if you haven't written one before. A wrong rule can take your board out of search results.

## Steps

1. In the admin control panel, go to **Setup > Options > Basic options** and find **Customize robots.txt**.

2. Select **Use custom robots.txt**. The box below holds the current contents, so you start from the default file.

3. Edit the contents. For example, to ask a crawler that calls itself `ExampleBot` to stay away from the whole board, add these lines at the top, followed by an empty line:

   ```text
   User-agent: ExampleBot
   Disallow: /
   ```

   To let in a crawler that the default turns away, delete its `User-agent:` line. The rules for all other crawlers then apply to it.

   Keep the line `Sitemap: {sitemap_url}`. XenForo replaces `{sitemap_url}` with your sitemap's address.

4. Select **Save**.

## Check that it worked

Open `<board-url>/robots.txt` in your browser, with your board's address in place of `<board-url>`. You should see your version, with the full sitemap address on the `Sitemap:` line.

A crawler follows the new rules only after it reads the file again, so its visits may not change at once.

## Undo the change

Copy your version somewhere safe if you might want it again, because this step discards it. Then go back to the option, select **Use default robots.txt**, and select **Save**.

## Related

- [Control indexing of a forum](../../running/communication-and-seo/search-engines/control-search-engine-indexing-for-a-forum.md): keep one forum out of search results
- [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)
- [Customize ads.txt](./customize-ads-txt.md)
