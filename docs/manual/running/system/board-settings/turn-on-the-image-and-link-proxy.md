---
title: Turn on the image and link proxy
description: Load images from other websites through your own board, and count how often people follow links to other websites.
type: how-to
covers:
  - acp-task:XF:turn-on-the-image-and-link-proxy
replaces:
  - /manual/configuration/options-list/proxy
  - /manual/configuration/proxy
  - /manual/content/bbcode-images
  - /manual/content/embeds/bbcode-images
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Members can post images and links that point to other websites. The image proxy makes your [board](../../../concepts/board/index.md) fetch those images and serve its own copy, so that they load on a secure page and the other website doesn't see your readers. The link proxy counts clicks on the links. [The image and link proxy](../../../concepts/system/image-and-link-proxy.md) explains both. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

The image proxy uses your server's disk space and bandwidth, and your server must be able to make requests to other websites. To find out if it can, [test the image proxy](../logs-and-maintenance/test-image-proxy.md).

:::note[XenForo Cloud]
On XenForo Cloud, both are already on when your board is created.
:::

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Setup > Options > Image and link proxy**.
2. Select **Proxy images**, **Proxy links** or both.
3. Change any of the [optional settings](#optional-settings), then select **Save**.

This applies to old posts as well as new ones. [Attachments](../../../concepts/system/attachments-and-file-storage.md), the files members upload, are already on your board and aren't affected.

## Optional settings

These appear when you [show advanced options](../admin-control-panel/show-advanced-options.md):

| To | Change |
| --- | --- |
| Keep images that disappear from the other website | Set **Image cache lifetime** to 0, so that copies are never deleted. The default is 7 days. |
| Pick up changes to an image you keep for a long time | Set **Image cache refresh** to the number of days between checks. |
| Allow larger images | Raise **Image cache max size**. The default is 5120 KB, and readers see a "missing image" picture in place of anything larger. |
| Use less of your server's space and bandwidth | In **Image proxy bypass**, leave out all images from `https://` addresses, or only those from websites you list. |
| Stop other websites from using your proxy addresses | Change **Image and link proxy secret key** to any other text. Your own pages keep working. |

## Check that it worked

1. Open a post that has an image from another website, and select a link to another website in a post.
2. In the admin control panel, go to **Logs > Content > Image proxy log**, then **Logs > Content > Link proxy log**. The image and the link should be listed. The logs need the **View logs** admin permission.

If readers see a "missing image" picture instead of the image, see [Proxied images don't load](../../../troubleshooting/features/proxied-images-not-loading.md).

## Undo the change

Clear **Proxy images** and **Proxy links**, then save. Images load directly from the other websites again, and any that are gone from there no longer appear.

## Related

- [View the image and link proxy logs](./view-the-image-and-link-proxy-logs.md)
- [Image and link proxy options](../../../reference/options/image-and-link-proxy.md): every option in the group
- [Outgoing request settings in config.php](../../../installing/config/outgoing-requests.md): if your server reaches the internet through a proxy server
