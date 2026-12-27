---
title: Create a resource category
description: Add a category, choose its allowed resource types and place it in the tree.
type: how-to
covers:
  - acp-task:XFRM:create-category
  - acp-navigation:XFRM:xfrmCategories
  - route:XFRM:admin:resource-manager/categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [resource category](../concepts/categories.md) is a section of the [Resource Manager](../index.md), such as "Maps" or "Guides". Members choose one when they add a resource. Create a category for each subject, or to group other categories. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Resources > Resource categories**, then select **Add category**. A new Resource Manager already has one called "Example category". To use that one instead, select it and give it your own title and description.

2. Enter a **Title**, up to 100 characters. You can add a **Description**, which can contain HTML. It's shown at the top of the category's page.

3. To put the category inside another one, choose it in **Parent category**. The new category follows its parent's [permissions](./set-category-permissions.md) unless you give it its own.

4. In **Display order**, enter a number. Categories with the same parent are listed from the lowest number to the highest.

5. In **Allowed resource types**, clear any [type](../concepts/resource-types.md) you don't want here. They're all selected at first.

   | Type | What members can add |
   | --- | --- |
   | **Uploaded file** | Files stored on your board |
   | **External download** | A link to a file on another site |
   | **External purchase** | A price, and a link to buy the item on another site |
   | **Fileless** | No file. The description is the content, such as a guide. |

   To use the category only to group others, clear all four. Nobody can then add resources to it.

6. Fill in any of the optional settings. Each has its own guide:
   - **Resource features** and **Minimum required tags**: [Choose a category's resource features](./choose-category-features.md)
   - The two **Always moderate** settings: [Hold resources for approval](./hold-resources-for-approval.md)
   - **Automatically feature resources posted in this category**: [Feature new resources automatically](./auto-feature-a-category.md)
   - **Automatically create thread in forum** and **Automatically created thread prefix**: [Create discussion threads automatically](./create-discussion-threads-automatically.md)
   - **Available fields**: [Create custom resource fields](./create-resource-fields.md)
   - **Available prefixes** and **Require users to select a prefix**: [Create resource prefixes](./create-resource-prefixes.md)

7. Select **Save**.

## Check that it worked

On the board, select the **Resources** tab. The category is in the **Categories** list at the side of the page. On a narrow screen, select the **Categories** button near the top to open the list. If the category is inside another, select the arrow beside that one.

Open the category. You should see an **Add resource** button, unless you cleared all the types. If the button is missing, check your own [resource permissions](./set-up-resource-permissions.md).

## Undo the change

[Delete the category](./manage-categories.md). Deleting it also deletes any resources members have added to it.

## Related

- [Manage resource categories](./manage-categories.md)
- [Set resource category permissions](./set-category-permissions.md): choose who can view it or add to it
- [Add a resource](../publishing/add-a-resource.md): what members do next
