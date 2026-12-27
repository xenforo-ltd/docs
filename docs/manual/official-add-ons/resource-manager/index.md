---
title: XenForo Resource Manager
description: "What the add-on is for: files, downloads, paid items and article-like content listed separately from forum discussion."
type: explanation
covers:
  - concept:XFRM:resource-manager
  - acp-navigation:XFRM:xfrm
  - route:XFRM:public:resources
replaces:
  - /manual/official-addons/resource-manager
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo Resource Manager is an official [add-on](../../concepts/board/add-ons.md) that gives a [board](../../concepts/board/index.md) a separate area for things members share, such as files to download, items for sale and guides. Each one is called a resource, and it has a page of its own. Administrators set the area up, members use it and add to it, and [moderators](../../moderating/concepts/moderators.md) look after what's posted.

## Differences from a forum

In a [forum](../../concepts/forums/index.md), a file is attached to one post in a [thread](../../concepts/content/threads-and-posts.md), and the conversation carries on below it. The Resource Manager puts the content first. A resource's page shows its description, its ratings and [reviews](./concepts/reviews-and-ratings.md) and, if there's something to download or buy, a button for it. When the author has news or a new file, they add an [update or a new version](./concepts/versions-and-updates.md) to the same resource.

For example, a board about a game could list maps made by its members. Someone looking for a map can compare ratings and download the latest version, without reading through a thread to find it.

A resource can still have a discussion alongside it. For each [resource category](./concepts/categories.md), a section of the Resource Manager, an administrator can choose a forum where XenForo starts a [discussion thread](./concepts/discussion-threads.md) for every resource added. The resource and its thread link to each other.

## Types of resource

There are four [resource types](./concepts/resource-types.md):

- **Uploaded file:** one or more files stored on your board.
- **External download:** a link to a file on another site.
- **External purchase:** a price and a link to buy the item on another site. XenForo doesn't take the payment. See [Paid resources](./concepts/paid-resources.md).
- **Fileless:** no file at all. The description is the content, which suits guides and other articles.

## Where it appears

On the board, the add-on adds a **Resources** tab to the navigation at the top of the page. On a narrow screen, it's in the [menu](../../using/getting-around/get-around-the-board.md). The tab opens a page, at an address ending in `resources/`, that lists resources from every category you're allowed to see. People without the **View resources** [permission](./concepts/permissions.md) don't see the tab.

In the [admin control panel](../../running/system/admin-control-panel/index.md), the add-on adds a **Resources** menu. It holds the categories, the resource [prefixes](../../concepts/content/thread-prefixes.md) (labels shown before a title) and the [custom fields](../../concepts/content/custom-fields.md) for resources and for reviews. You need the **Manage resources** [admin permission](../../concepts/groups-and-permissions/administrators.md) to see it. The add-on's [options](./reference/options.md) are at **Setup > Options > XenForo Resource Manager**.

## Installation and first setup

The Resource Manager isn't part of XenForo itself. For a self-hosted board, [buy it for your license](../../account/licenses/buy-add-ons-and-extras.md), then [install it](../../running/system/add-ons/install-official-add-ons.md).

:::note[XenForo Cloud]
On XenForo Cloud, the Resource Manager is included in every plan. If it isn't installed on your board, go to **Add-ons > Add-ons** in the admin control panel, find it under **Installable add-ons** and select **Install**.
:::

A newly installed Resource Manager has one category, **Example category**, which accepts all four types and doesn't start discussion threads. Its permissions are copied from similar ones for forums: for example, a [user group](../../concepts/groups-and-permissions/user-groups.md) that can start threads can also add resources. [Check these permissions](./running/set-up-resource-permissions.md) and [create your own categories](./running/create-a-category.md) before you tell members about it.

## Guides for each role

- [The Resource Manager for members](./using/index.md): browse, download, buy, review and watch resources
- [Resources for authors](./publishing/index.md): add a resource, release updates and reply to reviews
- [Resource Manager moderation](./moderating/index.md): approve, edit, move and delete members' resources
- [Resource Manager administration](./running/index.md): set up categories, permissions, prefixes, fields and uploads
- [Resource Manager concepts](./concepts/index.md): how categories, types, versions, reviews and teams work
- [Resource Manager reference](./reference/index.md): lists of its options, permissions and other parts

## Related

- [Article forums](../../concepts/forums/article-forums.md): publish articles in a forum, with replies as comments, without this add-on
- [XenForo Media Gallery](../media-gallery/index.md): the official add-on for images, video and audio
- [Import from another Resource Manager](./running/import-from-another-resource-manager.md): bring resources over from another XenForo board
- [Official add-ons](../index.md)
