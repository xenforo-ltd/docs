---
title: Add a forum type
description: Add a forum type that changes how a forum lists and creates threads, with a forum type handler registered in `xf_forum_type`.
type: how-to
covers:
  - extension-point:XF:forum-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [forum type](../../concepts/systems/nodes-and-types.md) decides which threads a forum takes and how it lists them, as XenForo's article and question forums do. As an add-on developer, add one when a whole forum should work differently. The example adds a "Reviews" forum, where every new thread is a review, with a setting that also allows ordinary discussions.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- [Add a thread type](./add-a-thread-type.md) for the forum's threads. The example uses `demo_review` from that guide. You can also use one of XenForo's, such as `article`.

## Steps

### Create the handler

Create `src/addons/Demo/Example/ForumType/ReviewHandler.php`:

```php
<?php

namespace Demo\Example\ForumType;

use XF\Entity\Forum;
use XF\Entity\Node;
use XF\ForumType\AbstractHandler;
use XF\Http\Request;
use XF\Mvc\Entity\Entity;
use XF\Mvc\FormAction;
use XF\Mvc\Reply\View;

class ReviewHandler extends AbstractHandler
{
    public function getDefaultThreadType(Forum $forum): string
    {
        return 'demo_review';
    }

    public function getDisplayOrder(): int
    {
        return 100;
    }

    public function getTypeIconClass(): string
    {
        return 'fa-star';
    }

    public function getTypeActionPhrase(string $context)
    {
        return \XF::phrase('forum_type_action.demo_review');
    }

    public function getExtraAllowedThreadTypes(Forum $forum): array
    {
        return $forum->type_config['allow_discussions'] ? ['discussion'] : [];
    }

    public function getDefaultTypeConfig(): array
    {
        return ['allow_discussions' => false];
    }

    protected function getTypeConfigColumnDefinitions(): array
    {
        return ['allow_discussions' => ['type' => Entity::BOOL]];
    }

    public function setupTypeConfigEdit(View $reply, Node $node, Forum $forum, array &$typeConfig)
    {
        return 'demo_example_forum_type_config_review';
    }

    public function setupTypeConfigSave(FormAction $form, Node $node, Forum $forum, Request $request)
    {
        $validator = $this->getTypeConfigValidator($forum);
        $validator->allow_discussions = $request->filter('type_config.allow_discussions', 'bool');

        return $validator;
    }
}
```

Only the first three methods are required. The display order places the type in the list that administrators choose from, lowest first. `getTypeActionPhrase()` replaces the text of the **Post thread** button.

The last four methods add the setting. XenForo stores the values with the forum, and you read them from `$forum->type_config`. To let the REST API change the setting too, override `setupTypeConfigApiSave()`.

### Register the type

1. Add an install step to your Setup class:

   ```php
   public function installStep2()
   {
       $this->insertForumType('demo_review', \Demo\Example\ForumType\ReviewHandler::class, 'Demo/Example');
   }
   ```

2. Run it on your development board, in its root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 2
   ```

3. [Add the phrases](../templates/add-a-phrase.md):

   | Phrase | Example text |
   | --- | --- |
   | `forum_type.demo_review` | Reviews |
   | `forum_type_desc.demo_review` | Members post reviews with a rating. |
   | `forum_type_action.demo_review` | Post review |
   | `demo_example_allow_discussions` | Allow ordinary discussions |

4. [Add the admin template](../templates/add-a-template.md) `demo_example_forum_type_config_review`, which XenForo puts in the forum's edit form:

   ```html
   <xf:checkboxrow>
       <xf:option name="type_config[allow_discussions]" selected="{$typeConfig.allow_discussions}"
           label="{{ phrase('demo_example_allow_discussions') }}" />
   </xf:checkboxrow>
   ```

### Change the thread list

By default, the forum uses the standard thread list. To change it, override any of these methods:

| Method | Use it to |
| --- | --- |
| `getForumViewAndTemplate()` | Use your own [view class](../../concepts/architecture/renderers-and-views.md) and template for the forum's page |
| `getForumViewTemplateOverrides()` | Use your own macro for each thread in the list, or for the quick thread form |
| `adjustForumViewParams()` | Pass more variables to the template |
| `adjustForumThreadListFinder()` | Load more data with the threads |
| `getThreadListSortOptions()` | Add a sort order |
| `getForumFilterInput()` and `applyForumFilters()` | Add a filter |
| `getThreadsPerPage()` | Show more or fewer threads on a page |

For example, this uses your own template:

```php
public function getForumViewAndTemplate(Forum $forum): array
{
    return ['Demo\Example:Forum\ViewTypeReview', 'demo_example_forum_view_type_review'];
}
```

You don't have to create the view class. If it doesn't exist, XenForo uses its standard one. Extend XenForo's `forum_view` in that public template, so that you write only what's different:

```html
<xf:extends template="forum_view" />

<xf:extension id="above_thread_list">
    <div class="blockMessage">{{ phrase('demo_example_review_guidelines') }}</div>
</xf:extension>
```

### Clean up on uninstall

Forums of a type that no longer exists behave as general discussion forums. So that they're also saved as such, change them, then remove your type:

```php
public function uninstallStep2()
{
    $this->db()->update('xf_forum', [
        'forum_type_id' => 'discussion',
        'type_config' => '[]',
    ], 'forum_type_id = ?', 'demo_review');

    $this->db()->delete('xf_forum_type', 'forum_type_id = ?', 'demo_review');
    \XF::repository(\XF\Repository\ForumTypeRepository::class)->rebuildForumTypeCache();
}
```

## Check that it worked

1. Go to **Forums > Nodes**, select **Add node** and, under **Node type**, select **Forum**. **Reviews** is under **Forum type**.
2. Select **Reviews**, then **Proceed...**, and create the forum with your setting off. On the public site, its button says **Post review**, and the form creates a review.
3. Edit the forum, select **Allow ordinary discussions**, and save. The form for a new thread now also offers a discussion.

## Related

- [Nodes, forum types and thread types](../../concepts/systems/nodes-and-types.md)
- [Forum types](../../../manual/concepts/forums/forum-types.md): the types that XenForo includes
- [Change a forum's type](../../../manual/running/forums-and-content/nodes/change-a-forums-type.md)
- [Extend a class](../extending/extend-a-class.md): change one of XenForo's forum types instead
