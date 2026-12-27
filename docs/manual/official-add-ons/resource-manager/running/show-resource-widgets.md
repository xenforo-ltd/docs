---
title: Show resources in widgets
description: Place new, top and recently reviewed resources and statistics on your pages.
type: how-to
covers:
  - acp-task:XFRM:resource-widgets
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

[Widgets](../../../concepts/board/widgets.md) are blocks of content that you place around your board. The [Resource Manager](../index.md) adds four kinds, so you can show the latest resources beside the [forum list](../../../concepts/forums/index.md), for example, where more people see them. Setting them up is a task for an administrator with the **Manage widgets** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Choose what to show. Each kind of widget is called a widget definition:

| Widget definition | What it shows |
| --- | --- |
| **XFRM: New resources** | The resources that were added or [updated](../concepts/versions-and-updates.md) most recently |
| **XFRM: Top resources** | The resources with the best ratings. One with many good [ratings](../concepts/reviews-and-ratings.md) comes before one with a single five-star rating. |
| **XFRM: Latest reviews** | The latest written reviews, with their stars |
| **XFRM: Resource statistics** | The numbers of categories, resources and downloads, and the disk space used by the files. Members who have added resources also see how many. |

The Resource Manager already places all four when it's installed: **XFRM: New resources** on the overview page of **What's new**, and the others beside the resource list. To change one of those, [edit the existing widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md).

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Appearance > Widgets**.

2. Select **Add widget**.

3. Choose one of the definitions above, and select **Add widget**.

4. Enter a **Widget key**, such as `forum_list_resources`.

5. Under **Display in positions**, select where the widget goes. [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md) explains these fields and the display condition. The Resource Manager's own pages have these positions:

   | Position | Where it is |
   | --- | --- |
   | **Resource overview: Sidenav** | The column at the side of the main **Resources** page |
   | **Resource overview: Above resources** | Above the list on that page |
   | **Resource category: Sidenav** | The column at the side of each [category's](../concepts/categories.md) page |
   | **Resource category: Above resources** | Above the list on each category's page |

6. Set the widget's options. **XFRM: Resource statistics** has none, and **XFRM: Latest reviews** has only the first.

   - **Maximum entries** is the most that the widget lists.
   - **Display style** is **Simple** for narrow places such as a sidebar, or **Standard** for a full-size resource list.
   - **Category limit** picks the categories. A category you select doesn't bring its subcategories with it, so select those too. In **XFRM: Top resources**, the first choice is **All categories or contextual category**: on a category's page, the widget then shows only resources from that category and the ones inside it.

7. Select **Save**.

## Check that it worked

Open a page that has the position you chose. The widget leaves out resources that the person looking at it can't view, or that were added by someone they [ignore](../../../using/profiles/ignore-a-member.md). People without the **View resources** [permission](../../../concepts/groups-and-permissions/permissions.md) don't see it at all.

A widget with nothing to list is hidden. **XFRM: Latest reviews** leaves out older reviews: by default, those from more than 30 days ago. The [**Read marking data lifetime**](../../../reference/options/system-and-performance.md) option sets that number of days, but it also decides how long the board remembers what each member has read.

The statistics are updated twice an hour, so a change can take up to 30 minutes to appear.

## Undo the change

Remove the widget from the position, or delete it, as [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md) describes.

## Related

- [Resource Manager widget definitions](../reference/widgets.md)
- [Add resources to activity summaries](./add-resources-to-activity-summary.md): show the same kind of content by email
- [Feature or unfeature resources](../moderating/feature-resources.md): choose which resources to highlight yourself
