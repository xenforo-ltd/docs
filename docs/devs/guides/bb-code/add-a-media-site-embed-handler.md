---
title: Add a media site embed data handler
description: Let the Media Gallery fetch thumbnails and titles for media embedded from a media site with an embed data handler.
type: how-to
covers:
  - extension-point:XFMG:media-embed-data-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When a member [embeds media from another site](../../../manual/official-add-ons/media-gallery/posting/embed-media-from-another-site.md) in the [Media Gallery](../../../manual/official-add-ons/media-gallery/index.md), XenForo's gallery add-on, the gallery fetches a thumbnail, a title and a description for it. An embed data handler is the class that fetches them. As an add-on developer, write one when the default handler gets nothing useful for a [media site](./add-a-media-site.md).

The default handler reads the title, description and image that the linked page declares in its HTML metadata. That's enough for many sites, so try it first. The gallery has its own handlers for Imgur, Vimeo and YouTube.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Install the Media Gallery on your development board.
- [Add the media site](./add-a-media-site.md). The example uses the media site ID `demo_video`. The gallery accepts links to every media site that's turned on.
- Find out how the site gives out thumbnails and titles: usually an API or an oEmbed endpoint.
- To check your work, your account needs the **Add media items** [permission](../../../manual/concepts/groups-and-permissions/permissions.md), and **Embed media in album** to add to a personal album.

## Steps

1. Create the handler in your add-on's `EmbedData` directory. It extends `XFMG\EmbedData\BaseData`, the default handler:

   ```php
   <?php

   namespace Demo\Example\EmbedData;

   use XFMG\EmbedData\BaseData;

   class DemoVideo extends BaseData
   {
       public function getTempThumbnailPath($url, $bbCodeMediaSiteId, $siteMediaId)
       {
           $data = $this->fetchVideoData($siteMediaId);
           if (!empty($data['thumbnail_url']))
           {
               $response = $this->app->http()->reader()->getUntrusted($data['thumbnail_url']);
               if ($response && $response->getStatusCode() == 200)
               {
                   return $this->createTempThumbnailFromBody($response->getBody());
               }
           }

           return parent::getTempThumbnailPath($url, $bbCodeMediaSiteId, $siteMediaId);
       }

       public function getTitleAndDescription($url, $bbCodeMediaSiteId, $siteMediaId)
       {
           $data = $this->fetchVideoData($siteMediaId);
           if (empty($data['title']))
           {
               return parent::getTitleAndDescription($url, $bbCodeMediaSiteId, $siteMediaId);
           }

           return [
               'title' => $data['title'],
               'description' => $data['description'] ?? '',
           ];
       }

       protected function fetchVideoData($siteMediaId): array
       {
           // the ID can include a start time, such as 12345:90
           $videoId = explode(':', $siteMediaId)[0];

           $response = $this->app->http()->reader()->getUntrusted(
               'https://www.example.com/api/videos/' . rawurlencode($videoId)
           );
           if (!$response || $response->getStatusCode() != 200)
           {
               return [];
           }

           $data = json_decode($response->getBody()->getContents(), true);

           return is_array($data) ? $data : [];
       }
   }
   ```

   Both methods get the address the member entered, the media site ID and the media ID:

   - `getTempThumbnailPath()` returns the path of a temporary image file, or `null` for no thumbnail. `createTempThumbnailFromBody()` writes that file for you.
   - `getTitleAndDescription()` returns an array with `title` and `description`, or an empty array.

   You can leave out a method to keep the default for it.

2. [Listen to the code event](../extending/listen-to-a-code-event.md) that collects the handlers. Run this in the board's root directory:

   ```bash
   php cmd.php xf-make:listener Demo/Example:xfmg_embed_data_handler_prepare \
     --method=embedDataHandlers
   ```

3. In the `Listener` class, fill in the method. The key is the media site ID, exactly as you defined it:

   ```php
   public static function embedDataHandlers(array &$handlers)
   {
       $handlers['demo_video'] = 'Demo\Example:DemoVideo';
   }
   ```

   The short name `Demo\Example:DemoVideo` stands for `Demo\Example\EmbedData\DemoVideo`. To replace one of the gallery's own handlers, use its key: `imgur`, `vimeo` or `youtube`.

If your add-on works only with the Media Gallery, [declare it as a requirement](../add-ons/declare-requirements.md). If not, there's nothing more to do: without the gallery, XenForo never fires the event or loads the handler.

## Check that it worked

In the Media Gallery, select **Add media...**, choose a category or album, then select **Embed media** and paste a link to the site. The form shows the title and description your handler returned. Save the item, and its thumbnail appears in the gallery.

An item that was added before your handler existed keeps its old thumbnail until an administrator [rebuilds the media thumbnails](../../../manual/official-add-ons/media-gallery/running/rebuild-gallery-data.md). The rebuild doesn't change titles or descriptions.

## Undo the change

Delete the listener at **Development > Execution manipulation > Code event listeners**, then delete the handler class. The gallery uses the default handler again. Items already in the gallery keep their thumbnails and titles.

## Related

- [Thumbnails and posters](../../../manual/official-add-ons/media-gallery/concepts/thumbnails-and-posters.md)
- [Make outbound HTTP requests](../files-and-http/make-http-requests.md): why the example uses `getUntrusted()`
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md)
