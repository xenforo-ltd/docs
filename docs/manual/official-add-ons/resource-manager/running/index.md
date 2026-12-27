---
title: Resource Manager administration
description: Set up Resource Manager categories, permissions, prefixes, fields, reviews and file uploads.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[XenForo Resource Manager](../index.md) is an [add-on](../../../concepts/board/add-ons.md) that gives your board a place for members' files, items for sale and guides, called resources. These pages are for administrators who set it up and look after it. You need the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md) for most of them.

The Resource Manager's own pages are in the **Resources** section of the [admin control panel](../../../running/system/admin-control-panel/index.md). Its options are under **Setup > Options > XenForo Resource Manager**, and what members can do with resources is set with your other [permissions](../../../concepts/groups-and-permissions/permissions.md).

A new Resource Manager works as soon as you install it. It has one category, called "Example category", and on a board with XenForo's standard permissions, logged-in members can add resources to it. Before you tell members about it, rename that category or replace it, and check the permissions and which files can be uploaded.

## Build the categories

A [resource category](../concepts/categories.md) is a section of the Resource Manager. It holds resources, groups other categories, or does both.

- [Create a resource category](./create-a-category.md)
- [Manage resource categories](./manage-categories.md): sort, edit or delete them
- [Choose a category's resource features](./choose-category-features.md): version numbers, support links and required tags
- [Create discussion threads automatically](./create-discussion-threads-automatically.md): start a forum [thread](../../../concepts/content/threads-and-posts.md) for each new resource
- [Feature new resources automatically](./auto-feature-a-category.md): show everything added to a category in your board's [featured content](../../../using/finding-content/featured-content.md)

## Decide what members can do

- [Set up resource permissions](./set-up-resource-permissions.md): for every category
- [Set resource category permissions](./set-category-permissions.md): for one category, including making it private
- [Hold resources for approval](./hold-resources-for-approval.md): have a [moderator](../../../moderating/concepts/moderators.md) check them first
- [Control which files can be uploaded](./control-file-uploads.md)
- [Configure how reviews work](./configure-reviews.md)

## Ask for more details

- [Create resource prefixes](./create-resource-prefixes.md): labels shown before a resource's title
- [Create custom resource fields](./create-resource-fields.md): extra details about a resource, such as the software it works with
- [Create resource review fields](./create-review-fields.md): extra questions for reviewers

## Show resources around your board

- [Show resources in widgets](./show-resource-widgets.md): [widgets](../../../concepts/board/widgets.md) are blocks of content that you place around your board
- [Add resources to activity summaries](./add-resources-to-activity-summary.md): the emails sent to members who haven't visited for a while

## Import and maintain resources

- [Import from another Resource Manager](./import-from-another-resource-manager.md): bring resources over from another XenForo board
- [Rebuild resource data](./rebuild-resource-data.md): fix wrong counts and other stored information

## Related

- [Resource Manager concepts](../concepts/index.md): how categories, types, versions and reviews fit together
- [Resource Manager moderation](../moderating/index.md): deal with what members add
- [Resource Manager reference](../reference/index.md): every option, permission and widget
