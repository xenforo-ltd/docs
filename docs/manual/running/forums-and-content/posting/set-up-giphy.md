---
title: Set up GIPHY
description: Enter a GIPHY API key so members can search for and insert GIFs from the editor.
type: how-to
covers:
  - acp-task:XF:set-up-giphy
replaces:
  - /manual/content/embeds/giphy
  - /manual/content/giphy
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

[GIPHY](https://giphy.com/) is a library of GIFs, short animated pictures. When you connect your board to it, members can search for a GIF and add it to a message without leaving the [editor](../../../using/editor/index.md). You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and an account with GIPHY.

## Before you start

- Get an API key, the code that identifies your board to GIPHY, from the [GIPHY Developers Dashboard](https://developers.giphy.com/dashboard/). Then ask GIPHY to upgrade it to a production key. GIPHY's own [documentation](https://developers.giphy.com/docs/api/) explains both.
- If your board is on your own server and a firewall limits its outgoing connections, allow `https://api.giphy.com`. XenForo sends the searches from the server.

GIFs aren't copied to your board. A message loads each one from GIPHY, unless your board uses the [image proxy](../../../concepts/system/image-and-link-proxy.md).

## Steps

1. In the admin control panel, go to **Setup > Options > Messages**.
2. Select **Enable GIPHY support**.
3. In **API key**, enter the key. It has 32 letters and numbers.
4. In **Only show GIFs up to and including the following rating**, choose the most mature content to allow, from **G - General audiences** to **R - Restricted**. GIPHY explains its [content ratings](https://developers.giphy.com/docs/optional-settings#rating).
5. Select **Save**. XenForo adds an **Insert GIF** button to the editor's toolbar, after **Smilies**.

If you've removed **Smilies** from the toolbar, XenForo doesn't add the button. [Add **Insert GIF** to the toolbar](./customize-the-editor-toolbar.md) yourself.

## Check that it worked

1. On the board, start writing a message and select **Insert GIF** on the editor's toolbar. Popular GIFs appear. If you don't see the button, select each **More options...** button (three dots) on the toolbar: on a narrow screen, some buttons move there.
2. Search for a word, then select a GIF. It's added to the message.

If you see "GIPHY integration is not currently available. Please try again later.", XenForo's request to GIPHY failed. Look for "GIPHY API error" or "GIPHY connection error" in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md), and check the key.

Each GIF counts toward the **Maximum images per message** option, in the same group of options.

## Undo the change

Clear **Enable GIPHY support** and select **Save**. XenForo removes the button and the saved key, so keep a copy of the key if you may need it again. GIFs that members have already posted stay in their messages.

## Related

- [Insert emoji, smilies and GIFs](../../../using/editor/emoji-and-smilies.md): how members add a GIF
- [Customize the editor toolbar](./customize-the-editor-toolbar.md)
- [Message options](../../../reference/options/message.md)
