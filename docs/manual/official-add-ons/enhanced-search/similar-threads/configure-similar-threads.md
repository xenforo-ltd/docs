---
title: Configure similar threads
description: Turn suggestions and the widget on or off, change how many threads they show, favor the same forum, and clear the caches.
type: how-to
covers:
  - acp-task:XFES:configure-similar-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

[Similar threads](./index.md) are existing [threads](../../../concepts/content/threads-and-posts.md) on the same subject, found by the [XenForo Enhanced Search](../index.md) add-on. They appear as suggestions while someone types a new thread's title, and in a [widget](../../../concepts/board/widgets.md) (a block of content) on the thread page. Both are on by default. An administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md) can turn either one off, or change which threads it shows and how many.

## Before you start

- [Connect XenForo to Elasticsearch](../setup/connect-to-elasticsearch.md), [turn Enhanced Search on](../setup/turn-enhanced-search-on-or-off.md) and [build the index](../setup/build-the-search-index.md). Similar threads don't appear until Enhanced Search is on, and they leave out your existing content until you build the index.
- You need the **Manage options** admin permission, and **Manage widgets** to change the widget itself.

:::note[XenForo Cloud]
On XenForo Cloud, this is set up for you.
:::

## Steps

### Change the similar threads settings

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**.

2. Under **Search options**, change the settings you want:

   | Setting | What it does |
   | --- | --- |
   | **Enable similar threads widget** | Shows the widget in all its positions. Clear it to hide the widget everywhere. |
   | **Clear similar threads caches** | Deletes the stored list of similar threads for every thread when you save. XenForo makes each list again when someone next opens the thread. |
   | **Search for similar threads when users are creating new threads** | Shows suggestions under the title of a new thread. |
   | **Maximum results** | The most suggestions to show. The default is 5. The widget has its own limit. |
   | **Same forum boost amount** | How much to prefer threads in the same [forum](../../../concepts/forums/index.md), in both places. A thread's score is multiplied by this number. The default is 1.5, and 1 means no preference. |

3. If you changed **Same forum boost amount**, also select **Clear similar threads caches**. Otherwise, the widget keeps showing lists made with the old number, for two weeks or more.

4. Select **Save** at the end of the **Search options** block. If you save with suggestions turned off, **Maximum results** goes back to 1, so set it again when you turn them back on.

### Change what the widget shows

1. Go to **Appearance > Widgets**.
2. Under **Thread view: Below quick reply**, select **XFES: Similar threads**. If you deleted the widget, [add one](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md) with that definition instead.
3. To move it, change **Display in positions**. Choose only positions that start with "Thread view", such as **Thread view: Sidebar**, because the widget is empty anywhere else.
4. Change its options:
   - **Maximum entries** is the most threads to show. The default is 5.
   - **Display style** is **Standard** for a full-size thread list, or **Simple** for a narrow space such as the sidebar.
   - **Forum limit** includes only threads from the forums you select.
   - **Date limit** includes only threads started within a period, from 7 days to 1 year.
5. Select **Save**.

The two limits apply to a thread's 20 closest matches, or to four times **Maximum entries** if that's more. If none of those pass, the widget doesn't appear, so a narrow limit can hide it on many threads.

## Check that it worked

- **Widget:** open a thread on a subject that other threads cover too. In its default position, the widget is below the reply box.
- **Suggestions:** start a new thread and type a title on the same subject. The suggestions appear under the title when you pause.

If neither appears, the board may not have enough content yet: words that are in fewer than three indexed items are ignored.

## Undo the change

Put the old values back and save. XenForo doesn't keep a record of them, so note them before you change them. Cleared lists come back by themselves as people open threads.

## Related

- [Turn off similar threads in some forums](./exclude-forums-from-similar-threads.md)
- [Favor newer content in search results](../tuning/favor-newer-content.md): this also affects similar threads
- [Enhanced Search widget definitions](../reference/widgets.md)
