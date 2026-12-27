---
title: The image and link proxy
description: What the image and link proxy does, why you'd use it, and what it stores.
type: explanation
covers:
  - concept:XF:image-and-link-proxy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Members often post images and links that point to other websites. The image proxy makes your board fetch and serve those images itself, and the link proxy counts how often the links are followed. They're two separate settings for administrators, and members don't need to do anything differently.

Both are off by default. You turn them on under **Setup > Options > Image and link proxy**.

:::note[XenForo Cloud]
On XenForo Cloud, both are on when your board is created.
:::

## How the image proxy works

Without the proxy, when a page shows an image from another website, each reader's browser asks that website for it. With **Proxy images** on, the browser asks your board instead. The first time the image is needed, your board downloads a copy and keeps it. Everyone after that gets the copy.

This covers images that members embed from other sites, and the pictures in [link previews](../content/media-embeds.md). It doesn't affect [attachments](./attachments-and-file-storage.md), which are already on your board.

There are three main reasons to use it:

- **Secure pages.** Browsers warn about, or block, an image from an `http://` address on an `https://` page. The proxy serves it from your board's own address.
- **Privacy.** The other website sees a request from your server, not from each reader.
- **Reliability.** The image still works if the other website is slow, or goes offline while your board has a copy.

The cost is that your server uses its own disk space and bandwidth for these images. It must also be able to make requests to other websites. If the images aren't loading, see [Proxied images don't load](../../troubleshooting/features/proxied-images-not-loading.md).

## How long images are kept

**Image cache lifetime** is 7 days by default. After that, XenForo deletes its copy and downloads the image again the next time someone views it. If the original has gone by then, readers see a "missing image" picture.

To protect posts against images that disappear, set the lifetime to `0`, which keeps every copy for good and uses more disk space. **Image cache refresh** can then check for a changed original every so many days, and keeps the old copy if the original has gone.

XenForo doesn't save images larger than **Image cache max size**, which is 5,120 KB by default. Readers see the "missing image" picture for these too. **Image proxy bypass** lets you leave out all images from secure (`https://`) addresses, or only those from websites you list.

## How the link proxy works

**Proxy links** doesn't change where a link goes, and the page it leads to doesn't pass through your board. When a reader selects a link to another website, their browser also tells your board, which adds one to that link's count. Use it to see which outside links your members follow.

## What's stored

| | Image proxy | Link proxy |
| --- | --- | --- |
| **The content** | A copy of the image, in the `internal_data` folder | Nothing |
| **The log** | The image's address, when it was first and last requested, and how many times it was requested | The link's address, when it was first and last followed, and how many times it was followed |
| **Referrers** | The pages it was viewed on, with a count for each | The pages it was followed from, with a count for each |

Neither log records which member viewed an image or followed a link. By default, log entries are deleted 90 days after the last request, and referrers after 60 days. An image's log entry always lasts at least as long as the board's copy of the image.

XenForo adds a code to each proxied address so that other websites can't use your board to serve images of their choice. If you think the addresses are being misused, change **Image and link proxy secret key**. The old addresses stop working, and your board's own pages use new ones automatically.

## Related

- [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)
- [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md)
- [Test the image proxy](../../running/system/logs-and-maintenance/test-image-proxy.md)
- [Image and link proxy options](../../reference/options/image-and-link-proxy.md)
