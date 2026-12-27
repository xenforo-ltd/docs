---
title: View the image and link proxy logs
description: See which images from other websites your board has served, which links people followed, how often, and from which pages.
type: how-to
covers:
  - acp-task:XF:view-the-image-and-link-proxy-logs
  - acp-navigation:XF:imageProxyLog
  - acp-navigation:XF:linkProxyLog
  - route:XF:admin:logs/image-proxy
  - route:XF:admin:logs/link-proxy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The image proxy log lists the images from other websites that your [board](../../../concepts/board/index.md) has fetched, or tried to fetch. The link proxy log lists the links to other websites that people have followed. An administrator can use them to see what's popular, or to find the pages where an image or link appears. You need the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

The logs only record what happens while the [image and link proxy](../../../concepts/system/image-and-link-proxy.md) is on. Images and links have separate settings. See [Turn on the image and link proxy](./turn-on-the-image-and-link-proxy.md).

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Logs > Content > Image proxy log** or **Logs > Content > Link proxy log**. The entries requested most recently are first.
2. To find an image or link, enter part of its address in the **URL contains...** box. To change the order, choose from the **Ordered by** menu: **Hits** puts the most used first, and **Size**, for images only, puts the largest first. Then select **Go**.
3. Select an entry to see its details.

Each entry shows the address, when it was first and last requested, and its **Hits**: how many times the image was requested or the link was followed. The image log also shows the image and its size.

- **A blank picture** means your board has no copy of the image at the moment. Copies are deleted after 7 days by default, and XenForo fetches a new one the next time someone views the image.
- **An image with 0 hits** is one that no reader has been served yet, for example because your board tried to fetch it and couldn't. [Test the image proxy](../logs-and-maintenance/test-image-proxy.md) with its address to see whether your board can fetch it.

The details also have a **Referrer** table: the pages where people saw the image or followed the link, with the hits for each. Neither log says who the people were.

## Change how long entries are kept

By default, XenForo deletes an entry 90 days after the last request, and referrers after 60 days. An image's entry stays for as long as the board has a copy of the image. To change these times, you need the **Manage options** permission. Go to **Setup > Options > Logging options** and [show advanced options](../admin-control-panel/show-advanced-options.md):

- **Image and link proxy log length** is the number of days for entries. Enter 0 to keep them for good.
- **Log image and link proxy referrers for x days:** is the number of days for referrers. Enter 0 to keep them for good, or clear the box to stop recording them.

## Related

- [Logs](../../../concepts/system/logs.md): the other logs XenForo keeps
- [Proxied images don't load](../../../troubleshooting/features/proxied-images-not-loading.md)
- [Image and link proxy options](../../../reference/options/image-and-link-proxy.md)
