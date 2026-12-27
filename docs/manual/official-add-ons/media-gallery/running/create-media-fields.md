---
title: Create custom media fields
description: Add extra fields to media items, choose where they show and which categories use them.
type: how-to
covers:
  - acp-task:XFMG:media-fields
  - acp-navigation:XFMG:xfmgFields
  - route:XFMG:admin:media-gallery/fields
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A media field is a [custom field](../../../concepts/content/custom-fields.md) for the [Media Gallery](../index.md): an extra question that members answer about each image, video or other item they add, such as the location of a photo. The answer appears with its own label on the item's page. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Media > Media fields**.

2. Select **Add field**.

3. In **Field ID**, enter a name for XenForo to use internally, such as `location`. Use up to 25 letters, numbers and underscores. You can't change it later.

4. Enter a **Title**, which is the label people see, and, if you want, a **Description** to help members answer.

5. In **Display location**, choose where the answer appears on the item's page:

   - **Below media item**: under the image or player, after the item's description
   - **Bottom of media info block**: at the end of the **Media information** block in the sidebar
   - **Extra info block**: in a sidebar block called **Extra information**, with any other fields that use this location
   - **New sidebar block**: in a sidebar block of its own, with the field's title as the heading

6. If you have several fields, set **Display order**. In each location, [lower numbers come first](../../../concepts/board/display-order.md).

7. In **Applicable categories**, select the [media categories](../concepts/categories.md) that use the field. To select more than one, hold Ctrl (Command on a Mac) while you select. A new field starts with **(None)** selected. Albums inside a category use that category's fields.

8. Choose a [**Field type**](../../../concepts/content/custom-fields.md#field-types), then fill in the section for it:

   - **Options for text fields**: **Value match requirements** checks the format of the answer, such as a number or a date. **Maximum length** limits the number of characters.
   - **Options for choice fields**: under **Possible choices**, enter each choice as a value that XenForo stores and the text that people see.

9. Under **General options**, choose how the field is used:

   - **Field is required**: members can't save the form without an answer.
   - **Field can be used in personal albums**: [personal albums](../concepts/albums.md) use the field too. This is selected for a new field.
   - **Field can be edited while adding media**: the field is on the form for adding media. This is selected for a new field. If you clear it, the field appears only when someone edits an existing item.

10. Leave **Value display HTML** and **Wrapper display HTML** empty, unless you know HTML and want to change how the answer looks.

11. Select **Save**.

Existing items have no answer until someone edits them and fills it in.

## Check that it worked

On the board, select **Media**, then **Add media**, and choose a category that uses the field. Upload an image. The field appears under the image's title and description. Fill it in and save, then open the item: the answer is in the location you chose. A field left empty isn't shown.

## Undo the change

To hide a field but keep its answers, go to **Media > Media fields** and select the field. Select only **(None)** in **Applicable categories**, clear **Field can be used in personal albums** and save. The answers come back if you select the categories again.

To remove the field completely:

1. Go to **Media > Media fields** and find the field.

   :::danger
   Deleting a field also deletes the answers to it on every media item. This can't be undone.
   :::

2. Select the delete icon next to the field, then select **Delete**.

## Related

- [Upload media](../posting/upload-media.md) and [Edit or delete your media](../posting/edit-or-delete-media.md): where members fill the fields in
- [Add a custom thread field](../../../running/forums-and-content/threads/add-a-custom-thread-field.md): ask for details on a thread instead
- [Create a media category](./create-a-category.md)
