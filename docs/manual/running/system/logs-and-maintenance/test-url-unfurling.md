---
title: Test URL unfurling
description: See the title, description and picture XenForo reads from a web page, or why a link gets no rich preview.
type: how-to
covers:
  - acp-task:XF:test-url-unfurling
  - acp-navigation:XF:testUrlUnfurling
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 20
---

[URL unfurling](../../../concepts/content/media-embeds.md#url-unfurling) turns a link in a message into a rich preview: a box with the linked page's title, description, picture and icon. When a link stays an ordinary link, or its preview has something missing, this test shows what XenForo can read from the page. It's for administrators with the **Perform checks and tests** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The test only reads the page. It doesn't change previews that are already in messages.

## Steps

1. In the admin control panel, go to **Tools > Checks and tests > Test URL unfurling**.
2. Enter the address of the page in **URL**, then select **Run test**.

## Check that it worked

If XenForo can read the page, **Results** shows its **Title**, **Description**, **Image** and **Icon**. A preview needs only the title. **N/A** means that the page doesn't provide that detail, which only the page's owner can change.

Select **Raw response** to see the part of the page's HTML that XenForo read. Some websites send a different page to a server than to a person's browser, such as a login or security check, and you can recognize that here.

If XenForo can't make a preview, you see "The following error occurred while fetching metadata from URL", then the reason:

| Reason | What it means |
| --- | --- |
| "The URL was not valid." | The address has a mistake in it. |
| "No title found in the output." | The page loaded but has no title, so XenForo can't make a preview. |
| "Response returned a non-successful status code: 403" | The website refused the request. Other numbers have other meanings, such as `404` for a page that doesn't exist. |
| "Response is not HTML" | The address leads to a file, such as an image or a PDF, instead of a web page. |
| "Server was too slow." or "The URL took too long to respond" | The page didn't arrive within 5 seconds. |
| "File is too large." | The page is larger than 1.5 MB. |
| "Could not get a valid request URL from:" | The address contains a word that you [censor](../../../reference/options/censoring.md). |
| "The URL is not requestable", followed by `dns` | Your board's server can't find the website. |
| "The URL is not requestable", followed by `local` | The address leads to a private network. XenForo doesn't read pages from those. |

Any other message usually means that your server couldn't connect to the website. If you get one for every website you try, your server probably can't make requests to other websites. On a self-hosted board, ask your host whether a firewall blocks them, or see [Outgoing request settings in config.php](../../../installing/config/outgoing-requests.md).

If the test succeeds but a message still shows an ordinary link, see [Link previews don't appear](../../../troubleshooting/features/link-previews-missing.md).

## Related

- [Message options](../../../reference/options/message.md): **Unfurl URL to a rich preview automatically** turns previews on or off
- [Test the image proxy](./test-image-proxy.md): for pictures from other websites that don't load
