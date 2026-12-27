---
title: Widgets, criteria and advertising
description: Choose between widgets, positions and criteria when your add-on needs to let administrators decide what appears, where and for whom.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Widgets, advertising positions and criteria let the administrators of a board decide what appears, where, and for whom. This section is for add-on developers who want to give them more of those choices.

- A [widget](../../../manual/concepts/board/widgets.md) is a block of content, such as a list of new posts, that an administrator places in a widget position: a named place in a template.
- An advertising position is a named place in a template for an [advertisement](../../../manual/running/appearance/navigation-and-widgets/create-an-advertisement.md), which is HTML that an administrator enters.
- [Criteria](../../../manual/concepts/board/criteria.md) are conditions that an administrator selects on a form, such as "User is a moderator". XenForo uses them to decide who sees a notice, for example.

## Widgets and positions

You can add either half of the system on its own. A widget definition is a new kind of widget, and it works in every position on the board. A widget position is a new place on your add-on's pages, and it can hold every kind of widget. Neither puts anything on a page until an administrator, or your add-on's [Setup class](../add-ons/write-a-setup-class.md), creates a widget.

- [Create a widget definition](./create-a-widget.md)
- [Add a widget position](./add-a-widget-position.md)

Use an advertising position rather than a widget position where the content is HTML from an advertising network. A position can pass the ad details of the content around it, such as the post it's in.

- [Add an advertising position](./add-an-advertising-position.md)

## Criteria

XenForo has two criteria types. User criteria test a member or guest, and page criteria test the page being viewed. [Notices](../../../manual/running/communication-and-seo/communication/create-a-notice.md) use both. [Trophies](../../../manual/concepts/members/trophies.md) and [user group promotions](../../../manual/concepts/groups-and-permissions/user-group-promotions.md) use user criteria.

What you need depends on what you're testing:

| You want to | Do this |
| --- | --- |
| Give notices, trophies and promotions one more condition to choose from | [Add a user or page criterion](./add-a-criterion.md) |
| Let administrators choose conditions for something else, such as your add-on's items | [Create a criteria type](./create-a-criteria-type.md) |

Widgets and advertisements don't use these criteria. A widget has a display condition, written in [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md), and the only conditions on an advertisement's form are for [user groups](../../../manual/concepts/groups-and-permissions/user-groups.md).

## Related

- [The widget system](../../concepts/systems/widgets.md): how widgets are stored and rendered
- [The criteria system](../../concepts/systems/criteria.md): how criteria are stored and matched
- [Add webhook criteria](../api-and-webhooks/add-webhook-criteria.md): a separate system, for choosing when a webhook is sent
