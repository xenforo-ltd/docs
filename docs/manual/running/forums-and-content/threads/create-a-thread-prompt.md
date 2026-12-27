---
title: Create a thread prompt
description: Replace the default "Thread title" placeholder with your own prompts, shown at random in chosen forums.
type: how-to
covers:
  - acp-task:XF:create-a-thread-prompt
  - acp-navigation:XF:threadPrompts
  - route:XF:admin:thread-prompts
  - route:XF:admin:thread-prompts/group
replaces:
  - /manual/forums/thread-prompts
  - /manual/forums/threads/thread-prompts
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A thread prompt is the gray text in the empty title box when someone starts a [thread](../../../concepts/content/threads-and-posts.md). By default it says "Thread title". An administrator can replace it with a prompt that suggests what to write, such as "How can we improve?" in a feedback [forum](../../../concepts/forums/index.md). If a forum has more than one prompt, XenForo shows one at random each time.

## Before you start

You need the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To change the default prompt, you need **Manage languages and phrases**.

## Steps

### Add a prompt

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Thread properties > Thread prompts**, then select **Add prompt**.
2. In **Title**, enter the text to show in the title box.
3. Leave **Prompt group** and **Display order** as they are, unless you have many prompts. They only organize the lists of prompts in the control panel.
4. In **Applicable forums**, select the forums that use the prompt. To select more than one, hold Ctrl (Command on a Mac) as you select, or use **Select all**. A prompt with no forum isn't shown anywhere.
5. Select **Save**.

You can also choose a forum's prompts while you [edit the forum](../nodes/edit-a-node.md), under **Available prompts**.

### Change the forums for several prompts

1. In the list of prompts, tick the ones to change, then select **Quick set**.
2. To start from one prompt's settings, choose it in **Copy settings from**. Select **Proceed...**.
3. Under **Applicable forums**, tick **Apply forum options:** and select the forums. They replace the forums each prompt had.
4. Select **Save**.

### Group your prompts

Select **Add prompt group**, enter a **Title** and select **Save**. The group is then a choice in **Prompt group** when you add or edit a prompt. Deleting a group keeps its prompts.

### Change the default prompt

Forums with no prompts of their own show the default. To change it, select **Thread title** under **Default thread prompt**, below the list of prompts. This opens a [phrase](../../../concepts/styles-and-languages/phrases.md), a piece of XenForo's interface text, which you can then [customize](../../appearance/languages/customize-a-phrase.md).

## Check that it worked

Open the forum as a member who can start threads in it. The prompt is in the title box at the top of the thread list, and in the title box of the full form that **Post thread** opens. If the forum has several prompts, reload the page a few times to see others.

## Undo the change

In the list of prompts, select the delete icon beside the prompt, then **Delete**. To keep the prompt but stop using it in a forum, edit it and hold Ctrl or Command to clear that forum. A forum left with no prompts shows the default again.

To get the original default prompt back after changing it, [revert the phrase](../../appearance/languages/customize-a-phrase.md).

## Related

- [Edit a node](../nodes/edit-a-node.md): a forum's other settings
- [Translate phrases](../../appearance/languages/translate-phrases.md): prompts are phrases, so each language can have its own text
- [Start a new thread](../../../using/posting/start-a-thread.md): what members see
