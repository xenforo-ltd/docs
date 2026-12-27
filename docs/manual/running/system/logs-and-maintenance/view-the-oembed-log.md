---
title: View the oEmbed log
description: See which embedded media XenForo has fetched from other websites, how often it was shown, and on which pages.
type: how-to
covers:
  - acp-task:XF:view-the-oembed-log
  - acp-navigation:XF:oEmbedLog
  - route:XF:admin:logs/oembed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Some websites, such as TikTok and Bluesky, tell XenForo how to show their content through oEmbed, a format one website uses to ask another for embed code. The oEmbed log lists each video, post or song that XenForo has asked about this way. Look here when [embedded media](../../../concepts/content/media-embeds.md) shows only as a link, or to find where something is embedded. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Only sites that use oEmbed are in the log. The ones that come with XenForo are Bluesky, Flickr, Reddit, SoundCloud, TikTok, Tumblr and X. YouTube, for example, doesn't use it.

## Steps

1. In the admin control panel, go to **Logs > Content > oEmbed log**. The media requested most recently comes first.
2. To narrow the list, choose a site in **Media provider is**. To see the most requested media first, set **Ordered by** to **Hits**. Then select **Go**.
3. Select an entry to open its details:
   - **Media** shows the embed itself, with the address of the original below it.
   - **Hits** is how many times a page on your board has asked for the embed successfully. A visitor's browser can reuse its own copy for up to a day, so the real number of views can be higher.
   - **Referrer** lists the pages on your board where it was shown, with the hits for each. The list appears only if **Log oEmbed request referrers for x days:**, an option in **Setup > Options > Logging options**, is on, as it is by default.

## Check that it worked

The entry tells you whether XenForo could get the embed. If its copy is missing or out of date, XenForo asks the other website again when you open the entry.

- **The embed appears under Media**: XenForo has the embed. Reload the page on your board where it was missing.
- **Only the address appears**: the other website didn't give a usable answer. Open the address. If the original is private or deleted, it can't be embedded. If it opens normally, the website may be refusing your server's requests, or be busy. Try the entry again later.

If there's no entry, no page has asked for that media yet, or its site doesn't use oEmbed.

You can't delete entries yourself. XenForo removes them 90 days after the last request, and referrers after 60 days. To change either, see [Logging options](../../../reference/options/logging.md).

## Related

- [Add a BB code media site](../../forums-and-content/posting/add-a-media-site.md): change a site's oEmbed settings, or turn the site off
- [Logs](../../../concepts/system/logs.md): the other logs, and how long each is kept
- [Media embedding options](../../../reference/options/media-embedding.md): how long XenForo keeps its copy of an embed
