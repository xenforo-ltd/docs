---
title: Link previews don't appear
description: Find out why a pasted link stays an ordinary link instead of becoming a preview with the page's title, description and picture.
type: troubleshooting
covers:
  - troubleshooting:XF:link-previews-missing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

When a member pastes a link into a message, XenForo can turn it into a preview: a box with the linked page's title, description and picture. This is called [unfurling](../../concepts/content/media-embeds.md). If you see an ordinary link instead, either the link was entered in a way that XenForo doesn't unfurl, or your board couldn't read the page. Anyone can check the first cause. The others need an [administrator](../../concepts/groups-and-permissions/administrators.md).

## Before you start

The first fix needs no special access. To check the option, you need the **Manage options** admin permission, and to test a link, the **Perform checks and tests** admin permission.

## Put the link on its own line

XenForo unfurls a link only when it's the only thing on its line. A link in a sentence, or one with its own text, stays a link.

1. Edit the message and delete the link.
2. Paste the page's address on an empty line, with no text before or after it.
3. Save the message. The preview should appear within a few seconds.

Links to your own board and to sites such as YouTube become [embedded content](../../concepts/content/media-embeds.md) instead.

## Check that previews are on

1. In the admin control panel, go to **Setup > Options > Messages**.
2. If **Unfurl URL to a rich preview automatically** is off, turn it on, then select **Save**.
3. Paste a link into a new message. The preview should appear.

Links posted while the option was off stay as they are until someone pastes them again. To undo the fix, turn the option off.

## Test the link

If some links work and others don't, the cause is usually the other website.

1. Go to **Tools > Checks and tests > Test URL unfurling**.
2. Enter the link in **URL**, then select **Run test**.

If you see the page's title under **Results**, your board can read the page now. XenForo doesn't try a failed link again by itself for at least 30 days, so delete the link from the message, paste it again and save. If the results show a title but no description, picture or icon, the page doesn't provide them, and XenForo shows a link with the title.

If you see an error instead:

| Error | What it means |
| --- | --- |
| "Response returned a non-successful status code: 403", or another code | The other website refused your board's request, or the page doesn't exist (404). |
| "Response is not HTML" | The link leads to a file, such as a PDF or an image. XenForo can preview only web pages. |
| "No title found in the output." | The page has no title that XenForo can read. Some sites add it with a script, which XenForo doesn't run. |
| "Server was too slow." or "The URL took too long to respond" | The website didn't answer within 5 seconds. Try again later. |
| "The URL is not requestable" | Your server couldn't find the website, or the link leads to a private network address or an unusual port. |

You can't fix the first three from your board: the link stays an ordinary link.

## Check your server

:::note[XenForo Cloud]
On XenForo Cloud, you don't manage the server. If every link fails the test, [get help](../../get-started/get-help.md).
:::

If every link fails the test, your server can't reach other websites. Ask your host whether a firewall blocks outgoing connections on ports 80 and 443. If the server must use a proxy server to reach the internet, [set it in `config.php`](../../installing/config/outgoing-requests.md).

If the test works but previews in messages stay on "Loading...", open this address in your browser, with your board's address in place of `<board-url>`:

```text
<board-url>/unfurl.php
```

You should see "This action is available via POST only." Anything else means that the file is missing or the web server blocks it. Ask your host to allow `unfurl.php`, then reload the message.

## If none of these fixed it

Note the link, the test's result and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Test URL unfurling](../../running/system/logs-and-maintenance/test-url-unfurling.md)
- [Embed media and links](../../using/editor/embed-media.md)
- [Proxied images don't load](./proxied-images-not-loading.md): when a preview appears without its picture
