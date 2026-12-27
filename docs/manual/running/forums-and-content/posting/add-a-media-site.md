---
title: Add a BB code media site
description: Let members embed videos and other media from a website by pasting a link, using the site's embed HTML or oEmbed.
type: how-to
covers:
  - acp-task:XF:add-a-bb-code-media-site
  - acp-navigation:XF:bbCodeMediaSites
  - route:XF:admin:bb-code-media-sites
replaces:
  - /manual/content/bbcode-media-sites
  - /manual/content/embeds/bbcode-media-sites
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A BB code media site tells XenForo how to turn links to one website into [embedded media](../../../concepts/content/media-embeds.md), such as a video that plays inside a post. XenForo comes with 18, including YouTube, Vimeo and Spotify. Add your own when members share links to a site that isn't on the list. You need to be an administrator with the **Manage BB codes and smilies** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Look at **Content > BB code > BB code media sites** in the admin control panel. The site may already be there, but turned off. If it is, turn on the switch next to it instead of adding it again.
- Copy a few links to the site's media, and its embed code: the HTML that the site gives people to show its media on their own pages. Look for "Share" or "Embed" next to a video. If the site supports oEmbed, a way for one website to ask another for embed code, find its oEmbed details in the site's own documentation instead.
- To embed pasted links, the option **Auto-embed media links** must be on, as it is by default. It's at **Setup > Options > Media embedding**, and appears after you [show advanced options](../../system/admin-control-panel/show-advanced-options.md). See [Media embedding options](../../../reference/options/media-embedding.md).

## Steps

Describe the site first, then set up its embeds from its embed code or with oEmbed. The example site has videos at addresses such as `https://www.example.com/videos/12345`, where `12345` is the video's ID.

### Describe the site and its links

1. In the admin control panel, go to **Content > BB code > BB code media sites**, then select **Add BB code media site**.

2. Enter a **Media site ID**, such as `example`: up to 25 letters, numbers and underscores. You can't change it later.

3. Enter the **Site title** and **Site URL**. Members see them in the list of sites that the editor's **Media** button shows, unless you clear **Show this site on the list of 'supported' sites shown to visitors**.

4. In **Match URLs**, enter each form that the site's links take, one on each line, with `{$id}` in place of the ID. For the example site:

   ```text
   example.com/videos/{$id:digits}
   ```

   | Use | To match |
   | --- | --- |
   | `{$id}` | an ID of any kind, up to the next `/`, `?`, `&` or `#` |
   | `{$id:digits}` | an ID made only of numbers |
   | `{$id:alphanum}` | an ID made only of letters and numbers |
   | `*` | anything, for a part of the link that varies but isn't the ID |

### Use the site's embed code

1. In **Embed template**, paste the site's embed code and put `{$id}` in place of the ID. For most videos, wrap it in these two `div` elements, which keep a widescreen shape and fit narrow screens:

   ```html
   <div class="bbMediaWrapper" data-media-site-id="{$siteId}" data-media-key="{$id}">
   	<div class="bbMediaWrapper-inner">
   		<iframe src="https://www.example.com/embed/{$id}"
   			loading="lazy"
   			width="560" height="315"
   			frameborder="0"
   			allowfullscreen></iframe>
   	</div>
   </div>
   ```

   XenForo fills in `{$siteId}` with your **Media site ID**, so leave it as it is.

2. Select **Save and exit**.

### Use oEmbed

1. In **Embed template**, enter `<!-- oEmbed -->`. XenForo doesn't use the template with oEmbed, but won't save the site while it's empty.
2. Select **oEmbed options** to open that section, then select **Use oEmbed**.
3. In **oEmbed API endpoint**, enter the address from the site's documentation. The endpoint must be able to answer in JSON format.
4. In **oEmbed URL scheme**, enter the full address of a page on the site, with `{$id}` in place of the ID: `https://www.example.com/videos/{$id}`.
5. **Retain javascript in returned oEmbed HTML** keeps any scripts that the site sends with its embed code. Many embeds need them, but they run in your visitors' browsers, so keep it selected only for a site you trust.
6. Select **Save and exit**.

### Set the advanced options

Most sites don't need these. To use them, select **Advanced options** on the form before you select **Save and exit**:

- **Regular expression matching** and **URL match callback** are for links that a match URL can't describe, and **Embed HTML callback** builds the embed code itself. The callbacks run PHP code from an add-on: see [Ship a BB code media site](../../../../devs/guides/bb-code/add-a-media-site.md).
- **Cookie third parties** makes embeds wait for the visitor's agreement, if you [ask for consent to third-party cookies](../../spam-and-safety/terms-and-privacy/set-up-cookie-consent.md). Enter a name for the site in that field, such as `example`. Then [add two phrases](../../appearance/languages/add-a-phrase.md) for the board's cookies page to show: `cookie_consent.third_party_label_example` and `cookie_consent.third_party_description_example`.

## Check that it worked

On the board, paste a link to the site's media into a new post, then post it. The media appears in place of the link. Links in older messages don't change until someone edits the message.

If the link stays a link, compare it with your **Match URLs**. If an oEmbed site shows only a link, look in the [oEmbed log](../../system/logs-and-maintenance/view-the-oembed-log.md).

## Undo the change

In the **BB code media sites** list, turn off the switch next to the site. New links are no longer embedded, and embeds already in messages disappear with nothing in their place. They come back when you turn the site on again.

You can also delete a site that you added, with the delete icon next to it. If you delete it by mistake, add it again with the same **Media site ID** to bring its embeds back. The sites that come with XenForo can't be deleted, only turned off.

## Related

- [Media embeds, oEmbed and URL unfurling](../../../concepts/content/media-embeds.md)
- [Embed media and links](../../../using/editor/embed-media.md): what members do
- [Create a custom BB code](./create-a-custom-bb-code.md)
