---
title: Test the image proxy
description: Find out why an image from another website doesn't load through your board, by fetching it from the control panel.
type: how-to
covers:
  - acp-task:XF:test-image-proxy
  - acp-navigation:XF:testImageProxy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 19
---

The [image proxy](../../../concepts/system/image-and-link-proxy.md) makes your board fetch images that members post from other websites, and serve its own copy. When it can't fetch one, readers see only a "missing image" picture. The test tells you why. It's for administrators with the **Perform checks and tests** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The test works whether or not the proxy is on, so you can also use it before you [turn the proxy on](../board-settings/turn-on-the-image-and-link-proxy.md). It doesn't keep the image or add to the image proxy log.

## Steps

1. Copy the address of the image itself, not of the page it's on. In most browsers, you can right-click the image and choose to copy its address. If your board already serves the image through the proxy, you'd copy your board's own address, so take the original from the post's text or the [image proxy log](../board-settings/view-the-image-and-link-proxy-logs.md).
2. In the admin control panel, go to **Tools > Checks and tests > Test image proxy**.
3. Paste the address into **URL**, then select **Run test**.

## Check that it worked

If your board can fetch the image, you see its address followed by "was fetched successfully."

If not, you see "could not be fetched or is not a valid image. The specific error message was:" and one of these reasons:

| Reason | What it means |
| --- | --- |
| "Received unexpected response code 404 (Not Found)" | The other website didn't return the image. `404` means it isn't there. `403` usually means the website refuses requests like this one. |
| "File is not an image." | The address leads to something else, such as a web page. |
| "Image is an invalid type." | XenForo accepts only GIF, JPEG, PNG, WebP and ICO images. Other formats, such as SVG, can also give "File is not an image." |
| "File is too large." | The image is larger than **Image cache max size**, in **Setup > Options > Image and link proxy**. |
| "Server was too slow." or "The URL took too long to respond" | The image didn't arrive within 8 seconds. |
| "The URL is not requestable", followed by `dns` | Your board's server can't find the other website. Check the address for mistakes. |
| "The URL is not requestable", followed by `local` | The address leads to a private network. XenForo doesn't fetch images from those. |
| "The URL is not requestable", followed by `port` | The address includes a port number other than 80 or 443. |

If the page reloads with no message, the address isn't valid. Paste it again, including `https://`.

Any other message usually means that your server couldn't connect to the website. If you get one for every website you try, your server probably can't make requests to other websites. On a self-hosted board, ask your host whether a firewall blocks them, or see [Outgoing request settings in config.php](../../../installing/config/outgoing-requests.md).

## Related

- [Proxied images don't load](../../../troubleshooting/features/proxied-images-not-loading.md): if the test succeeds but readers still can't see the image
- [Image and link proxy options](../../../reference/options/image-and-link-proxy.md)
- [Test URL unfurling](./test-url-unfurling.md): the same kind of test for link previews
