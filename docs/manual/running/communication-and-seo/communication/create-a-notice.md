---
title: Create a notice
description: Show a message as a block, scrolling, floating or bottom-fixed notice to the users and pages that match criteria.
type: how-to
covers:
  - acp-task:XF:create-a-notice
  - acp-navigation:XF:notices
  - route:XF:admin:notices
replaces:
  - /manual/communication/notices
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A notice is a message that appears on your board's pages, such as news of planned maintenance or a welcome for new members. You choose who sees it, on which pages and for how long. You need to be an administrator with the **Manage notices** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Communication > Notices**.

2. Select **Add notice**.

3. In **Title**, enter a name that helps you recognize the notice in the list. Visitors don't see it unless you put `{title}` in the message.

4. In **Message**, enter the text. You can use HTML. XenForo replaces `{name}` with the visitor's username (or "Guest" if they aren't logged in). For example:

   ```html
   Hello {name}. The board will be offline on Sunday from 09:00 to 10:00 UTC.
   ```

5. In **Display image**, you can add the visitor's own avatar (profile picture) or a picture that you upload.

6. In **Display styling**, choose the colors. **Other, using custom CSS class name** is for a class you've defined in your [custom CSS](../../appearance/styles/add-custom-css.md).

7. In **Visibility**, you can hide the notice on narrow screens.

8. In **Notice type**, choose where it appears:

   | Type | Where it appears |
   | --- | --- |
   | **Block** | At the top of the page |
   | **Scrolling** | At the top of the page. If a visitor has more than one, they share the space and take turns. |
   | **Floating** | In the bottom right corner, over the page |
   | **Fixed** | Across the full width of the bottom of the page |

   For a floating notice, you can also set how long it waits before it appears and how long it stays. Both are in milliseconds, so 5 seconds is `5000`. A display duration of 0 keeps it on screen until it's dismissed.

9. Under **Options**, clear **Notice may be dismissed** if people shouldn't be able to close the notice. If they can, and it's a floating notice with a display duration, **Automatically dismiss notice when it is faded out** stops it from coming back after they've seen it.

10. In **Display order**, enter a number. Notices of the same type appear from the lowest number to the highest (see [Display order](../../../concepts/board/display-order.md)).

11. Choose who sees it, and where, on the other tabs. If you select nothing, everyone sees it on every page. Everything you select has to be true: see [User and page criteria](../../../concepts/board/criteria.md).
    - **User criteria** are about the person, and **User field criteria** are about their answers in your [custom user fields](../../../concepts/content/custom-fields.md). For example, **User is a guest** shows the notice only to people who aren't logged in.
    - **Page criteria** is about the page and the time. To show the notice between two dates, select both **Current date and time is after** and **Current date and time is before**. For each, you choose the visitor's time zone or one that you select. To show it only in some forums, use **Page is within nodes**: forums are one type of [node](../../../concepts/forums/index.md), the building blocks of your board.

12. Select **Save**.

## Check that it worked

The notice is in the list, under its type, with its switch on. Open a page on the board that matches your criteria. If you chose criteria that you don't match yourself, such as **User is a guest**, look in a private browser window.

If the notice doesn't appear, check that:

- the **Enable notices system** option, below the list of notices, is selected. Changing it needs the **Manage options** admin permission.
- you haven't dismissed the notice. You can [reset it](./show-a-dismissed-notice-again.md).
- the list doesn't say that the notice "may contain page criteria which is no longer matched". That means it's limited to a part of the board that no longer exists, for example because you removed an [add-on](../../../concepts/board/add-ons.md).

## Undo the change

To hide a notice and keep it for later, turn off its switch in the list. To remove it for good, select the delete icon next to it, then **Delete**.

## Related

- [Criteria](../../../reference/criteria.md): every user and page criterion
- [Read and dismiss notices](../../../using/getting-around/dismiss-notices.md): what members can do with a notice
- [Send an alert to members](./send-an-alert.md): reach members one time instead

