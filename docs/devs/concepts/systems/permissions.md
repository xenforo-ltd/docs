---
title: Permissions from code
description: How user group and member permissions combine into cached permission sets, and how code checks global and content permissions.
type: explanation
covers:
  - concept:XF:permission-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A permission is a named setting, such as `demoExample.create`, that administrators give to [user groups](../../../manual/concepts/groups-and-permissions/user-groups.md) or to single members. XenForo combines those settings in advance and stores the answer, so code that checks a permission reads a finished result. As an add-on developer, you need to know which kind of check to make, and when the stored results change. For the administrator's side, see [Permissions](../../../manual/concepts/groups-and-permissions/permissions.md).

## Kinds of permissions

Each permission belongs to a permission group, a short name that keeps an add-on's permissions together. It's either a flag (allowed or not) or an integer, such as a maximum number of items.

There are three kinds of check, all made on a [user entity](../data/entities-finders-repositories.md), which is usually [the visitor](../architecture/visitor.md):

```php
$visitor = \XF::visitor();

// Global: applies to the whole board
$visitor->hasPermission('demoExample', 'create');

// Content: applies to one category, forum or other container
$visitor->hasContentPermission('demo_category', $category->category_id, 'view');

// Admin: applies in the admin control panel
$visitor->hasAdminPermission('demoExample');
```

A flag returns `true` or `false`. An integer permission returns a number, where `-1` means unlimited. A permission that doesn't exist gives `false` and no error, so a spelling mistake looks like a refusal. The same methods work in templates, as in `$xf.visitor.hasPermission('demoExample', 'create')`.

- **Global permissions** ignore any settings made on a single piece of content. `hasPermission('forum', 'postThread')` tells you nothing about a particular forum.
- **Content permissions** need a [content type](../data/content-types.md) and an ID, and take no permission group. For [nodes](../../../manual/concepts/forums/index.md) such as forums, `hasNodePermission($nodeId, 'postThread')` is a shortcut.
- **Admin permissions** are a separate system, stored on each administrator's own record. Super administrators have them all. User groups have no part in them.

## How the values combine

A member can belong to several user groups and have permissions of their own as well. XenForo calls each distinct mix a **permission combination**. Members who have the same groups, and no permissions of their own, share one. Each member's record holds the ID of their combination, in `permission_combination_id`.

For each permission, XenForo looks at every value that applies to the combination and keeps one. For flags, the first value in this list that's present wins:

| Order | Stored value | Set on | Administrators see |
| --- | --- | --- | --- |
| 1 | `deny` | Either | Never |
| 2 | `content_allow` | Content | Yes |
| 3 | `reset` | Content | No |
| 4 | `allow` | The whole board | Yes |
| 5 | `unset` | Either | No, or Inherit on content |

For integers, the highest number wins, and unlimited beats every number.

A permission can also depend on another one in its group. If the member doesn't have the permission it depends on, it's refused too, whatever its own value.

### Content inside other content

For content in a tree, such as forums inside categories, XenForo starts from the global values and works down from the top. Each level inherits its parent's result and applies its own settings. A **Yes** set on a category therefore reaches the forums below it, and a **No** set on one forum takes it away there, unless another of the member's groups has **Yes** on that forum. **Never** can't be undone further down.

## When results are worked out

XenForo stores the results in the database: global ones on the combination (`xf_permission_combination`), and content ones in a row for each combination and piece of content (`xf_permission_cache_content`). They're worked out again when something they're based on changes:

- **A member's groups change:** XenForo finds the matching combination, or creates it and works out its results immediately.
- **An administrator changes a member's or a user group's permissions:** the affected combinations are rebuilt. If a user group is in more than 10 combinations, a [job](../data/job-queue.md) does it.
- **A permission is added, renamed or deleted, or content such as a forum is added, moved or deleted:** a job rebuilds every combination. Until it finishes, some checks still give the old answer.

Values written directly to the permission tables therefore have no effect until a rebuild. Use the `XF:UpdatePermissions` [service](../../guides/data/use-core-services.md), which saves values and starts the rebuild. The helper methods in your [Setup class](../../guides/options-and-permissions/add-a-permission.md) write directly, so queue the rebuild job after them.

## Checks on entities

Permissions are rarely the whole answer. Whether a member can see a thread also depends on its forum, who started it, and whether it's deleted. XenForo's entities put those rules in `can…` methods, such as `canView()` and `canEdit()`. Call them instead of checking the permissions yourself, and write them for your own entities:

```php
public function canView(&$error = null): bool
{
    $visitor = \XF::visitor();

    return $visitor->hasContentPermission('demo_category', $this->category_id, 'view');
}
```

XenForo doesn't apply these methods to a query. A [finder](../data/entities-finders-repositories.md) returns every record that matches its conditions, including those the visitor can't see. Check each entity before you show it, or call `filterViewable()` on the collection. [Security in add-ons](../architecture/security.md) covers where checks belong.

`can…` methods answer for the visitor. To ask on behalf of another member, wrap the call in `\XF::asVisitor($user, …)`.

## Members who don't use their own permissions

Only members whose account is in the **Valid** [state](../../../manual/concepts/members/user-states.md) have their own results. Anyone else, such as a member who hasn't confirmed their email address, gets the permissions of a guest, even though they're logged in. To find out whether someone is logged in, check `user_id`, not a permission.

## The cost of a check

Global results come with the visitor and cost nothing extra. The first content check for each piece of content is one database query, and the result is kept for the rest of the request. Before a loop over many forums, load them together with `$visitor->cacheNodePermissions($nodeIds)`. For other content types, use `$visitor->PermissionSet->cacheAllContentPerms('demo_category')`.

## Related

- [Add a permission](../../guides/options-and-permissions/add-a-permission.md)
- [Add per-content permissions](../../guides/options-and-permissions/add-content-permissions.md)
- [Add an admin permission](../../guides/options-and-permissions/add-an-admin-permission.md)
- [Permission values: Yes, No and Never](../../../manual/concepts/groups-and-permissions/permission-values.md): the same rules, with examples for administrators
- [Analyze a member's permissions](../../../manual/running/members/groups-and-permissions/analyze-permissions.md): find out why a check gives the answer it does
