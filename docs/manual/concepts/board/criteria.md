---
title: User and page criteria
description: How criteria decide which members a notice, trophy or user group promotion applies to, and which pages a notice appears on.
type: explanation
covers:
  - concept:XF:criteria
replaces:
  - /manual/common-concepts/criteria
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Criteria are rules that decide who something applies to, or where it appears. When you create a [notice](../../running/communication-and-seo/communication/create-a-notice.md), for example, you can show it only to members who have posted no more than five messages, and only in one [forum](../forums/index.md). [Trophies](../members/trophies.md) and [user group promotions](../groups-and-permissions/user-group-promotions.md) use criteria too. Administrators set criteria on the form for each item, in the [admin control panel](./index.md).

There are two kinds: user criteria look at the person, and page criteria look at the page they're viewing.

## User criteria

User criteria ask about the visitor. They include:

- whether they're a guest (not logged in), a logged-in member, a [moderator](../../moderating/concepts/moderators.md) or an [administrator](../groups-and-permissions/administrators.md)
- the [user groups](../groups-and-permissions/user-groups.md) they belong to, or don't belong to
- how many messages they've posted, how long they've been registered, or their [reaction score](../content/reactions.md)
- account details, such as whether they have an avatar or use [two-step verification](../members/two-step-verification.md)

The form has these on one tab. A second tab, **User field criteria**, does the same with the answers members give in your [custom user fields](../content/custom-fields.md).

## Page criteria

Page criteria ask about the page being viewed and the moment it's viewed. They include:

- the [node](../forums/index.md) the page is in, such as one forum: nodes inside it count too, unless you select **Only display within selected nodes (rather than including child nodes)**
- the [navigation tab](./public-navigation.md) that's selected
- the [style](../styles-and-languages/styles.md) in use
- the current date and time

Some page criteria use names from XenForo's code, such as the controller or [template](../styles-and-languages/templates.md) behind a page. They're for targeting one exact type of page, and you can ignore them otherwise.

## How criteria combine

Everything you select must be true. If you select **User is a moderator** and **User has posted at least X messages** with 100, only moderators with at least 100 messages match. Selecting **User is a guest** together with **User is logged in** matches nobody, because nobody is both.

Lists inside a single criterion work differently: choosing three user groups under **User is a member of any of the selected user groups** matches members of any one of them.

There's no way to say "this criterion or that one" within one item. Create two items instead, such as two notices with the same message. A visitor who matches both sees both.

## Where criteria are used

| Item | User criteria | Page criteria | If you select nothing |
| --- | --- | --- | --- |
| [Notices](../../running/communication-and-seo/communication/create-a-notice.md) | Yes | Yes | Everyone sees it, on every page |
| [Trophies](../members/trophies.md) | Yes | No | Nobody receives it |
| [User group promotions](../groups-and-permissions/user-group-promotions.md) | Yes | No | Nobody is promoted automatically |

For trophies and promotions, the tab is named after its purpose: **Award this trophy if...** and **Apply this promotion while...**. The wording marks a real difference. A promotion ends when the member stops matching (unless an administrator applied it by hand), but a trophy, once awarded, stays.

[Advertisements](../../running/appearance/navigation-and-widgets/create-an-advertisement.md) have a small version, **Display criteria**, that checks only which user groups the visitor is or isn't in.

An [add-on](./add-ons.md) can add criteria of its own. [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md), for example, adds one for the number of media items a member has added. If you disable the add-on, its criteria never match, so a notice that uses one stops appearing.

## Criteria for finding members

Some screens use a similar form to pick out members from a list: **Users > Search for users**, **Users > Batch update users**, the tools under **Communication > Contact users**, and [member statistics](../../running/members/profiles-and-trophies/create-a-member-statistic.md). These work as a search. They have fields such as **Message count between**, where you enter a lowest and a highest number, or -1 as the highest for no maximum. Fields you leave alone don't limit the results.

## Related

- [Criteria](../../reference/criteria.md): every user and page criterion, and what it matches
- [Promote members automatically](../../running/members/groups-and-permissions/promote-members-automatically.md)
- [Create a trophy](../../running/members/profiles-and-trophies/create-a-trophy.md)
