---
title: Help search engines index the board
description: Decide what search engines can list from your board, help them find it, and change the addresses of its pages.
type: explanation
covers: []
replaces:
  - /manual/configuration/options-list/seo
  - /manual/configuration/seo
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A search engine such as Google visits your [board](../../../concepts/board/index.md), reads its pages and adds them to its index, the store it takes search results from. These pages are for administrators who want to control which of the board's pages can be listed, and help search engines find them. Whether a page appears in results, and how high, is up to the search engine.

## What search engines can read

A search engine sees your board as a guest does: a visitor who isn't logged in. If guests can't view a [forum](../../../concepts/forums/index.md), its [threads](../../../concepts/content/threads-and-posts.md) aren't available to search engines either. That's decided by [permissions](../../../concepts/groups-and-permissions/permissions.md).

If guests can view a forum but you don't want it in search results, ask search engines to leave it out. XenForo adds a `noindex` tag to the page, which people don't see but search engines look for.

- [Make a forum private](../../members/groups-and-permissions/make-a-forum-private.md): only the people you choose can read it
- [Control indexing of a forum](./control-search-engine-indexing-for-a-forum.md): anyone can read it, but search engines are asked not to list its threads
- [Control indexing of a thread](../../../moderating/threads/search-engine-indexing.md): the same, for a single thread

### Keep member profiles out of search results

XenForo has no option that adds `noindex` to member profiles. You can do one of these instead:

- **Stop guests viewing profiles.** Set **View member profiles** to **No** for the **Unregistered / Unconfirmed** group in its [permissions](../../members/groups-and-permissions/set-user-group-permissions.md). This hides profiles from search engines and from everyone who isn't logged in. XenForo also leaves them out of the sitemap.

- **Keep profiles public, and add the tag yourself.** [Edit the template](../../appearance/styles/templates/edit-a-template.md) `member_view` in each style, and add the line below at the top. Then clear **User** under [**Included sitemap content**](./set-up-the-xml-sitemap.md#choose-what-goes-in-the-sitemap).

  ```html
  <xf:head option="metaNoindex"><meta name="robots" content="noindex" /></xf:head>
  ```

Profiles that are already in search results stay there until the search engine visits them again.

### The robots.txt file

A `robots.txt` file asks search engines to stay out of parts of a website. XenForo doesn't come with one. If you host the board yourself, you can add your own to the main folder of your website.

:::note[XenForo Cloud]
XenForo Cloud provides a `robots.txt` file, which by default already includes your sitemap's address. You can [customize it](../../../xenforo-cloud/files/customize-robots-txt.md).
:::

## How search engines find your pages

XenForo builds an XML sitemap, a list of your board's public pages written for search engines, and updates it three times a week. You tell search engines where it is. You can also turn on IndexNow, which tells the search engines that support it each time something is posted or changed.

- [Set up the XML sitemap](./set-up-the-xml-sitemap.md): includes telling search engines about it, and IndexNow
- [View the sitemap log](./view-the-sitemap-log.md): check that the sitemap is being updated

## Page addresses

- [Set up friendly URLs](../../../installing/server/set-up-friendly-urls.md): remove `index.php?` from every address. This is for self-hosted boards.
- [Create a route filter](./create-a-route-filter.md): change a word in your addresses, such as `forums` to `community`, or redirect an old address

The option **Include content title in URLs**, on for a new board, puts titles in addresses, such as `/threads/my-thread.128/` instead of `/threads/128/`. It's in **Setup > Options > Search engine optimization (SEO)**.

## Related

- [Search engine optimization (SEO) options](../../../reference/options/search-engine-optimization.md)
- [Add Google Analytics](../integrations/add-google-analytics.md): measure visits to the board
- [Search and the search index](../../../concepts/system/search.md): the board's own search, which is separate
