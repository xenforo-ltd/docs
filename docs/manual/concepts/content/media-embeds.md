---
title: Media embeds, oEmbed and URL unfurling
description: How pasted links become embedded media or rich previews, and the difference between BB code media sites, oEmbed and unfurling.
type: explanation
covers:
  - concept:XF:media-embeds-and-unfurling
replaces:
  - /manual/content/embeds
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

When a member pastes a link into a message, XenForo can show more than the link itself: a video that plays on the page, a card with the linked page's title and picture, or the post it points to. Members get this without doing anything. Administrators choose which kinds are on, and which sites can be embedded.

## What a pasted link becomes

XenForo looks at each pasted link when the message is posted, and uses the first of these that fits:

1. **An embedded player, or a post from another website**, if the link is to a [media site](#bb-code-media-sites) the board knows, such as YouTube. This works anywhere in the message.
2. **An embedded preview of your own content**, if the link is on a line of its own and leads to a [thread or post](./threads-and-posts.md) or a profile post on your board. Only people who are allowed to see that content see the preview. Others see a link.
3. **A rich preview** (see [URL unfurling](#url-unfurling)), if the link is on a line of its own and leads anywhere else.
4. **An ordinary link**, in every other case.

A link that has its own text, such as "our rules", always stays an ordinary link.

## BB code media sites

A [BB code](./bb-code.md) media site is a set of rules for one website: what its links look like, and the HTML that shows its content. XenForo comes with 18, including YouTube, Vimeo, Spotify, Instagram, TikTok and X. You can turn each one off, and [add others](../../running/forums-and-content/posting/add-a-media-site.md), at **Content > BB code > BB code media sites** in the admin control panel.

In the message, XenForo replaces a matching link with a `[MEDIA]` tag that holds the site's name and the ID of the video, song or post. Members can also use the **Media** button on the editor's toolbar.

Each embed loads content from the other website, so a message can hold only a limited number: 5, unless you change it. If you set [cookie consent](../../running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md) to its advanced mode, visitors are asked to accept third-party cookies before an embed loads.

## oEmbed

For some websites, the link alone isn't enough to build the embed. A media site can then use oEmbed, an open format that lets one website ask another how to show a link. It's one way a media site can work, rather than a separate feature that members see. The built-in media sites for Bluesky, Flickr, Reddit, SoundCloud, TikTok, Tumblr and X use it. XenForo keeps a copy of each answer, so it doesn't have to ask every time. The [oEmbed log](../../running/system/logs-and-maintenance/view-the-oembed-log.md) shows what it fetched.

## URL unfurling

Unfurling turns a link into a rich preview: a box with the linked page's title, description, picture and icon. It needs no rules for the website, so it can work for any public page. Unlike an embed, it only describes the page: the reader selects it to go there.

The preview is filled in the first time somebody views the message, which is why it can show a loading symbol for a moment. Your server fetches the linked page and reads the details that the page gives about itself. If the page can't be reached or has no title, the message shows an ordinary link. XenForo fetches the details again when a message is viewed and they're more than 30 days old.

The picture in a preview comes from the other website, unless you turn on the [image and link proxy](../system/image-and-link-proxy.md), which passes it through your server.

## The options

You control each kind of link separately, under **Setup > Options** in the admin control panel:

| Option | Option group | What it controls | Default |
| --- | --- | --- | --- |
| **Auto-embed media links** | **Media embedding** | Whether links to media sites become embeds, and whether the link is kept below them | On, without the link |
| **Maximum media embeds per message** | **Media embedding** | How many embeds one message can hold | 5 |
| **Convert internal URL to embed** | **Messages** | Previews of content on your own board | On |
| **Unfurl URL to a rich preview automatically** | **Messages** | Rich previews of other pages | On |
| **Convert URLs to page titles** | **Messages** | Whether an ordinary link shows the linked page's title in place of its address | Off |

The two **Media embedding** options appear only after you [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

Most changes affect only messages posted or edited afterwards, because XenForo converts links when a message is saved. There are two exceptions. If you turn off rich previews, the existing ones become ordinary links. If you turn off or delete a media site, its embeds disappear from existing messages and leave nothing in their place.

## Related

- [Embed media and links](../../using/editor/embed-media.md)
- [Embed a post or thread from the board](../../using/editor/embed-board-content.md)
- [Add a BB code media site](../../running/forums-and-content/posting/add-a-media-site.md)
- [Test URL unfurling](../../running/system/logs-and-maintenance/test-url-unfurling.md)
- [Link previews don't appear](../../troubleshooting/features/link-previews-missing.md)
- [Media embedding options](../../reference/options/media-embedding.md)
