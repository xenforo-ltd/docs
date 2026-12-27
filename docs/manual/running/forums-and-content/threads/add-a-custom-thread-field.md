---
title: Add a custom thread field
description: Add a field members fill in when they start a thread in chosen forums, shown above or below the first post.
type: how-to
covers:
  - acp-task:XF:add-a-custom-thread-field
  - acp-navigation:XF:threadFields
  - route:XF:admin:custom-thread-fields
replaces:
  - /manual/forums/thread-fields
  - /manual/forums/threads/thread-fields
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A custom thread field asks for a specific detail when a member starts a [thread](../../../concepts/content/threads-and-posts.md), such as a price in a marketplace [forum](../../../concepts/forums/index.md) or a version number in a support forum. The answer has its own label on the thread, so readers don't have to search the text for it. Replies don't have fields. Adding one is a task for an administrator with the **Manage threads and posts** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Decide which field type you need. [Custom fields](../../../concepts/content/custom-fields.md) describes each one, and the changes you can make later.
- If you want readers to list only the threads with a certain value, [create a thread prefix](./create-a-thread-prefix.md) instead. Members can't filter a forum by a custom field.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Thread properties > Custom thread fields**.
2. Select **Add field**.
3. In **Field ID**, enter a name for XenForo to use internally, such as `price`. Use up to 25 letters, numbers and underscores. You can't change it later.
4. Enter a **Title**, which is the label members and readers see. If you want, add a **Description** to tell members what to enter. It appears with the field on the form.
5. In **Display location**, choose where the answer appears on the thread:
   - **Before message** or **After message**: in the first post, above or below its text
   - **Thread status block**: in a box above the posts, on every page of the thread
6. If you have several fields, set **Display order**. In each location, [lower numbers come first](../../../concepts/board/display-order.md).
7. In **Applicable forums**, select the forums that use the field. To select more than one, hold Ctrl (Command on a Mac) while you select. Until you choose a forum, the field isn't used anywhere.
8. Choose a **Field type**, then fill in the options for it:
   - **For the text boxes**, use **Options for text fields** to check what members enter. For a price, select **Number** under **Value match requirements**. **Maximum length** limits the number of characters.
   - **For the types with a list of choices**, enter each choice under **Possible choices**. The first box is the value XenForo stores: up to 25 letters, numbers and underscores. The second is the text people see. Another row appears as you type.
   - **Star rating** has no options.
9. Under **General options**, select **Field is required** if members can't post without an answer. To limit who can fill the field in, choose **Selected user groups** under **Editable by user groups**. Members outside those [user groups](../../../concepts/groups-and-permissions/user-groups.md) aren't asked for it, even when it's required. This doesn't hide the answer: everyone who can read the thread sees it.
10. If you know HTML and want to change how the answer looks, for example to turn it into a link, use **Value display HTML** and **Wrapper display HTML**. Otherwise, leave them empty.
11. Select **Save**.

Existing threads have no answer until someone edits them and fills it in.

## Check that it worked

On the board, open one of the forums you chose and start a thread. The field is on the full posting form, below the message box. The shorter form at the top of a thread list shows only required fields. Its **More options...** button opens the full one.

Fill in the field and post the thread. The answer appears in the location you chose. A field left empty isn't shown.

## Undo the change

To stop using a field but keep the answers, edit it and select only **(None)** in **Applicable forums**. The field and its answers disappear from the board. If you select the forums again later, the answers come back, except on threads that were moved to another forum in the meantime.

To remove the field completely:

1. In the **Custom thread fields** list, select the delete icon next to the field.

   :::danger
   Deleting a field also deletes the answers to it on every thread. This can't be undone.
   :::

2. Select **Delete**.

## Related

- [Create a forum](../nodes/create-a-forum.md): a forum's own form also lists the fields it can use, under **Available fields**
- [Start a new thread](../../../using/posting/start-a-thread.md): what members see
- [Add a custom user field](../../members/profiles-and-trophies/add-a-custom-user-field.md): ask for information about a member instead
