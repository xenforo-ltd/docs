---
title: Media embedding options
description: The options under Setup > Options > Media embedding, with what each one controls.
type: reference
covers:
  - option:XF:allowExternalEmbed
  - option:XF:autoEmbedMedia
  - option:XF:messageMaxMedia
  - option:XF:oEmbedCacheRefresh
  - option:XF:oEmbedCacheTTL
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

These [options](../../concepts/board/options.md) are in the **Media embedding** group. Administrators change them in the admin control panel at **Setup > Options > Media embedding**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Auto-embed media links {#autoEmbedMedia}

Enable this option to have the system attempt to automatically embed media from URLs posted by visitors that point to registered media sites. If you choose to include a link to the content as well, the media embedding may be duplicated when the message is quoted.

- **Option ID:** `autoEmbedMedia`
- **Type:** One of: Do not auto-embed media links; Auto-embed media links; Auto-embed media, and add a link to the content within this BB code
- **Default:** Auto-embed media links
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Messages**
- **Read more:** [Add a BB code media site](../../running/forums-and-content/posting/add-a-media-site.md), [Embed media and links](../../using/editor/embed-media.md), [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md)

## Maximum media embeds per message {#messageMaxMedia}

Use 0 to disable this limit. Disabling the limit or setting it too high is not recommended, as numerous media embeds can cause browser performance problems.

- **Option ID:** `messageMaxMedia`
- **Type:** A whole number, 0 or more
- **Default:** 5
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Messages**

## oEmbed media cache lifetime {#oEmbedCacheTTL}

Enter the number of days for which fetched oEmbed data should be retained, before they are removed from your system. If the oEmbed data is re-requested after this time, it will automatically be fetched again. Use 0 to retain oEmbed data indefinitely.

- **Option ID:** `oEmbedCacheTTL`
- **Type:** A whole number, 0 or more, in days
- **Default:** 7 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## oEmbed media cache refresh {#oEmbedCacheRefresh}

If a value greater than 0 is entered, oEmbed data cached by the system will be refreshed after this many days have passed. If a value of 0 is entered, oEmbed data will only be updated when the cache entry expires.

- **Option ID:** `oEmbedCacheRefresh`
- **Type:** A whole number, 0 or more, in days
- **Default:** 0 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Allow external embedding of content {#allowExternalEmbed}

Content can be embedded via `embed.php` which allows guest-viewable content to be viewed externally. Uncheck this option to turn this off. This will also disable embed code in sharing options and the oEmbed endpoint.

- **Option ID:** `allowExternalEmbed`
- **Type:** On or off
- **Default:** Off
- **Also in:** **Setup > Options > Sharing**
- **Read more:** [Embed a post or thread from the board](../../using/editor/embed-board-content.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [oEmbed media log length](./logging.md#oEmbedLogLength)
- [Log oEmbed request referrers for x days:](./logging.md#oEmbedRequestReferrer)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Add a BB code media site](../../running/forums-and-content/posting/add-a-media-site.md)
- [Embed media and links](../../using/editor/embed-media.md)
- [Embed a post or thread from the board](../../using/editor/embed-board-content.md)
- [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
