---
title: Turn off similar threads in some forums
description: Stop suggesting existing threads to members who start a thread in certain forums, and hide the widget there.
type: how-to
covers:
  - acp-task:XFES:exclude-forums-from-suggestions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

With [XenForo Enhanced Search](../index.md), members see [similar threads](./index.md) as they type the title of a new [thread](../../../concepts/content/threads-and-posts.md), in case one already covers their subject. In some [forums](../../../concepts/forums/index.md), such as one for introductions or games, that isn't useful. An administrator with the **Manage options** or **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md) can turn the suggestions off for those forums and leave them on elsewhere, and, with more permissions, hide the similar threads shown on their thread pages.

## Before you start

You need one of these admin permissions to turn off suggestions:

- **Manage options**, to choose several forums at once
- **Manage nodes**, to change one forum in its own settings

Both ways change the same list, so use whichever is quicker. To hide the widget as well, you also need **Manage widgets**, and **Manage nodes** to look up each forum's number.

## Steps

### Choose several forums at once

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**.
2. Under **Search options**, find **Do not suggest similar threads when composing in the following forums**.
3. Select each forum you want to leave out. To select more than one, or to keep those already selected, hold Ctrl (Command on a Mac) as you select.
4. Select **Save** at the end of the **Search options** block.

### Change one forum

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.
2. Select **Advanced options** to open that part of the form.
3. Clear **Display similar threads suggestions when creating new threads in this forum**.
4. Select **Save**.

The setting applies to that forum only. Forums inside it keep their own.

### Hide the widget in the same forums

The steps above affect only the suggestions for new threads. The **Similar threads** block that people see while reading a thread is a [widget](../../../concepts/board/widgets.md), and it needs a display condition: an expression in [template syntax](../../../concepts/styles-and-languages/template-syntax.md) that must be true for the widget to appear.

1. Go to **Forums > Nodes**, then select the forum.

2. Note the number after the forum's name in your browser's address bar, such as `5` in `support.5/edit`.

3. Go to **Appearance > Widgets**, then select **XFES: Similar threads**.

4. In **Display condition**, enter this, with your forum's number in place of `5`:

   ```html
   $context.thread.node_id != 5
   ```

   For several forums, list their numbers:

   ```html
   !in_array($context.thread.node_id, [5, 8])
   ```

5. Select **Save**.

## Check that it worked

Open the forum on your board, start a new thread and type a title that matches an existing one. Nothing should appear under the title. The same title in another forum should still bring up suggestions, which can include threads from the forum you left out.

If you changed the widget, open a thread in the forum. The **Similar threads** block should be gone.

## Undo the change

Select **Display similar threads suggestions when creating new threads in this forum** again in the forum's settings, or hold Ctrl (Command on a Mac) and select the forum in the list to clear it. For the widget, empty **Display condition**.

## Related

- [Configure similar threads](./configure-similar-threads.md): turn suggestions or the widget off for the whole board
- [Edit a node](../../../running/forums-and-content/nodes/edit-a-node.md): the forum's other settings
- [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md)
