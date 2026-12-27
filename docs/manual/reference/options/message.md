---
title: Message options
description: The options under Setup > Options > Messages, with what each one controls.
type: reference
covers:
  - option:XF:allowedCodeLanguages
  - option:XF:convertMarkdownToBbCode
  - option:XF:emojiSource
  - option:XF:emojiStyle
  - option:XF:floodCheckLength
  - option:XF:floodCheckLengthDiscussion
  - option:XF:giphy
  - option:XF:guestShowSignatures
  - option:XF:messageMaxImages
  - option:XF:messageMaxLength
  - option:XF:messagesPerPage
  - option:XF:multiQuote
  - option:XF:profilePostMaxLength
  - option:XF:saveDrafts
  - option:XF:selectQuotable
  - option:XF:shortcodeToEmoji
  - option:XF:showEmojiInSmilieMenu
  - option:XF:showMessageOnlineStatus
  - option:XF:urlToEmbedResolver
  - option:XF:urlToPageTitle
  - option:XF:urlToRichPreview
replaces: []
verified: ""
sidebar_position: 15
---

These [options](../../concepts/board/options.md) are in the **Messages** group. Administrators change them in the admin control panel at **Setup > Options > Messages**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable multi-quote {#multiQuote}

Enabling this system allows multiple messages across multiple pages to be selected and quoted in a single reply.

- **Option ID:** `multiQuote`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Let users quote your content](../../../devs/guides/content/support-quotes.md), [Quote posts](../../using/editor/quote-posts.md)

## Enable select-to-quote {#selectQuotable}

This feature enables users to quote snippets of messages by using their browser's text-selection tools.

- **Option ID:** `selectQuotable`
- **Type:** On or off
- **Default:** On
- **Read more:** [Quote posts](../../using/editor/quote-posts.md)

## Save drafts as messages are being composed {#saveDrafts}

If enabled, drafts will be periodically sent to the server and stored to allow users to resume working on their messages later. Disabling this will also disable the automatic checking for new messages when composing a reply.

- **Option ID:** `saveDrafts`
- **Type:** On or off, with more settings
- **Default:** On; Store drafts for X hours: 24; Save drafts every X seconds: 60
- **Read more:** [Save and restore drafts](../../using/posting/save-drafts.md), [Save drafts in your editor](../../../devs/guides/content/save-drafts.md)

## Convert URLs to page titles {#urlToPageTitle}

With this enabled, if a URL is used inside a message and is not given a title by the author, where possible the linked page's title will be fetched and used instead.

You can enter a format for the title. `{title}` will be replaced with the fetched page title and `{url}` will be replaced with the original URL. If no format is entered, the title itself will be displayed.

- **Option ID:** `urlToPageTitle`
- **Type:** On or off, with text
- **Default:** Off; `{title}`
- **Also in:** **Setup > Options > Search engine optimization (SEO)**
- **Read more:** [Embed media and links](../../using/editor/embed-media.md), [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md)

## Unfurl URL to a rich preview automatically {#urlToRichPreview}

If a URL is inserted into a post it can automatically be "unfurled" to display a rich preview of the link contents, such as title, description and image.

- **Option ID:** `urlToRichPreview`
- **Type:** On or off
- **Default:** On
- **Read more:** [Embed media and links](../../using/editor/embed-media.md), [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md)

## Convert internal URL to embed {#urlToEmbedResolver}

If an internal URL is inserted into a post it can be automatically converted to an embedded rich preview.

- **Option ID:** `urlToEmbedResolver`
- **Type:** On or off
- **Default:** On
- **Read more:** [Add an embed resolver handler](../../../devs/guides/content/embed-your-content.md), [Embed a post or thread from the board](../../using/editor/embed-board-content.md)

## Convert Markdown-style content to BB code {#convertMarkdownToBbCode}

If enabled, some Markdown styling will automatically be converted to BB code when saved. Markdown is a simple method for adding formatting by using common patterns such as changing \*example\* into italics. This can make adding formatting to messages easier, but it can sometimes cause unexpected formatting changes.

- **Option ID:** `convertMarkdownToBbCode`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Format text in the editor](../../using/editor/format-text.md)

## Show online status indicator {#showMessageOnlineStatus}

If enabled, messages will display an icon if the author is currently online.

- **Option ID:** `showMessageOnlineStatus`
- **Type:** On or off
- **Default:** On
- **Read more:** [Hide your online status and activity](../../using/settings/hide-your-online-status.md)

## Show signatures to guests {#guestShowSignatures}

In order to maximise your 'signal to noise' ratio when displaying threads to guests, you may hide your members' signatures.

- **Option ID:** `guestShowSignatures`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Search engine optimization (SEO)**
- **Read more:** [Edit your signature](../../using/profiles/edit-your-signature.md)

## Emoji style {#emojiStyle}

Emojis can look vastly different depending on which device you are using. Older devices may not support emoji at all. We can replace native device emoji (or missing emoji) with one of the artwork sets.

**Note:** Image emojis will only be displayed in areas which support rich text input.

- **Option ID:** `emojiStyle`
- **Type:** One of: Emoji by JoyPixels; Twemoji by Twitter; Native device emoji (where supported)
- **Default:** Emoji by JoyPixels
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)

## Emoji source {#emojiSource}

If you have chosen a value above other than "native" (which will always be served from the device, if available) then you may choose from which source to serve the emoji artwork from.

By default, we will always serve the graphics from the preferred CDN, though if you wanted to download the artwork and host it yourself, or use a different CDN, you can specify the path here.

- **Option ID:** `emojiSource`
- **Type:** One of: Serve from preferred CDN; Host from following location
- **Default:** Serve from preferred CDN
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Convert short code to emoji / smilies {#shortcodeToEmoji}

If enabled, common `:short_code:` will be converted to emoji and, where supported, we will display suggestions as you type. If an emoji and smilie share the same short code, the smilie will be used.

- **Option ID:** `shortcodeToEmoji`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)

## Show emoji in smilie menu {#showEmojiInSmilieMenu}

If enabled, the smilie menu will display a categorised list of all emoji in addition to your custom smilies.

- **Option ID:** `showEmojiInSmilieMenu`
- **Type:** On or off
- **Default:** On

## Enable GIPHY support {#giphy}

If enabled, users will be able to search for GIFs while composing messages using the rich-text editor. Powered by [GIPHY](https://giphy.com/).

- **Option ID:** `giphy`
- **Type:** On or off, with more settings
- **Default:** Off
- **Read more:** [Set up GIPHY](../../running/forums-and-content/posting/set-up-giphy.md), [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)

## Maximum message length {#messageMaxLength}

The maximum number of characters that can be in a message. This includes BB code. Setting this value too large or disabling it entirely may cause performance issues and is not recommended.

- **Option ID:** `messageMaxLength`
- **Type:** A whole number, 0 or more
- **Default:** 10000
- **Read more:** [Reply to a thread](../../using/posting/reply-to-a-thread.md)

## Maximum profile message length {#profilePostMaxLength}

The maximum number of characters that can be in a profile post or comment. Setting this value too large or disabling it entirely may cause performance issues and is not recommended.

- **Option ID:** `profilePostMaxLength`
- **Type:** A whole number, 0 or more
- **Default:** 420
- **Read more:** [Post on profiles](../../using/profiles/post-on-profiles.md)

## Messages per page {#messagesPerPage}

When there are more messages to display than this number, they will be separated into page 2, page 3 etc.

- **Option ID:** `messagesPerPage`
- **Type:** A whole number from 5 to 100
- **Default:** 20
- **Read more:** [Read and reply to direct messages](../../using/direct-messages/read-and-reply.md), [Read a thread](../../using/forums/read-a-thread.md), [Threads and posts](../../concepts/content/threads-and-posts.md)

## Minimum time between messages {#floodCheckLength}

Users will have to wait this many seconds between posting messages. Users with the permission "Can bypass flood check" will be exempt from this option.

- **Option ID:** `floodCheckLength`
- **Type:** A whole number, 0 or more, in seconds
- **Default:** 30 seconds
- **Also in:** **Setup > Options > System and performance**
- **Read more:** [You can't post or reply](../../using/posting/cant-post-or-reply.md), [Reply to a thread](../../using/posting/reply-to-a-thread.md)

## Minimum time between discussions {#floodCheckLengthDiscussion}

Users will have to wait this many seconds between posting new discussions (threads, direct messages etc.). If this option is set to 0, the value for 'minimum time between messages' will be used.

- **Option ID:** `floodCheckLengthDiscussion`
- **Type:** A whole number, 0 or more, in seconds
- **Default:** 180 seconds
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > System and performance**

## Maximum images per message {#messageMaxImages}

Use 0 to allow an unlimited amount of images per message.

- **Option ID:** `messageMaxImages`
- **Type:** A whole number, 0 or more
- **Default:** 20

## Allowed code BB code block languages {#allowedCodeLanguages}

The languages defined here will be available to use inside code BB code with the format of `[CODE=xxxx]`.

- **Option ID:** `allowedCodeLanguages`
- **Type:** Text, on several lines
- **Default:** `apacheconf`, `applescript`, `aspnet`, `bash`, `c`, `clike`, `coffeescript`, `cpp`, `csharp`, `css`, `diff`, `git`, `html`, `http`, `ini`, `java`, `javascript`, `json`, `jsx`, `less`, `makefile`, `markdown`, `nginx`, `objectivec`, `perl`, `php`, `python`, `ruby`, `sass`, `scss`, `sql`, `svg`, `swift`, `wiki`, `xml`, `yaml`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Lightbox displays all attached thumbnails on page](./attachment.md#lightBoxUniversal)
- [Image and link proxy](./image-and-link-proxy.md#imageLinkProxy)
- [Maximum media embeds per message](./media-embedding.md#messageMaxMedia)
- [Auto-embed media links](./media-embedding.md#autoEmbedMedia)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)
- [Reply to a thread](../../using/posting/reply-to-a-thread.md)
- [Quote posts](../../using/editor/quote-posts.md)
- [Embed media and links](../../using/editor/embed-media.md)
- [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
