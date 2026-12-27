---
title: Create custom resource fields
description: Add extra fields, choose where they display and which categories use them.
type: how-to
covers:
  - acp-task:XFRM:resource-fields
  - acp-navigation:XFRM:xfrmFields
  - route:XFRM:admin:resource-manager/fields
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A resource field is a [custom field](../../../concepts/content/custom-fields.md) for [XenForo Resource Manager](../index.md): an extra question that authors answer about each resource they add, such as which software versions it works with. The answer appears with its own label on the resource's page. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the resource categories](./create-a-category.md) first. You choose which ones use each field.
- If you want people to list only the resources with a certain value, [create a resource prefix](./create-resource-prefixes.md) instead. The resource list can't be filtered by a custom field.

## Steps

1. In the admin control panel, go to **Resources > Resource fields**.

2. Select **Add field**.

3. In **Field ID**, enter a name for XenForo to use internally, such as `works_with`. Use up to 25 letters, numbers and underscores. You can't change it later.

4. Enter a **Title**, which is the label people see, and, if you want, a **Description** to help authors answer.

5. In **Display location**, choose where the answer appears on the resource's page:

   - **Above resource description** or **Below resource description**: with the description
   - **Above resource rating** or **Below resource rating**: beside the description, under **Ratings**
   - **Below sidebar buttons**: beside the description, after buttons such as **Join the discussion**. Authors can fill in a field in this location only when they edit a resource, because the form for adding one leaves it out.
   - **Extra information tab**: on a tab called **Extra info**, with any other fields that use this location
   - **Own tab**: on a tab of its own, with the field's title as its name

6. If you have several fields, set **Display order**. In each location, [lower numbers come first](../../../concepts/board/display-order.md).

7. In **Applicable categories**, select the categories that use the field. To select more than one, hold Ctrl (Command on a Mac) while you select. Until you choose a category, the field isn't used anywhere.

8. Choose a **Field type**, then fill in the section for it:

   - **Options for text fields**: **Value match requirements** checks the format of the answer, such as a number or a date. **Maximum length** limits the number of characters.
   - **Options for choice fields**: under **Possible choices**, enter each choice as a value that XenForo stores and the text that people see.

9. Under **General options**, choose how the field is used:

   - **Field is required**: authors can't save the form without an answer.
   - **Viewable on resource pages**: the answer appears on the resource. This is selected for a new field. Clear it to collect an answer that isn't shown there. The author and moderators still see it when they edit the resource. The explanation under the checkbox describes what happens when it's clear, not when it's selected.

   :::warning
   Don't select **Field is required** for a field in **Below sidebar buttons**. The form for adding a resource doesn't show the field but still asks for an answer, so nobody can add a resource to those categories.
   :::

10. Leave **Value display HTML** and **Wrapper display HTML** empty, unless you know HTML and want to change how the answer looks.

11. Select **Save**.

Existing resources have no answer until someone edits them and fills it in.

## Check that it worked

On the board, open one of the categories you chose and [add a resource](../publishing/add-a-resource.md). Fill in the field and save. For a field in **Below sidebar buttons**, [edit the resource](../publishing/edit-a-resource.md) after you add it, and fill the field in there. The answer is in the location you chose. A field left empty isn't shown.

## Undo the change

To stop using a field but keep the answers, edit it and select only **(None)** in **Applicable categories**. If you select the categories again later, the answers come back, except on resources that were moved to another category in the meantime.

To remove the field completely:

1. In the **Resource fields** list, select the delete icon next to the field.

   :::danger
   Deleting a field also deletes the answers to it on every resource. This can't be undone.
   :::

2. Select **Delete**.

## Related

- [Create resource review fields](./create-review-fields.md): ask the people who review a resource, not its author
- [Add a custom thread field](../../../running/forums-and-content/threads/add-a-custom-thread-field.md): ask for details on a thread instead
- [Edit your resource](../publishing/edit-a-resource.md): how authors change their answers
