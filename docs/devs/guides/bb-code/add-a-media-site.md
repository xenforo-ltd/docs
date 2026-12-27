---
title: Ship a BB code media site
description: Add a media site so links to it are embedded, with match URLs or a match callback and an embed template or callback.
type: how-to
covers:
  - extension-point:XF:bb-code-media-site
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A BB code media site tells XenForo how to recognize links to one website and turn them into [embedded media](../../../manual/concepts/content/media-embeds.md), such as a video that plays in a post. As an add-on developer, ship one with your add-on to support a site that XenForo doesn't. Many sites need only a URL pattern and an embed template. Callbacks handle the rest.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`, and their classes go under `src/addons/Demo/Example`, in folders that [match their namespaces](../../concepts/architecture/class-names.md#full-names-and-files).
- To use the admin control panel, you need the **Manage BB codes and smilies** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).
- Have a few links to the site's media, and the HTML the site gives people to embed it.

## Steps

The example site has videos at addresses such as `https://www.example.com/videos/12345`. Create the media site first, then add callbacks if it needs them.

### Create the media site

1. In the admin control panel, go to **Content > BB code > BB code media sites**, then select **Add BB code media site**.

2. In **Media site ID**, enter `demo_video`: up to 25 letters, numbers and underscores. Use lowercase, because XenForo finds no site for an ID with capital letters when it shows the embed. Make it unique: if a board already has a media site with this ID, installing your add-on replaces it. You can't change the ID later.

3. In **Add-on**, select your add-on.

4. Enter the **Site title** and **Site URL**.

5. In **Match URLs**, enter each form of the site's links on its own line, with a token in place of the media ID:

   ```text
   example.com/videos/{$id:digits}
   ```

   [Add a BB code media site](../../../manual/running/forums-and-content/posting/add-a-media-site.md) lists the tokens. For links they can't describe, select **Advanced options**, then **Use 'Match URLs' as PCRE regular expressions**, and enter full regular expressions with a named group called `id`.

6. In **Embed template**, enter the embed HTML:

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

   This is a [XenForo template](../../../manual/concepts/styles-and-languages/template-syntax.md) with these variables:

   | Variable | Holds |
   | --- | --- |
   | `{$id}` | The media ID, encoded for a URL |
   | `{$idSlash}` | The same, but with `/` left as it is |
   | `{$idDigits}` | Only the digits of the ID |
   | `{$idRaw}` | The ID without URL encoding |
   | `{$siteId}` | The media site ID |

7. Select **Save and exit**.

If the site supports oEmbed, a way for one website to ask another for embed code, you can use that in place of a template. The manual page above has the steps.

To create the site from the command line, use [`xf-make:bb-code-media-site`](../../reference/commands/xf-make.md). It has no options for oEmbed or callbacks, so set those in the admin control panel.

### Add callbacks

Use a match callback when the ID in the URL isn't enough, and an embed callback when a template can't build the HTML from the ID. This example keeps the start time from links such as `https://www.example.com/videos/12345?start=90`.

1. Create a class with two public static methods:

   ```php
   <?php

   namespace Demo\Example\BbCode;

   use XF\Entity\BbCodeMediaSite;

   class DemoVideo
   {
       public static function matchCallback($url, $matchedId, BbCodeMediaSite $site, $siteId)
       {
           if (preg_match('#[?&]start=(\d+)#', $url, $match))
           {
               return $matchedId . ':' . $match[1];
           }

           return $matchedId;
       }

       public static function htmlCallback($mediaKey, array $site, $siteId)
       {
           $parts = explode(':', $mediaKey);

           return \XF::app()->templater()->renderTemplate('public:_media_site_embed_' . $siteId, [
               'siteId' => $siteId,
               'id' => rawurlencode($parts[0]),
               'start' => (int) ($parts[1] ?? 0),
           ]);
       }
   }
   ```

2. Edit the media site and select **Advanced options**.

3. In **URL match callback**, enter the class, `Demo\Example\BbCode\DemoVideo`, and the method, `matchCallback`.

4. In **Embed HTML callback**, enter the same class and the method `htmlCallback`.

5. In **Embed template**, change the address to `https://www.example.com/embed/{$id}?start={$start}`.

6. Select **Save and exit**.

The match callback runs only after one of the **Match URLs** matches. What it returns is stored in the message, as in `[MEDIA=demo_video]12345:90[/MEDIA]`:

- Return `false` if the link isn't one you can embed.
- Don't return an ID that contains `&`, `?`, `<`, `>`, a quotation mark, a line break or `..`. XenForo shows nothing for it.

The embed callback gets that ID as `$mediaKey`. XenForo doesn't escape the HTML it returns, so render a template or escape the ID yourself, because a member can type any ID in the tag. If the callback returns an empty string, XenForo uses oEmbed if it's on, and the embed template if not. XenForo keeps the **Embed template** as a public template called `_media_site_embed_<media-site-id>`, which is the one the example renders.

### Declare the site's cookies

If the site sets cookies, enter an identifier for it in **Cookie third parties**, under **Advanced options**. On boards that [ask for consent to third-party cookies](../../../manual/running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md), the embed then waits for the visitor to agree. [Ship two phrases](../templates/add-a-phrase.md) with your add-on, `cookie_consent.third_party_label_<identifier>` and `cookie_consent.third_party_description_<identifier>`, so that the board can name the site.

## Check that it worked

On the board, paste a link to the site into a new post, then post it. The media appears in place of the link. Try a link with a start time too. If a link stays a link, compare it with your **Match URLs**.

The site is also in your add-on's [development output](../../concepts/add-ons/development-output.md), in `_output/bb_code_media_sites`, with its embed template. On boards that install your add-on, upgrading it doesn't change whether the administrator has turned the site on, or whether visitors see it in the list of supported sites.

## Undo the change

Go to **Content > BB code > BB code media sites**, then select the delete icon next to the site and confirm. Embeds already in messages show nothing until a site with the same ID exists again. Delete the callback class after the site.

## Related

- [Add a media site embed data handler](./add-a-media-site-embed-handler.md): thumbnails and titles in the Media Gallery
- [Register cookies with cookie consent](../payments-captcha-and-spam/register-cookies.md)
- [Media embeds, oEmbed and URL unfurling](../../../manual/concepts/content/media-embeds.md)
- [Security in add-ons](../../concepts/architecture/security.md)
