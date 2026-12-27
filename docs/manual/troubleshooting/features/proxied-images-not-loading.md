---
title: Proxied images don't load
description: Find out why images from other websites show a "missing image" picture when the image proxy is on, and fix it.
type: troubleshooting
covers:
  - troubleshooting:XF:image-proxy-broken
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Images that members embed from other websites show a "missing image" picture. This page applies when the [image proxy](../../concepts/system/image-and-link-proxy.md) is on: your board then downloads its own copy of each image and shows that to readers. The picture appears when your board couldn't get a copy. An [administrator](../../concepts/groups-and-permissions/administrators.md) can find out why.

## Before you start

You need the **Perform checks and tests** and **Manage options** admin permissions, and the image's original address. To find it, edit the [post](../../concepts/content/threads-and-posts.md) that contains the image, or look in **Logs > Content > Image proxy log**, which needs the **View logs** admin permission.

## Test the image's address

1. In the admin control panel, go to **Tools > Checks and tests > Test image proxy**.
2. Enter the image's address in **URL**, then select **Run test**.
3. Find the result here:

| Result | What it means |
| --- | --- |
| "was fetched successfully" | Your board can get the image now. [Wait for the next attempt](#wait-for-the-next-attempt). If no proxied image loads at all, [check your server's connections](#check-your-servers-connections). |
| "File is too large." | The image is over your limit. [Raise the size limit](#raise-the-size-limit). |
| "Received unexpected response code 403", or another code | The other website refused, or the image has gone (404). [Let the image bypass the proxy](#let-the-image-bypass-the-proxy). |
| "File is not an image." or "Image is an invalid type." | The address leads to a web page, or to a type the proxy doesn't accept, such as SVG. Use the address of a GIF, JPEG, PNG or WebP image. |
| "Server was too slow." or "The URL took too long to respond" | The other website didn't answer within 8 seconds. Try again later. |
| "The URL is not requestable (dns)", or an error that mentions cURL | Your server couldn't find or reach the website. If every website fails, [check your server's connections](#check-your-servers-connections). |
| "The URL is not requestable", with another word in brackets | XenForo doesn't fetch from private network addresses, or from ports other than 80 and 443. Host the image somewhere public. |

## Wait for the next attempt

After a failure, XenForo waits a minute before it tries that image again. The wait grows with each failure: 5 minutes, 30 minutes, an hour, 6 hours, then a day or more. Readers' browsers can also keep the "missing image" picture for up to an hour.

Once the test succeeds, open the post again after the wait. If you can't wait, download the image and [attach it](../../using/editor/attach-files.md) to the post instead.

## Raise the size limit

1. Go to **Setup > Options > Image and link proxy**.
2. Raise **Image cache max size**, which is 5,120 KB by default. If you can't see it, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. Select **Save**, then run the test again. It should succeed.

To undo the fix, put the old value back.

## Let the image bypass the proxy

Some websites refuse requests from servers but still show their images to people. If the image opens when you enter its address in your browser, readers can load it directly. The address must start with `https://`, because XenForo always proxies the others. The other website then receives each reader's IP address.

1. Go to **Setup > Options > Image and link proxy**, and [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md) if you can't see **Image proxy bypass**.
2. Under **Image proxy bypass**, select **Bypass only the domains listed below**.
3. Enter the website's domain, such as `example.com`, on its own line. This includes its subdomains.
4. Select **Save**, then reload the post. The image should appear.

To undo the fix, remove the domain. If the image doesn't open in your browser either, it's gone or blocked at the other end, and only a new copy helps.

## Check your server's connections

:::note[XenForo Cloud]
On XenForo Cloud, you don't manage the server. If every address fails the test, [get help](../../get-started/get-help.md).
:::

If the test fails for images on every website, your server can't reach other websites. Ask your host whether a firewall blocks outgoing connections on ports 80 and 443, and whether the server can look up domain names. If the server must use a proxy server to reach the internet, [set it in `config.php`](../../installing/config/outgoing-requests.md).

If the test succeeds but no proxied image loads on the board, open this address in your browser, with your board's address in place of `<board-url>`:

```text
<board-url>/proxy.php
```

You should see "Unknown type". Anything else, such as "403 Forbidden" or "404 Not Found", means that the file is missing or the web server blocks it. [Check file health](../../installing/maintenance/check-file-health.md) finds a missing file. For a block, ask your host to allow `proxy.php`.

## If none of these fixed it

Look in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) for errors about writing files. Your board keeps its copies in the `internal_data` folder: see [A directory isn't writable](../errors/directory-not-writable.md). Otherwise, note the address, the test's result and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Test the image proxy](../../running/system/logs-and-maintenance/test-image-proxy.md)
- [Turn on the image and link proxy](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md): also how to turn it off
- [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md)
- [Image and link proxy options](../../reference/options/image-and-link-proxy.md)
