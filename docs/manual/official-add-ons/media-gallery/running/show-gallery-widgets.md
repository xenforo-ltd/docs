---
title: Show gallery content in widgets
description: Place media and album sliders, latest comments and gallery statistics on your pages.
type: how-to
covers:
  - acp-task:XFMG:gallery-widgets
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

[Widgets](../../../concepts/board/widgets.md) are blocks of content that you place around your board. [XenForo Media Gallery](../index.md) adds four kinds, so you can show recent photos on the [forum list](../../../concepts/forums/index.md), for example, and draw people into the gallery. Setting them up is a task for an administrator with the **Manage widgets** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Choose what to show. Each kind of widget is called a widget definition:

| Widget definition | What it shows |
| --- | --- |
| **XFMG: Media slider** | A row of media items that people can slide through |
| **XFMG: Albums slider** | The same, for [albums](../concepts/albums.md) |
| **XFMG: Latest comments** | The latest comments on media items and albums |
| **XFMG: Gallery statistics** | The numbers of categories, albums, media items and comments, and the disk space used. Members who have added media also see their own numbers. |

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Appearance > Widgets**.
2. Select **Add widget**, choose one of the definitions above, and select **Add widget**.
3. Enter a **Widget key**, such as `forum_list_media`, and choose where the widget goes under **Display in positions**. [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md) explains these fields and the display condition. For the column at the side of the gallery's own pages, choose **XFMG Gallery wrapper: Sidenav**.
4. Set the widget's options, as described below. **XFMG: Gallery statistics** has none.
5. Select **Save**.

### Options for the sliders

- **Display from categories** limits the slider to the [categories](../concepts/categories.md) you select. **All categories** includes every one that the person can view. In the albums slider, you can select only categories that hold albums.
- **Display from personal albums** adds media from [personal albums](../concepts/albums.md), which are outside any category. In the albums slider, it's **Display personal albums**. It's off at first.
- **Display order** is **Latest media** or **Random media**. The albums slider uses the same two labels for albums. A random slider changes each time the page loads. It picks from a set of items that XenForo draws again twice an hour, so something added in the last half hour may not be in it yet.
- **Number of media items** or **Number of albums** is how many the slider holds in total.
- **Maximum slides** is how many are visible at a time. Six, the default, suits the full width of a page. In a sidebar, use one or two.
- **Enable responsive slides** sets lower numbers for windows up to 900 pixels wide (**Wide**), 650 (**Medium**) and 480 (**Narrow**). These go by the width of the window, not of the column. In a sidebar, clear this box or enter one or two in each field.
- **Auto-play** moves the slider by itself, and **Pause on hover** stops it while the pointer is over it. **Loop slides** goes back to the start after the last slide, and **Display pager** adds buttons below the slider.

### Options for the latest comments

**Latest comments limit** is the largest number of comments to show. The widget leaves out older comments: by default, those from more than 30 days ago. The [**Read marking data lifetime**](../../../reference/options/threads-discussions-and-direct-messages.md) option, at **Setup > Options > Threads, discussions and direct messages**, sets that number of days. It appears when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown, and it also decides how long the board remembers what each member has read.

## Check that it worked

Open a page that has the position you chose. What each person sees depends on their [gallery permissions](../concepts/permissions.md), and someone who can't view the gallery doesn't see the widget at all.

A slider or comment list with nothing to show is hidden. If your members use only personal albums, for example, the sliders are empty until you include those. The statistics are updated twice an hour, so new ones can take up to 30 minutes to appear.

## Undo the change

Remove the widget from the position, or delete it. See [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md).

## Related

- [Media Gallery widget definitions](../reference/widgets.md)
- [Change how the gallery looks](./change-gallery-appearance.md)
- [Add the gallery to activity summaries](./add-gallery-to-activity-summary.md): show gallery content by email
