---
title: Add a thread type
description: Add a thread type with its own data, display and behavior, with a thread type handler registered in `xf_thread_type`.
type: how-to
covers:
  - extension-point:XF:thread-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [thread type](../../concepts/systems/nodes-and-types.md) gives a thread extra data, its own look or its own rules, as XenForo's polls and questions do. As an add-on developer, add one when some threads should be more than a list of posts. The example adds a "Review" with a rating from 1 to 5, which shows above the posts.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- Decide where members can create the threads. A forum accepts only the thread types that its forum type allows. You can offer yours in general discussion forums, as shown below, or [add a forum type](./add-a-forum-type.md) for it.

## Steps

### Create the handler

Create `src/addons/Demo/Example/ThreadType/ReviewHandler.php`:

```php
<?php

namespace Demo\Example\ThreadType;

use XF\Entity\Thread;
use XF\Http\Request;
use XF\Mvc\Entity\Entity;
use XF\ThreadType\AbstractHandler;

class ReviewHandler extends AbstractHandler
{
    public function getTypeIconClass(): string
    {
        return 'fa-star';
    }

    public function getThreadViewAndTemplate(Thread $thread): array
    {
        return ['Demo\Example:Thread\ViewTypeReview', 'demo_example_thread_view_type_review'];
    }

    public function getDefaultTypeData(): array
    {
        return ['rating' => 5];
    }

    protected function getTypeDataColumnDefinitions(): array
    {
        return ['rating' => ['type' => Entity::UINT, 'min' => 1, 'max' => 5]];
    }

    protected function renderExtraDataEditInternal(
        Thread $thread,
        array $typeData,
        string $context,
        string $subContext,
        array $options = []
    ): string
    {
        return \XF::app()->templater()->renderTemplate('public:demo_example_thread_type_fields_review', [
            'thread' => $thread,
            'typeData' => $typeData,
            'context' => $context,
            'subContext' => $subContext,
        ]);
    }

    public function processExtraDataSimple(
        Thread $thread,
        string $context,
        Request $request,
        &$errors = [],
        array $options = []
    )
    {
        $validator = $this->getTypeDataValidator($thread);
        $validator->rating = $request->filter('demo_review.rating', 'uint');

        return $validator;
    }
}
```

Only `getTypeIconClass()` is required. The rest does this:

- `getThreadViewAndTemplate()` names the [view class](../../concepts/architecture/renderers-and-views.md) and template for the thread's page. You don't have to create the view class. If it doesn't exist, XenForo uses its standard one.
- `getDefaultTypeData()` and `getTypeDataColumnDefinitions()` describe the extra data, in the same form as an entity's columns. XenForo stores it with the thread, and you read it from `$thread->type_data`.
- `renderExtraDataEditInternal()` returns the fields to add to the forms that create and edit the thread.
- `processExtraDataSimple()` reads those fields. If a value breaks a rule, such as a rating of 6, the member sees an error.

For data that needs its own table, as a poll does, override `processExtraDataService()` instead. To accept the data through the REST API, override `processExtraDataForApiSimple()`.

### Register the type

1. Add an install step to your Setup class:

   ```php
   public function installStep1()
   {
       $this->insertThreadType('demo_review', \Demo\Example\ThreadType\ReviewHandler::class, 'Demo/Example');
   }
   ```

2. Run it on your development board, in its root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   ```

3. [Add the phrases](../templates/add-a-phrase.md):

   | Phrase | Example text |
   | --- | --- |
   | `thread_type.demo_review` | Review |
   | `thread_type_plural.demo_review` | Reviews |
   | `demo_example_rating` | Rating |

### Add the templates

1. [Add the public template](../templates/add-a-template.md) `demo_example_thread_type_fields_review` for the form. The first lines fit the field into the shorter quick forms:

   ```html
   <xf:if is="$context == 'create' AND $subContext == 'quick'">
       <xf:set var="$rowType" value="fullWidth noGutter mergeNext" />
   <xf:elseif is="$context == 'edit' AND $subContext == 'first_post_quick'" />
       <xf:set var="$rowType" value="fullWidth mergeNext" />
   <xf:else />
       <xf:set var="$rowType" value="" />
   </xf:if>

   <xf:numberboxrow name="demo_review[rating]" value="{$typeData.rating}" min="1" max="5"
       label="{{ phrase('demo_example_rating') }}" rowtype="{$rowType}" />
   ```

2. Add the public template `demo_example_thread_view_type_review` for the thread's page. It extends XenForo's own, so you write only what's different:

   ```html
   <xf:extends template="thread_view" />

   <xf:extension id="above_messages">
       <div class="blockMessage">
           {{ phrase('demo_example_rating') }}: {{ number($thread.type_data.rating) }}/5
       </div>
   </xf:extension>
   ```

### Offer it in general discussion forums

[Extend the class](../extending/extend-a-class.md) of the general discussion forum type. In the board's root directory, run:

```bash
php cmd.php xf-make:extension Demo/Example:XF/ForumType/DiscussionHandler
```

In the new file, `src/addons/Demo/Example/XF/ForumType/DiscussionHandler.php`, add your type to the ones that an administrator can choose from:

```php
<?php

namespace Demo\Example\XF\ForumType;

use XF\Entity\Forum;

class DiscussionHandler extends XFCP_DiscussionHandler
{
    public function getPossibleCreatableThreadTypes(Forum $forum): array
    {
        $types = parent::getPossibleCreatableThreadTypes($forum);
        $types[] = 'demo_review';

        return $types;
    }
}
```

### Change how the thread behaves

Override more of the handler's methods to go further:

| Method | Use it to |
| --- | --- |
| `getThreadViewTemplateOverrides()` | Use your own macros for the posts |
| `adjustThreadViewParams()` | Pass more variables to the template |
| `isFirstPostPinned()` | Keep the first post at the top of every page |
| `isThreadVotingSupported()` and `canVoteOnThread()` | Let members vote on the thread |
| `onThreadSave()`, `onVisiblePostAdded()` and similar | Run code when the thread or its posts change |
| `onThreadLeaveType()` | Delete data from your own table when a thread changes to another type or is deleted |
| `allowExternalCreation()` | Return `false` so that only your code can create these threads |

When a thread changes to another type, XenForo clears its `type_data`.

### Clean up on uninstall

Threads of a type that no longer exists behave as discussions. So that they're also saved as such, change them, then remove your type:

```php
public function uninstallStep1()
{
    $this->db()->update('xf_thread', [
        'discussion_type' => 'discussion',
        'type_data' => '[]',
    ], 'discussion_type = ?', 'demo_review');

    $this->db()->delete('xf_thread_type', 'thread_type_id = ?', 'demo_review');
    \XF::repository(\XF\Repository\ThreadTypeRepository::class)->rebuildThreadTypeCache();
}
```

## Check that it worked

1. In the admin control panel, edit a general discussion forum. Under **Allowed thread types**, select **Reviews**, and save.
2. Post a thread in that forum, and choose **Review**. The form shows the rating.
3. Open the thread. The rating shows above the first post.

## Related

- [Nodes, forum types and thread types](../../concepts/systems/nodes-and-types.md)
- [Thread types](../../../manual/concepts/forums/thread-types.md): the types that XenForo includes
- [Change a thread's type](../../../manual/moderating/threads/change-thread-type.md)
- [Add a poll handler](../content/add-polls.md): put polls on your own content instead
