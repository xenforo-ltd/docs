---
title: Create content with built-in services
description: Create or change threads, posts and other content from code with XenForo's own services and their validation.
type: how-to
covers:
  - extension-point:XF:use-core-services
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

XenForo's own pages post and edit content through [services](./create-a-service.md): classes that each carry out one action. As an add-on developer, call the same services when your add-on needs to start a thread, post a reply or edit a post. They check the input as XenForo's own pages do, process BB code and mentions, and can notify the members who are watching. If you save a thread or post [entity](../../concepts/data/entities-finders-repositories.md) yourself, none of that happens.

## Before you start

- [Create an add-on](../add-ons/create-an-add-on.md), and know where your code will run, such as a [job](../jobs-and-commands/create-a-job.md), a [cron entry](../jobs-and-commands/add-a-cron-entry.md) or a controller.
- Decide which member the content is from. The services use the current [visitor](../../concepts/architecture/visitor.md) as the author. In a cron entry or a command, that's a guest unless you choose a member.
- When you act on a member's request, [check what they may do](#check-what-the-member-may-do) first.

## Steps

### Create a thread

1. Load the forum and the author. `$nodeId` is the ID of the forum's [node](../../../manual/concepts/forums/index.md), and `$userId` is the author's user ID. `find()` returns `null` if a record doesn't exist, so check before you go on:

   ```php
   use XF\Entity\Forum;
   use XF\Entity\User;
   use XF\Service\Thread\CreatorService;

   $forum = \XF::em()->find(Forum::class, $nodeId);
   $author = \XF::em()->find(User::class, $userId);
   if (!$forum || !$author)
   {
       return;
   }
   ```

2. Create the thread as that member. `\XF::asVisitor()` makes them the visitor while the function runs:

   ```php
   $thread = \XF::asVisitor($author, function () use ($forum)
   {
       $creator = \XF::service(CreatorService::class, $forum);
       $creator->setIsAutomated();
       $creator->setContent('Weekly discussion', 'What are you working on this week?');
       $creator->setDiscussionState('visible');

       if (!$creator->validate($errors))
       {
           \XF::logError('Weekly thread not created: ' . reset($errors));
           return null;
       }

       $thread = $creator->save();
       $creator->sendNotifications();

       return $thread;
   });
   ```

   - The message is [BB code](../../../manual/concepts/content/bb-code.md), not HTML.
   - `setIsAutomated()` is for content that nobody typed. It doesn't log an IP address, and it skips checks such as the message length limit and required prefixes. Leave it out when a member submitted the content.
   - Without `setDiscussionState()`, the author's permissions and the forum's settings decide whether the thread is visible or waits for approval.
   - `sendNotifications()` alerts the members who watch the forum, and anyone the message mentions or quotes. Leave it out to post without telling anyone.

The creator has more methods for the rest of the form, such as `setPrefix()`, `setTags()`, `setSticky()` and `setDiscussionOpen()`.

### Reply to a thread

`ReplierService` works the same way. Inside `\XF::asVisitor()`, with `$thread` as the thread to reply to:

```php
use XF\Service\Thread\ReplierService;

$replier = \XF::service(ReplierService::class, $thread);
$replier->setIsAutomated();
$replier->setMessage('This discussion is now closed.');

if ($replier->validate($errors))
{
    $post = $replier->save();
    $replier->sendNotifications();
}
```

### Edit a post

`EditorService` changes the message of `$post`, the post to edit. It also keeps the old version in the post's edit history, if the board has edit history turned on:

```php
use XF\Service\Post\EditorService;

$editor = \XF::service(EditorService::class, $post);
$editor->setMessage($newMessage);

if ($editor->validate($errors))
{
    $editor->save();
}
```

### Delete a thread

Services that have nothing to validate have one method that does the work. This one hides the thread, and moderators can restore it.

:::danger
With `'hard'` instead of `'soft'`, the thread and all its posts are permanently deleted. This can't be undone.
:::

```php
use XF\Service\Thread\DeleterService;

$deleter = \XF::service(DeleterService::class, $thread);
$deleter->delete('soft', 'Out of date');
```

### Find the service for another action

The classes are in `src/XF/Service`, in a folder for each kind of content. These are the ones you're most likely to need. Each of them has `validate()` and `save()` unless the table names another method.

| Action | Class, after `XF\Service\` | Arguments |
| --- | --- | --- |
| Change a thread's title, prefix or tags | `Thread\EditorService` | The thread |
| Move a thread | `Thread\MoverService` | The thread. Call `move($forum)`. |
| Approve a thread | `Thread\ApproverService` | The thread. Call `approve()`. |
| Delete a post | `Post\DeleterService` | The post. Call `delete('soft')`. For a thread's first post, this deletes the thread. |
| Start a direct message | `Conversation\CreatorService` | The member who sends it |
| Post on a member's profile | `ProfilePost\CreatorService` | The member's `Profile` relation |
| Register a member | `User\RegistrationService` | None |

XenForo Media Gallery and XenForo Resource Manager have their own services, in the `Service` folder of each add-on.

### Check what the member may do

Don't rely on these services to check whether the member has permission. When you act on a member's request, do that first, as XenForo's controllers do:

```php
if (!$forum->canCreateThread($error))
{
    return $this->noPermission($error);
}
```

For content that a member wrote, also call `$creator->checkForSpam()` before `validate()`. The thread and reply services don't run the spam check on their own.

## Check that it worked

Run your code, then open the forum. The thread is there, posted by the member you chose, and the forum's thread count has gone up by one. If it isn't, go to **Logs > Errors > Server error log** in the admin control panel and look for your message.

## Undo the change

Delete the content with the deleter service, or [delete it on the board](../../../manual/moderating/threads/delete-threads.md). Deleting a thread or post also removes the alerts about it, but emails that members have already received can't be taken back.

## Related

- [Create a service](./create-a-service.md): write one for your own content
- [Extend a class](../extending/extend-a-class.md): change what one of these services does
- [Send an alert from code](../alerts-and-email/send-an-alert.md): tell a member something without posting content
