---
title: Set up the XML sitemap
description: Choose what goes in the list of pages your board offers to search engines, tell them where it is, and rebuild it.
type: how-to
covers:
  - acp-task:XF:set-up-the-xml-sitemap
replaces:
  - /manual/configuration/sitemap
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An XML sitemap is a list of your board's pages, written for search engines such as Google to help them find your content. XenForo builds one and keeps it up to date without any setup. Use this page to choose what goes in it, tell search engines where it is, or rebuild it straight away. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The sitemap lists only what guests (visitors who aren't logged in) can view. It leaves out [threads](../../../concepts/content/threads-and-posts.md) and [forums](../../../concepts/forums/index.md) that you've [asked search engines not to index](./control-search-engine-indexing-for-a-forum.md).

## Before you start

- To rebuild the sitemap yourself, you also need the **Rebuild caches** admin permission.
- To add extra pages with the **Extra sitemap URLs** option, first [show advanced options](../../system/admin-control-panel/show-advanced-options.md). The option is hidden until you do.

## Steps

### Choose what goes in the sitemap

1. In the admin control panel, go to **Setup > Options > XML sitemap generation**.

2. Make sure **Automatically build sitemap** is selected. It's on by default, and XenForo then rebuilds the sitemap on Mondays, Wednesdays and Fridays at 05:37 UTC, or soon after.

3. Under **Included sitemap content**, clear anything you want to leave out. Everything is included by default:

   | Choice | Pages it adds |
   | --- | --- |
   | **Node** | [Forums, categories and pages](../../../concepts/forums/index.md) |
   | **Thread** | [Threads](../../../concepts/content/threads-and-posts.md) |
   | **User** | Member profiles |
   | **Tag** | The page for each [tag](../../forums-and-content/threads/turn-on-tagging.md) in use, if tagging is on |

   [Add-ons](../../../concepts/board/add-ons.md) can add their own, such as **Album** from XenForo Media Gallery.

4. To list other pages, enter their full addresses in **Extra sitemap URLs**, one on each line. Each must start with your **Board URL**, or XenForo leaves it out.

5. Select **Save**. The changes take effect the next time the sitemap is built.

Leave **Automatically submit sitemap to search engines**, an advanced option, off. Most search engines no longer support it.

### Tell search engines where it is

Your sitemap is at `<board-url>/sitemap.php`, with your board's address in place of `<board-url>`. Do either or both of these:

- Submit the address in the search engine's own tools for website owners. For Google, see [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Add the line `Sitemap: <board-url>/sitemap.php` to your website's `robots.txt`, a small text file that search engines and other crawlers read. It goes in the main folder of the website. If you don't have that file, create it as a plain text file.

:::note[XenForo Cloud]
XenForo Cloud's default `robots.txt` file already gives your sitemap's address, so you can skip the second method unless you've customized the file.
:::

A very large sitemap, such as one with more than 50,000 addresses, is split into several files. Search engines can reach those only if your web server has the rules from [Set up friendly URLs](../../../installing/server/set-up-friendly-urls.md).

### Turn on IndexNow

IndexNow tells the search engines that support it when a thread, post or other content that guests can view is added or changed. It works alongside the sitemap. [indexnow.org](https://www.indexnow.org) lists the search engines.

1. Go to **Setup > Options > Search engine optimization (SEO)**.
2. Select **Enable support for IndexNow**, then select **Save**. XenForo creates the key that IndexNow needs.

If you see "Friendly URLs must be enabled to use IndexNow." instead of a checkbox, [set up friendly URLs](../../../installing/server/set-up-friendly-urls.md) first.

### Rebuild the sitemap now

1. Go to **Tools > Data maintenance > Rebuild caches**.
2. Under **Rebuild sitemap**, select **Rebuild now**. Keep the page open until it says "Cache rebuilt successfully."

## Check that it worked

Open `<board-url>/sitemap.php`. You should see a list of your board's addresses, or of `sitemap-1.xml`, `sitemap-2.xml` and so on for a large board. "no sitemap" means that none has been built yet.

[The sitemap log](./view-the-sitemap-log.md) shows when it was last built and how many addresses it has.

## Undo the change

Change the options back, then rebuild the sitemap. Leaving something out of the sitemap doesn't remove it from search results: for that, see [Control indexing of a forum](./control-search-engine-indexing-for-a-forum.md) or [Keep member profiles out of search results](./index.md#keep-member-profiles-out-of-search-results).

## Related

- [View the sitemap log](./view-the-sitemap-log.md)
- [XML sitemap generation options](../../../reference/options/xml-sitemap-generation.md)
- [How cron entries run](../../../concepts/system/cron-entries.md): why a scheduled rebuild can be late
- [Customize robots.txt](../../../xenforo-cloud/files/customize-robots-txt.md): on XenForo Cloud
