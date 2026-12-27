---
title: Sharing options
description: The options under Setup > Options > Sharing, with what each one controls.
type: reference
covers:
  - option:XF:blueskyShare
  - option:XF:emailShare
  - option:XF:embedCodeShare
  - option:XF:facebookLike
  - option:XF:linkShare
  - option:XF:linkedinShare
  - option:XF:pinterestShare
  - option:XF:redditShare
  - option:XF:tumblrShare
  - option:XF:tweet
  - option:XF:webShare
  - option:XF:whatsAppShare
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 21
---

These [options](../../concepts/board/options.md) are in the **Sharing** group. Administrators change them in the admin control panel at **Setup > Options > Sharing**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable embed code sharing {#embedCodeShare}

If enabled, the share tooltip for each content will display the HTML code that can be used to embed that content on external sites, where supported.

- **Option ID:** `embedCodeShare`
- **Type:** On or off
- **Default:** On
- **Read more:** [Share a thread or post](../../using/posting/share-content.md)

## Enable Facebook share button {#facebookLike}

If this feature is enabled, a Facebook button will be displayed on various pages including the thread view page, allowing Facebook users to share it with their Facebook friends.

- **Option ID:** `facebookLike`
- **Type:** On or off
- **Default:** On

## Enable X share button {#tweet}

Enabling this button will allow your visitors to share pages easily using their X account.

You may also specify up to two X accounts to recommend to visitors after they use the post button. [developer.x.com](https://developer.x.com/en/docs/twitter-for-websites/web-intents/overview)

- **Option ID:** `tweet`
- **Type:** On or off, with more settings
- **Default:** On; Via account: Empty; Related account: Empty

## Enable Bluesky share button {#blueskyShare}

The Bluesky share button lets your users share pages to Bluesky.

- **Option ID:** `blueskyShare`
- **Type:** On or off
- **Default:** On

## Enable LinkedIn share button {#linkedinShare}

The LinkedIn share button lets your users share pages to their LinkedIn connections.

- **Option ID:** `linkedinShare`
- **Type:** On or off
- **Default:** On

## Enable Reddit share button {#redditShare}

The Reddit share button allows your users to share your content quickly and easily directly to Reddit.

- **Option ID:** `redditShare`
- **Type:** On or off
- **Default:** On

## Enable Pinterest share button {#pinterestShare}

This button will let your users pin your content to any Pinterest board.

- **Option ID:** `pinterestShare`
- **Type:** On or off
- **Default:** On

## Enable Tumblr share button {#tumblrShare}

The Tumblr share button lets your users share pages to Tumblr.

- **Option ID:** `tumblrShare`
- **Type:** On or off
- **Default:** On

## Enable email share button {#emailShare}

If a user clicks this button the user will be prompted to create a new email using their default email client.

- **Option ID:** `emailShare`
- **Type:** On or off
- **Default:** On
- **Read more:** [Share a thread or post](../../using/posting/share-content.md)

## Enable WhatsApp share button {#whatsAppShare}

If a user clicks this button WhatsApp will open a list of users with whom to share the current page URL and title.

- **Option ID:** `whatsAppShare`
- **Type:** On or off
- **Default:** On

## Enable web share button {#webShare}

On supported devices, this button will open the browser's web share prompt, allowing users to share the current page to other applications.

- **Option ID:** `webShare`
- **Type:** On or off
- **Default:** On
- **Read more:** [Share a thread or post](../../using/posting/share-content.md)

## Enable link share button {#linkShare}

When clicked, the current page link will be copied to the clipboard.

- **Option ID:** `linkShare`
- **Type:** On or off
- **Default:** On

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Allow external embedding of content](./media-embedding.md#allowExternalEmbed)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Share a thread or post](../../using/posting/share-content.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
