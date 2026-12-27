---
title: Let users watch your content
description: Add a Watch button to an add-on's content, and keep a record of who watches it and how they want to be told.
type: how-to
covers:
  - extension-point:XF:watch-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Members [watch](../../../manual/using/notifications/watch-a-forum.md) a forum or thread to hear about new posts in it. As an add-on developer, you can give your own content the same **Watch** button. XenForo has no shared code for this, so you add a table with one row for each member and thing they watch, and a small form that adds and removes rows. This guide does that for a category. Sending the alerts and emails is the next guide, [Notify users watching your content](./notify-watchers.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for what members watch ([what an entity is](../../concepts/data/entities-finders-repositories.md)), and [add a public page](../controllers-and-routes/add-a-public-page.md) that shows it. The examples use `Demo\Example:Category`, its controller `CategoryController`, the route `demo-categories` and the template `demo_example_category_view`. The entity also needs a `canView(&$error = null)` method, which says who can see the category.

## Steps

### Store who watches what

1. [Create the table](../add-ons/create-database-tables.md) in an install step of your Setup class. The primary key allows one row for each member and category:

   ```php
   $this->schemaManager()->createTable('demo_category_watch', function (Create $table)
   {
       $table->addColumn('user_id', 'int');
       $table->addColumn('category_id', 'int');
       $table->addColumn('email_subscribe', 'tinyint')->setDefault(0);
       $table->addPrimaryKey(['user_id', 'category_id']);
       $table->addKey(['category_id', 'email_subscribe']);
   });
   ```

   Drop the table in an uninstall step. If the add-on is already installed on your board, [run the new install step](../add-ons/write-a-setup-class.md).

2. Create the entity `Entity/CategoryWatch.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Mvc\Entity\Entity;
   use XF\Mvc\Entity\Structure;

   class CategoryWatch extends Entity
   {
       public static function getStructure(Structure $structure)
       {
           $structure->table = 'demo_category_watch';
           $structure->shortName = 'Demo\Example:CategoryWatch';
           $structure->primaryKey = ['user_id', 'category_id'];
           $structure->columns = [
               'user_id' => ['type' => self::UINT, 'required' => true],
               'category_id' => ['type' => self::UINT, 'required' => true],
               'email_subscribe' => ['type' => self::BOOL, 'default' => false],
           ];
           $structure->relations = [
               'User' => [
                   'entity' => 'XF:User',
                   'type' => self::TO_ONE,
                   'conditions' => 'user_id',
                   'primary' => true,
               ],
           ];

           return $structure;
       }
   }
   ```

3. In the `getStructure()` method of the category entity, add a relation to the watch records. Because of `key`, `$category->Watch[$userId]` is that member's record:

   ```php
   $structure->relations['Watch'] = [
       'entity' => 'Demo\Example:CategoryWatch',
       'type' => self::TO_MANY,
       'conditions' => 'category_id',
       'key' => 'user_id',
   ];
   ```

4. In the same class, say who can watch, and remove the records when a category is deleted. If the class already has a `_postDelete()` method, add the line to it:

   ```php
   public function canWatch(&$error = null)
   {
       return (bool) \XF::visitor()->user_id;
   }

   protected function _postDelete()
   {
       $this->db()->delete('demo_category_watch', 'category_id = ?', $this->category_id);
   }
   ```

5. List the table in the code event listeners that [handle merged and deleted members](../extending/handle-user-changes.md).

### Change the watch state

Create `Repository/CategoryWatchRepository.php`. In a [repository](../data/create-a-repository.md), other code can call it too, such as to watch a category automatically when a member posts in it:

```php
<?php

namespace Demo\Example\Repository;

use Demo\Example\Entity\Category;
use Demo\Example\Entity\CategoryWatch;
use XF\Entity\User;
use XF\Mvc\Entity\Repository;

class CategoryWatchRepository extends Repository
{
    public function setWatchState(Category $category, User $user, string $action, array $config = []): void
    {
        if (!$category->category_id || !$user->user_id)
        {
            throw new \InvalidArgumentException('Invalid category or user');
        }

        $watch = $this->em->find(CategoryWatch::class, [
            'user_id' => $user->user_id,
            'category_id' => $category->category_id,
        ]);

        switch ($action)
        {
            case 'watch':
                if (!$watch)
                {
                    $watch = $this->em->create(CategoryWatch::class);
                    $watch->user_id = $user->user_id;
                    $watch->category_id = $category->category_id;
                }
                $watch->bulkSet($config);
                $watch->save();
                break;

            case 'delete':
                if ($watch)
                {
                    $watch->delete();
                }
                break;

            default:
                throw new \InvalidArgumentException("Unknown action '$action'");
        }
    }
}
```

### Add the form and the button

1. Add an action to `CategoryController`, with `use Demo\Example\Repository\CategoryWatchRepository;` at the top of the file:

   ```php
   public function actionWatch(ParameterBag $params)
   {
       $category = $this->assertViewableRecord(Category::class, $params->category_id);
       if (!$category->canWatch($error))
       {
           return $this->noPermission($error);
       }

       $visitor = \XF::visitor();

       if ($this->isPost())
       {
           $stop = $this->filter('stop', 'bool');
           $config = $stop ? [] : [
               'email_subscribe' => $this->filter('email_subscribe', 'bool'),
           ];

           $watchRepo = $this->repository(CategoryWatchRepository::class);
           $watchRepo->setWatchState($category, $visitor, $stop ? 'delete' : 'watch', $config);

           $redirect = $this->redirect($this->buildLink('demo-categories', $category));
           $redirect->setJsonParam('switchKey', $stop ? 'watch' : 'unwatch');
           return $redirect;
       }

       $viewParams = [
           'category' => $category,
           'isWatched' => !empty($category->Watch[$visitor->user_id]),
       ];
       return $this->view('Demo\Example:Category\Watch', 'demo_example_category_watch', $viewParams);
   }
   ```

   `switchKey` tells the button which text to show next.

2. [Add the public template](../templates/add-a-template.md) `demo_example_category_watch`. All its phrases are XenForo's own:

   ```html
   <xf:title>{{ $isWatched ? phrase('unwatch_category') : phrase('watch_category') }}</xf:title>
   <xf:breadcrumb href="{{ link('demo-categories', $category) }}">{$category.title}</xf:breadcrumb>

   <xf:form action="{{ link('demo-categories/watch', $category) }}" class="block" ajax="true">
       <div class="block-container">
           <div class="block-body">
               <xf:if is="$isWatched">
                   <xf:inforow rowtype="confirm">
                       {{ phrase('you_sure_you_want_to_unwatch_this_category') }}
                   </xf:inforow>
                   <xf:hiddenval name="stop">1</xf:hiddenval>
               <xf:else />
                   <xf:radiorow name="email_subscribe" label="{{ phrase('watch_category') }}"
                       value="{{ $xf.visitor.Option.interaction_watch_state == 'watch_email' ? 1 : 0 }}">
                       <xf:option value="1">{{ phrase('and_receive_email_notifications') }}</xf:option>
                       <xf:option value="0">{{ phrase('without_receiving_email_notifications') }}</xf:option>
                   </xf:radiorow>
               </xf:if>
           </div>
           <xf:if is="$isWatched">
               <xf:submitrow submit="{{ phrase('unwatch') }}" rowtype="simple" icon="notificationsOff" />
           <xf:else />
               <xf:submitrow submit="{{ phrase('watch') }}" icon="notificationsOn" />
           </xf:if>
       </div>
   </xf:form>
   ```

   The form starts on the choice in the member's [preferences](../../../manual/using/notifications/watch-content-automatically.md) for content they interact with.

3. Add the button to `demo_example_category_view`:

   ```html
   <xf:pageaction if="$category.canWatch()">
       <xf:button href="{{ link('demo-categories/watch', $category) }}" class="button--link"
           data-xf-click="switch-overlay"
           data-sk-watch="{{ phrase('watch') }}"
           data-sk-unwatch="{{ phrase('unwatch') }}">
           <xf:if is="{$category.Watch.{$xf.visitor.user_id}}">{{ phrase('unwatch') }}<xf:else />{{ phrase('watch') }}</xf:if>
       </xf:button>
   </xf:pageaction>
   ```

   `switch-overlay` opens the form over the page, then changes the button to the `data-sk-` text that matches `switchKey`, without reloading.

XenForo's **Watched** pages don't list your categories, so members see what they watch only on each category's own page unless you add a list.

## Check that it worked

1. As a member, open a category and select **Watch**. Choose **and receive email notifications**, then select **Watch** in the form. The button now says **Unwatch**.
2. Look at `demo_category_watch` in the database. It has a row with the member's ID, the category's ID and `email_subscribe` set to `1`.
3. Select **Unwatch**, and confirm. The row is gone.
4. Log out. The button isn't there.

## Undo the change

If a notifier uses the table, remove that first. Then remove the button, the `actionWatch()` method, the template, the repository, the `Watch` relation, the `_postDelete()` line, the listener entries and the `CategoryWatch` entity.

:::danger
Dropping the table permanently deletes the record of who watches what. This can't be undone.
:::

Then drop the `demo_category_watch` table.

## Related

- [Notify users watching your content](./notify-watchers.md): send the alerts and emails
- [Add an email stop handler](./add-an-email-stop-handler.md): let members turn off the emails from a link
- [Security in add-ons](../../concepts/architecture/security.md)
