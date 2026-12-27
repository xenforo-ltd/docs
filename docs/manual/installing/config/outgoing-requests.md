---
title: Outgoing request settings in config.php
description: Send XenForo's outgoing requests through a proxy, control SSL certificate checks, and change the image and link proxy's URLs.
type: reference
covers:
  - config:XF:http-proxy
  - config:XF:http-sslverify
  - config:XF:proxyurlformat
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Outgoing requests
sidebar_position: 8
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo makes requests to other websites, for example to load a preview of a link that a member posts. These settings control how it does that, and the URLs of its own image and link proxy. They go in `src/config.php`, a file on your server. Most boards don't need them. To change one, add a line for it, such as `$config['http']['proxy'] = 'http://proxy.example.com:3128';`. See [Edit config.php](./edit-config-php.md).

## Connections to other servers

A proxy server passes requests on for another computer. If your server has one, sending XenForo's requests through it hides your server's own address from the websites it contacts.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['http']['proxy']` | `null` | The address of the proxy server to use, such as `'http://proxy.example.com:3128'`. `null` means XenForo connects directly. |
| `$config['http']['sslVerify']` | `null` | How XenForo checks the SSL certificate of a server it connects to over `https://`. The values are below. |

XenForo uses the proxy server when it:

- fetches an address that someone else chose: a [link preview or media embed](../../concepts/content/media-embeds.md), an image for the image proxy, a new member's picture from a connected account, or an [RSS feed](../../running/forums-and-content/nodes/import-an-rss-feed.md)
- sends [push notifications](../../running/system/board-settings/turn-on-push-notifications.md)
- downloads the certificate that proves a payment notification came from PayPal

Otherwise, it doesn't use the proxy server for the services you connect yourself, such as payment providers, CAPTCHA, [connected accounts](../../concepts/members/connected-accounts.md) and [webhooks](../../running/communication-and-seo/integrations/create-a-webhook.md), or for XenForo upgrade checks. If your server can't reach the internet without a proxy server, this setting alone isn't enough.

`sslVerify` applies to all the requests above, except those to Stripe and Braintree, which make their own checks, and webhooks with **Enable SSL verification** selected, which always check against your server's own list. It accepts these values:

| Value | Effect |
| --- | --- |
| `null` | Checks certificates against the list of trusted authorities that comes with XenForo. |
| `true` | Checks certificates against your server's own list. |
| A path, such as `'/etc/ssl/certs/my-ca.pem'` | Checks certificates against the list in that file. |
| `false` | Doesn't check certificates. |

:::warning
Don't leave `sslVerify` set to `false`. Without the check, someone between your server and the other one can read or change what they send each other, including payment and login details.
:::

## Image and link proxy

The [image and link proxy](../../concepts/system/image-and-link-proxy.md) is a XenForo feature, separate from the proxy server above. It loads images from other websites through your board, and can count clicks on links. To [turn it on](../../running/system/board-settings/turn-on-the-image-and-link-proxy.md), go to **Setup > Options > Image and link proxy** in the admin control panel. The setting on this page changes only the URLs that the proxy uses.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['proxyUrlFormat']` | `'proxy.php?{type}={url}&hash={hash}'` | The pattern for the proxy's URLs. A relative URL starts from your board's address. |

XenForo replaces three placeholders in the pattern:

| Placeholder | Replaced with |
| --- | --- |
| `{type}` | `image` or `link` |
| `{url}` | The address of the image or link |
| `{hash}` | A signature that proves the URL came from your board |

Keep all three. Change the pattern only if you've set up your web server, or another program, to answer the new URLs. If it doesn't pass the same values on to `proxy.php`, proxied images don't load and clicks on links aren't counted.

## Related

- [Proxied images don't load](../../troubleshooting/features/proxied-images-not-loading.md)
- [Link previews don't appear](../../troubleshooting/features/link-previews-missing.md)
- [Image and link proxy options](../../reference/options/image-and-link-proxy.md)
- [The config.php file](./index.md): the other groups of settings
