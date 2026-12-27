---
title: Image and link proxy options
description: The options under Setup > Options > Image and link proxy, with what each one controls.
type: reference
covers:
  - option:XF:imageCacheRefresh
  - option:XF:imageCacheTTL
  - option:XF:imageLinkProxy
  - option:XF:imageLinkProxyKey
  - option:XF:imageLinkProxyLogLength
  - option:XF:imageLinkProxyReferrer
  - option:XF:imageProxyBypass
  - option:XF:imageProxyMaxSize
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

These [options](../../concepts/board/options.md) are in the **Image and link proxy** group. Administrators change them in the admin control panel at **Setup > Options > Image and link proxy**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Image and link proxy {#imageLinkProxy}

By enabling these options, you may proxy and cache images and links posted in messages through your own server, allowing tracking of clicks etc. Proxying of images is especially important if you are running your site through SSL (HTTPS).

- **Option ID:** `imageLinkProxy`
- **Type:** Any of: Proxy images; Proxy links
- **Default:** None
- **Also in:** **Setup > Options > Messages**
- **Read more:** [Outgoing request settings in config.php](../../installing/config/outgoing-requests.md), [Test the image proxy](../../running/system/logs-and-maintenance/test-image-proxy.md), [The image and link proxy](../../concepts/system/image-and-link-proxy.md)

## Image and link proxy secret key {#imageLinkProxyKey}

If you have enabled the image or link proxy, this secret key will ensure that images and links are only proxied if the requests originated at your forum. If you find that links are being accessed via third-party sites, you can change this secret key to expire these links. All links stored on the forum will be automatically updated to use the new secret key.

- **Option ID:** `imageLinkProxyKey`
- **Type:** Text
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)

## Image proxy bypass {#imageProxyBypass}

By default, all images are proxied. Alternatively, you can choose to bypass it for all HTTPS requests or allow specific domains to bypass the image proxy.

**Note:** Images not requested with HTTPS will always be proxied.

- **Option ID:** `imageProxyBypass`
- **Type:** One of: Do not bypass image proxy; Bypass all HTTPS requests; Bypass only the domains listed below
- **Default:** Do not bypass image proxy
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)

## Image cache lifetime {#imageCacheTTL}

Enter the number of days that proxied images should be retained for, before they are removed from your system. If the image is re-requested after this time, it will automatically be fetched again. Use 0 to retain the images indefinitely.

- **Option ID:** `imageCacheTTL`
- **Type:** A whole number, 0 or more, in days
- **Default:** 7 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)

## Image cache refresh {#imageCacheRefresh}

If a value greater than 0 is entered, images cached by the image proxy will be refreshed after this many days have passed. This can be used in conjunction with a long cache lifetime to allow images to be updated periodically while retaining resilience against the image being removed. If a value of 0 is entered, images will only be updated when the cache entry expires.

- **Option ID:** `imageCacheRefresh`
- **Type:** A whole number, 0 or more, in days
- **Default:** 0 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Image cache max size {#imageProxyMaxSize}

This is the maximum file size for images that are displayed through the image proxy system. An image larger than this will return a placeholder image instead. You may use 0 to disable the limit.

- **Option ID:** `imageProxyMaxSize`
- **Type:** A whole number, 0 or more, in KB
- **Default:** 5120 KB
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)

## Log image and link proxy referrers for x days: {#imageLinkProxyReferrer}

If enabled, whenever a proxied image or link is accessed, referrer information will be maintained. This can be viewed in the logs to determine where the image or link has been mentioned. Use 0 to keep the referrer data forever.

- **Option ID:** `imageLinkProxyReferrer`
- **Type:** On or off, with a whole number, 0 or more, in days
- **Default:** On; 60 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Logging options**

## Image and link proxy log length {#imageLinkProxyLogLength}

This option controls the length of time for which the proxy logs will be maintained after the last request made to an image or a link. If an entry is not requested for this amount of time, its data (including first request time and total accesses) will be removed. Image proxy logs will never be removed unless the image data has been removed (Image cache lifetime). Use 0 to disable pruning of the logs.

- **Option ID:** `imageLinkProxyLogLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 90 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Logging options**
- **Read more:** [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md)
- [Outgoing request settings in config.php](../../installing/config/outgoing-requests.md)
- [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md)
- [Test the image proxy](../../running/system/logs-and-maintenance/test-image-proxy.md)
- [The image and link proxy](../../concepts/system/image-and-link-proxy.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
