---
title: The criteria system
description: How the conditions that administrators choose for notices, trophies and user group promotions are stored, shown on forms and tested.
type: explanation
covers:
  - concept:XF:criteria-system
replaces:
  - /devs/criteria
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[Criteria](../../../manual/concepts/board/criteria.md) are conditions that an administrator selects on a form, such as "User has posted at least X messages". XenForo tests them later to decide who sees a [notice](../../../manual/running/communication-and-seo/communication/create-a-notice.md) or earns a [trophy](../../../manual/concepts/members/trophies.md). The criteria system is the shared code that stores the choices and does the tests. As an add-on developer, you can add a criterion to it, or use it so that administrators can choose conditions for a feature of your own.

## Criteria types

A criteria type is a class that extends `XF\Criteria\AbstractCriteria` and knows how to test one kind of thing. XenForo has two:

- `XF\Criteria\UserCriteria` tests a member or guest: their [user groups](../../../manual/concepts/groups-and-permissions/user-groups.md), message count, birthday and so on.
- `XF\Criteria\PageCriteria` tests the page being viewed: its forum, its [template](../../../manual/concepts/styles-and-languages/templates.md), the visitor's [style](../../../manual/concepts/styles-and-languages/styles.md), or the date and time.

Notices use both. Trophies and [user group promotions](../../../manual/concepts/groups-and-permissions/user-group-promotions.md) use user criteria, because they're checked when nobody is viewing a page.

Several features look similar but work differently. A [widget](./widgets.md) has a display condition, written in template syntax. An [advertisement](../../../manual/running/appearance/navigation-and-widgets/create-an-advertisement.md) can only be limited by user group. [Webhook criteria](../../guides/api-and-webhooks/add-webhook-criteria.md) have classes of their own that don't extend `XF\Criteria\AbstractCriteria`.

## How criteria are stored

Each condition is a rule and its data. The rule is a name, and the data is an array of whatever the administrator entered. The [entity](../data/entities-finders-repositories.md) that uses the criteria keeps the whole list in one JSON column, such as `user_criteria` on a trophy. A trophy for members with an avatar and 100 messages has this list:

```json
[
  { "rule": "messages_posted", "data": { "messages": "100" } },
  { "rule": "has_avatar", "data": [] }
]
```

Only the selected conditions are in the list. On the form, each condition is a checkbox that submits its rule name, with its data in the fields beside it. The criteria class removes every entry without a rule, so the data of a cleared checkbox is never saved.

## How the form is built

XenForo's user and page criteria share one admin template, `helper_criteria`. It has [macros](../../../manual/concepts/styles-and-languages/template-syntax.md) for the tabs and the tab contents, and any form that uses the same criteria includes them. A condition added to that template therefore appears for notices, trophies and promotions together.

Two methods of the criteria object give the form what it needs. `getCriteriaForTemplate()` returns the saved criteria by rule name, so the template can fill in each field. `getExtraTemplateData()` returns lists to choose from, such as user groups, [nodes](./nodes-and-types.md) and styles. An add-on can add to those lists with the `criteria_template_data` [code event](../architecture/code-events.md).

## How criteria are tested

To test criteria, create the object from the saved list and pass it a user:

```php
$criteria = \XF::app()->criteria(\XF\Criteria\UserCriteria::class, $trophy->user_criteria);
$criteria->setMatchOnEmpty(false);

if ($criteria->isMatched($user))
{
    // the user meets every condition
}
```

For each rule, the class looks for a method named after it: `messages_posted` calls `_matchMessagesPosted()`, with the data and the user. The first condition that fails ends the test, so conditions are always combined with "and". If an administrator needs "or", they create a second notice or trophy.

What happens with an empty list depends on the feature. By default, no conditions means a match, so a notice without criteria is shown to everyone. Trophies and promotions call `setMatchOnEmpty(false)`, as in the example.

If there's no method for a rule, the class fires a code event, `criteria_user` or `criteria_page`, and an add-on's listener can answer. If nothing answers, the condition isn't met. This is what happens to a condition from an add-on that's been disabled. A notice that used it isn't shown to anyone, rather than to everyone.

Custom user fields don't have a method each. `UserCriteria` recognizes a rule that starts with `user_field_`, and compares the member's value for that field.

## Page criteria and the page state

A page test needs more than a user, so `PageCriteria` takes a third argument: the page state. Pass it to `\XF::app()->criteria()` after the list of criteria. It's the array of details XenForo has when it renders the outer template of a public page, such as the [controller and action](../architecture/routing.md), the template name and the breadcrumbs. For example, the rule for "Page is within nodes" looks for the node in the breadcrumbs.

A test of the page itself can therefore use only what the page state contains. It also means that page criteria make sense only while a public page is being rendered. A [cron entry](../../../manual/reference/cron-entries.md) or a [job](../data/job-queue.md) has no page to test.

## When each feature tests its criteria

- **Notices** are tested on every public page, for the current visitor. A slow condition makes every page slower, so avoid database queries in one.
- **Trophies** are tested every hour by a cron entry, for members who were active in the last two hours. They're also tested when a member registers, and when a member starts a new visit after at least 30 minutes away. A trophy isn't taken away when a member stops meeting its criteria.
- **User group promotions** are tested at the same times, but they work in both directions. A member who no longer meets the criteria is demoted, unless an administrator gave them the promotion by hand.

So a trophy doesn't arrive as soon as a member qualifies, and a member who stays away doesn't normally get one until they return.

## Related

- [Add a user or page criterion](../../guides/widgets/add-a-criterion.md)
- [Create a criteria type](../../guides/widgets/create-a-criteria-type.md): for conditions that test something else
- [User and page criteria](../../../manual/concepts/board/criteria.md): the same system, as an administrator sees it
- [Criteria](../../../manual/reference/criteria.md): every condition XenForo has
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of the criteria events
