---
title: Filter and sort the resource list
description: Narrow resources by type, price, prefix, creator or featured state and change the sort order.
type: how-to
covers:
  - feature:XFRM:filter-and-sort
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

You can change the order of the resource list in [XenForo Resource Manager](../index.md), or show only some of it, such as the free resources or those by one member. Use this when there are too many [resources](./browse-resources.md) to look through. Anyone who can view the list can do it, and it changes only what you see.

## Steps

1. Select **Resources** in the navigation at the top of the page (on a narrow screen, select the button with three lines at the left of the navigation bar first). To filter one [category](../concepts/categories.md) and the categories inside it, open that category.
2. Select **Filters** at the top right of the list.
3. Under **Show only:**, set one or more of the choices in the table below. A resource must match all of them.
4. In **Sort by**, choose what to sort by, then the direction.
5. Select **Filter**. The list reloads, with a label above it for each choice you made.

| Choice | What it shows |
| --- | --- |
| **Featured resources** | Only resources that the board's staff have picked out |
| **Type** | **Paid** shows resources [sold on another site](../concepts/paid-resources.md), and **Free** shows all the others. It appears only where paid resources are allowed. |
| **Prefix** | Resources with one [prefix](../../../concepts/content/thread-prefixes.md), the label before a title. It appears only if there are prefixes to choose from. |
| **Created by** | Resources by one member. Enter their name and select it from the suggestions. A name that doesn't match a member is ignored. |

To filter by a prefix without opening **Filters**, select the prefix beside a resource's title.

### Choose a sort order

- **Last update**: when an update was last posted, or when the resource was added if there's been none. This is the usual order.
- **Submission date**: when the resource was added.
- **Rating**: the average rating, adjusted for how many ratings there are. With only a few, a resource counts as closer to three stars, so a single five-star rating doesn't put it above a resource with many good ones.
- **Downloads**: how many times it's been downloaded.
- **Title**: alphabetical order.

**Descending** puts the newest or highest first. For titles from A to Z, choose **Ascending**.

## Check that it worked

The labels above the list show the filters and order in use. "There are no resources matching your filters." means you need to remove one.

## Undo the change

Select a label above the list to remove that filter. Selecting the label for the sort order returns to the board's usual order.

The filters stay on while you move through the pages of the list. Opening **Resources** or a category again clears them.

## Related

- [Find new resources and search them](./find-new-resources.md): find resources by the words in them
- [View your resources or another author's](./view-an-authors-resources.md)
- [Resource Manager options](../reference/options.md): for administrators, change the usual order with **Default resource list order**
