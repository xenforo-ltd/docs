---
title: Create a reaction
description: Add a reaction with its image and score, or edit, disable and reorder reactions.
type: how-to
covers:
  - acp-task:XF:create-a-reaction
  - acp-navigation:XF:listReactions
  - route:XF:admin:reactions
replaces:
  - /manual/content/attributes/reactions
  - /manual/content/reactions
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[Reactions](../../../concepts/content/reactions.md), such as **Like** and **Love**, let members respond to a [post](../../../concepts/content/threads-and-posts.md) with one click. Each has a picture and a score, which counts toward the reaction score of the member who wrote the post. A new board has six reactions. You can add your own, and change, reorder or turn off the ones you have. You need to be an administrator with the **Manage reactions** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- To delete a reaction, [back up your board](../../../installing/back-up-and-move/back-up.md) first. Deleting it removes it from every post, and you can't get those reactions back.
- Choose a picture: an emoji, or an image of your own. An image of 32 by 32 pixels matches the size of the built-in reactions. The image can be a GIF, JPEG, PNG, SVG or WebP file.

## Steps

### Add a reaction

1. In the admin control panel, go to **Content > Reactions > Reactions**.

2. Select **Add reaction**.

3. Enter a **Title**, such as "Thanks". Members see it as the reaction's name.

4. If you want, choose a **Text color** for the name when someone has given this reaction.

5. Choose a **Reaction score**: **Positive** (+1), **Neutral** (0), **Negative** (-1), or **Custom score** to enter another whole number. Read [Reactions and reaction score](../../../concepts/content/reactions.md) before you choose a negative score.

6. Set **Display order**, which decides where the reaction goes among the others: [lower numbers come first](../../../concepts/board/display-order.md). On a new board, **Like** has 100 and the last reaction, **Angry**, has 600, so enter 700 to put yours at the end.

7. Leave **Reaction is active** selected.

8. Add the picture, using only one of these:

   - **Emoji replacement**: enter an emoji, or its short name, such as `:clap:`.
   - **Image replacement URL**: select the upload icon at the end of the box and choose your image, or enter the image's address. For sharper pictures on high-resolution screens, also upload a version twice the size in **2x image replacement URL**. Give the two files different names, because an upload replaces an earlier one with the same name.

   If your image is a sprite sheet (one file that holds several pictures), also select **Enable CSS sprite mode with the following parameters** and enter the size and position of the picture you want.

9. Select **Save**.

### Change or reorder reactions

- **To change a reaction,** select it in the list, edit it and select **Save**. If you change its score, XenForo recalculates every member's reaction score, including for reactions already given.
- **To reorder reactions,** select **Sort** at the top of the page, drag them into order and select **Save**.

### Turn off or delete a reaction

Turning off a reaction is usually better than deleting it. Members can't choose it and it's hidden on posts, but the points it already gave are kept, and you can turn it on again. **Like** is the default reaction, so it can't be turned off or deleted.

To turn a reaction off, use the switch beside it in the list.

:::danger
Deleting a reaction removes it from everything members have given it to, and takes away the points it gave. This can't be undone.
:::

To delete a reaction, select the delete icon beside it, then select **Delete**.

## Check that it worked

On the board, find a post by another member and point to **Like** below it. On a touchscreen, touch and hold **Like**. Your reaction is in the row of pictures that appears, in the place you gave it.

If you can't see **Like**, you may not have permission to react there, or the post may be your own.

## Undo the change

Turn off the reaction you added, or delete it if nobody has used it. To undo a change to a score, set the old score again.

## Related

- [Reactions and reaction score](../../../concepts/content/reactions.md): what scores are used for
- [React to content](../../../using/posting/react-to-content.md): how members give a reaction
- [Remove a member's reactions](../../members/users/remove-a-members-reactions.md)
