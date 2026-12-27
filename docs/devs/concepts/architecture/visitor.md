---
title: The visitor and acting as another user
description: How the current user is available through `\XF::visitor()`, and how code can temporarily run as another user with `\XF::asVisitor()`.
type: explanation
covers:
  - concept:XF:visitor
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

The visitor is the person your code is running for: a logged-in member, or a guest. `\XF::visitor()` returns them as an `XF\Entity\User` [entity](../data/entities-finders-repositories.md). XenForo uses it to decide [permissions](../systems/permissions.md), language and authorship, so as an add-on developer you need to know who it is wherever your code runs, and how to act for someone else.

## The current visitor

`\XF::visitor()` always returns a user, so you never need to check for `null`. For a guest, `user_id` is `0`:

```php
$visitor = \XF::visitor();

if (!$visitor->user_id)
{
    return $this->noPermission();
}

if ($visitor->hasPermission('demoExample', 'viewReports'))
{
    // ...
}
```

The same object is `$xf.visitor` in public and admin templates, but email templates don't have it. A guest's entity is made in memory and is read-only, so trying to save it fails.

Who the visitor is depends on the [app](./app-types.md):

| Where the code runs | The visitor |
| --- | --- |
| Public site | The member logged in to the board, or a guest |
| Admin control panel | The administrator logged in to it |
| REST API | The member that the API key or access token acts for, or a guest |
| Command line, and `job.php`, which runs [jobs](../data/job-queue.md) in the background | A guest |

[Cron entries](../../../manual/concepts/system/cron-entries.md), which are scheduled tasks, run as jobs. In a job, a cron entry or a command, load the member you need by their ID.

## Acting as another user

Many methods read `\XF::visitor()` themselves. `$thread->canView()`, for example, takes no user: it answers for the visitor. To ask on behalf of someone else, run the code inside `\XF::asVisitor()`:

```php
$user = \XF::em()->find(\XF\Entity\User::class, $userId);

if ($user)
{
    $canView = \XF::asVisitor($user, function () use ($thread)
    {
        return $thread->canView();
    });
}
```

It makes `$user` the visitor, runs the function, switches back and returns what the function returned. It switches back even if the function throws an exception.

Use it to:

- check whether each recipient can see content before you alert them
- create content in a member's name, such as with a [built-in service](../../guides/data/use-core-services.md)
- find out what guests can see, with the user from `\XF::repository(UserRepository::class)->getGuestUser()`

You don't need it for a method that you call on the user, such as `$user->hasPermission()`. That already answers for `$user`.

## What stays the same

`asVisitor()` changes who `\XF::visitor()` returns, and nothing else:

- **Language.** [Phrases](../systems/phrases.md) and dates still use the original visitor's language. Pass `true` as the third argument to use the user's language and time zone, for example when you build an email.
- **Objects that already exist.** Some services take the visitor as the author when they're created. Create the service inside the function, not before it.
- **Code that runs later.** A function you queue with `\XF::runLater()` or `\XF::runOnce()` runs after XenForo has switched back. So does a [job](../../guides/jobs-and-commands/create-a-job.md): put the user's ID in its data.
- **The session.** The person using the browser isn't logged in as the other user.

`\XF::setVisitor()` changes the visitor and doesn't switch back. XenForo uses it when someone logs in. In an add-on, use `asVisitor()`.

## Visitor events

Three [code events](./code-events.md) fire while XenForo loads the visitor:

| Event | Use it to |
| --- | --- |
| `visitor_extra_with` | Load a relation that you added to the user in the same query, if you need it on most pages. It fires for members only. |
| `visitor_guest_setup` | Set the values that a guest has in columns you added to the user |
| `visitor_setup` | Change the visitor once they're loaded, member or guest |

They don't fire when `asVisitor()` switches to a user you loaded yourself. In the REST API, `visitor_extra_with` and `visitor_setup` fire only when an API key acts for a member, not for an access token or a guest. Their arguments are in the [code events reference](../../reference/code-events/add-ons-entities-and-users.md).

## Related

- [Permissions from code](../systems/permissions.md)
- [Security in add-ons](./security.md): check what the visitor can do
- [Extend an entity](../../guides/extending/extend-an-entity.md): add a column or relation to the user
- [Support actions before registration](../../guides/users/support-guest-actions.md): let a guest start something that finishes when they register
