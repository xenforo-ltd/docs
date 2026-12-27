---
title: Add prefixes to your content
description: Give an add-on's content administrator-defined prefixes, as threads have, using the abstract prefix classes.
type: how-to
covers:
  - extension-point:XF:prefixes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A prefix is a short label shown in front of a title, such as "Solved" on a thread. Administrators create the prefixes and choose where each one can be used, and people pick one when they post. As an add-on developer, you can give your own content the same feature by extending XenForo's abstract prefix classes, which include the pages for managing prefixes.

[Thread prefixes](../../../manual/concepts/content/thread-prefixes.md) describes how prefixes behave for administrators and members.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Build a category tree](./build-a-category-tree.md). The examples let administrators choose the prefixes for each `Demo\Example:Category`.
- [Create the entity](../data/create-an-entity.md) for your content, and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the content type `demo_item`, a `title` and a `Category` relation.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the forms that post and edit an item.
- [Add an admin permission](../options-and-permissions/add-an-admin-permission.md), here `demoExample`.

## Steps

### Create the tables

[Add three tables and two columns](../add-ons/create-database-tables.md) in your [Setup class](../add-ons/write-a-setup-class.md):

```php
use XF\Db\Schema\Alter;
use XF\Db\Schema\Create;

$sm = $this->schemaManager();

$sm->createTable('demo_item_prefix', function (Create $table)
{
    $table->addColumn('prefix_id', 'int')->autoIncrement();
    $table->addColumn('prefix_group_id', 'int');
    $table->addColumn('display_order', 'int');
    $table->addColumn('materialized_order', 'int');
    $table->addColumn('css_class', 'varchar', 50)->setDefault('');
    $table->addColumn('allowed_user_group_ids', 'blob');
    $table->addKey('materialized_order');
});
$sm->createTable('demo_item_prefix_group', function (Create $table)
{
    $table->addColumn('prefix_group_id', 'int')->autoIncrement();
    $table->addColumn('display_order', 'int');
});
$sm->createTable('demo_category_prefix', function (Create $table)
{
    $table->addColumn('category_id', 'int');
    $table->addColumn('prefix_id', 'int');
    $table->addPrimaryKey(['category_id', 'prefix_id']);
    $table->addKey('prefix_id');
});
$sm->alterTable('demo_category', function (Alter $table)
{
    $table->addColumn('prefix_cache', 'mediumblob');
});
$sm->alterTable('demo_item', function (Alter $table)
{
    $table->addColumn('prefix_id', 'int')->setDefault(0);
    $table->addKey('prefix_id');
});
```

There are no title columns, because each prefix's title is a [phrase](../../concepts/systems/phrases.md), here `demo_item_prefix.<id>`. That lets administrators translate it.

### Create the entities

Create three [entities](../../concepts/data/entities-finders-repositories.md) in the `Entity` folder. XenForo adds `Group` to the prefix's class name to find its group, so keep those two names in step.

1. The prefix, `ItemPrefix.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use Demo\Example\Repository\CategoryPrefixRepository;
   use XF\Entity\AbstractPrefix;
   use XF\Mvc\Entity\Structure;

   class ItemPrefix extends AbstractPrefix
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrefix';
       }

       protected static function getContentType()
       {
           return 'demo_item';
       }

       protected function _postDelete()
       {
           parent::_postDelete();

           $this->repository(CategoryPrefixRepository::class)->removePrefixAssociations($this);
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure($structure, 'demo_item_prefix', 'Demo\Example:ItemPrefix');

           $structure->relations['CategoryPrefixes'] = [
               'entity' => 'Demo\Example:CategoryPrefix',
               'type' => self::TO_MANY,
               'conditions' => 'prefix_id',
           ];

           return $structure;
       }
   }
   ```

   To let administrators write a description and usage help for each prefix, pass `['has_description' => true, 'has_usage_help' => true]` as the fourth argument of `setupDefaultStructure()`.

2. The group that administrators sort prefixes into, `ItemPrefixGroup.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractPrefixGroup;
   use XF\Mvc\Entity\Structure;

   class ItemPrefixGroup extends AbstractPrefixGroup
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrefix';
       }

       protected static function getContentType()
       {
           return 'demo_item';
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure(
               $structure,
               'demo_item_prefix_group',
               'Demo\Example:ItemPrefixGroup',
               'Demo\Example:ItemPrefix'
           );

           return $structure;
       }
   }
   ```

3. The link between a prefix and a category, `CategoryPrefix.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractPrefixMap;
   use XF\Mvc\Entity\Structure;

   class CategoryPrefix extends AbstractPrefixMap
   {
       public static function getContainerKey()
       {
           return 'category_id';
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure(
               $structure,
               'demo_category_prefix',
               'Demo\Example:CategoryPrefix',
               'Demo\Example:ItemPrefix'
           );

           return $structure;
       }
   }
   ```

### Create the repositories

1. `Repository/ItemPrefixRepository.php` names the registry entry where XenForo caches the prefixes. A registry key can have up to 25 characters.

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Repository\AbstractPrefix;

   class ItemPrefixRepository extends AbstractPrefix
   {
       protected function getRegistryKey()
       {
           return 'demoItemPrefixes';
       }

       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrefix';
       }
   }
   ```

2. `Repository/CategoryPrefixRepository.php` copies each category's list of prefixes to its `prefix_cache` column whenever the list changes:

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Entity\AbstractPrefix;
   use XF\Repository\AbstractPrefixMap;

   class CategoryPrefixRepository extends AbstractPrefixMap
   {
       protected function getMapEntityIdentifier()
       {
           return 'Demo\Example:CategoryPrefix';
       }

       protected function getAssociationsForPrefix(AbstractPrefix $prefix)
       {
           return $prefix->getRelation('CategoryPrefixes');
       }

       protected function updateAssociationCache(array $cache)
       {
           $categories = $this->em->findByIds('Demo\Example:Category', array_keys($cache));
           foreach ($categories AS $category)
           {
               $category->prefix_cache = $cache[$category->category_id];
               $category->saveIfChanged();
           }
       }
   }
   ```

### Make the prefixes available to templates

XenForo's prefix template functions read the prefixes from the [app container](../../concepts/architecture/app-and-container.md), under the key `prefixes.` followed by your content type. Add that key when the [code event](../extending/listen-to-a-code-event.md) `app_setup` fires.

1. Create the listener. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:listener Demo/Example:app_setup
   ```

2. Complete the method in `Listener.php`:

   ```php
   public static function appSetup(\XF\App $app)
   {
       $app->container()['prefixes.demo_item'] = $app->fromRegistry(
           'demoItemPrefixes',
           function (\XF\Container $c)
           {
               return $c['em']->getRepository('Demo\Example:ItemPrefix')->rebuildPrefixCache();
           }
       );
   }
   ```

### Add the admin control panel pages

1. Create the [admin controller](../controllers-and-routes/add-a-control-panel-page.md) in `Admin/Controller/ItemPrefixController.php`. The parent class provides all the pages, so you only add the list of categories:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use Demo\Example\Repository\CategoryPrefixRepository;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Admin\Controller\AbstractPrefix;
   use XF\Mvc\FormAction;
   use XF\Mvc\ParameterBag;
   use XF\Mvc\Reply\View;

   class ItemPrefixController extends AbstractPrefix
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }

       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrefix';
       }

       protected function getLinkPrefix()
       {
           return 'demo-example/prefixes';
       }

       protected function getTemplatePrefix()
       {
           return 'demo_example_item_prefix';
       }

       protected function prefixAddEditResponse(\XF\Entity\AbstractPrefix $prefix)
       {
           $reply = parent::prefixAddEditResponse($prefix);

           if ($reply instanceof View)
           {
               $associations = $prefix->getRelationOrDefault('CategoryPrefixes', false);
               $reply->setParams([
                   'categoryTree' => $this->repository(CategoryRepository::class)->createCategoryTree(),
                   'categoryIds' => $associations->pluckNamed('category_id'),
               ]);
           }

           return $reply;
       }

       protected function saveAdditionalData(FormAction $form, \XF\Entity\AbstractPrefix $prefix)
       {
           $categoryIds = $this->filter('category_ids', 'array-uint');

           $form->complete(function () use ($prefix, $categoryIds)
           {
               $this->repository(CategoryPrefixRepository::class)
                   ->updatePrefixAssociations($prefix, $categoryIds);
           });
       }
   }
   ```

2. Add two routes, one for prefixes and one for groups, and a navigation entry. Run these in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=prefixes --format="prefixes/:int<prefix_id,title>/" \
     --controller=ItemPrefixController --context=demoExamplePrefixes --no-controller
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=prefixes/group --format="prefixes/group/:int<prefix_group_id,title>/" \
     --controller=ItemPrefixController --action-prefix=Group \
     --context=demoExamplePrefixes --no-controller
   php cmd.php xf-make:admin-navigation Demo/Example:demoExamplePrefixes \
     --title="Example prefixes" --parent=content \
     --link=demo-example/prefixes --permission=demoExample
   ```

3. [Add the admin templates](../templates/add-a-template.md). Each one includes a template that XenForo provides:

   | Template | Content |
   | --- | --- |
   | `demo_example_item_prefix_list` | `<xf:title>{{ phrase('prefixes') }}</xf:title>` and `<xf:include template="base_prefix_list" />` |
   | `demo_example_item_prefix_edit` | See below |
   | `demo_example_item_prefix_delete` | `<xf:include template="base_prefix_delete" />` |
   | `demo_example_item_prefix_group_edit` | `<xf:include template="base_prefix_group_edit" />` |
   | `demo_example_item_prefix_group_delete` | `<xf:include template="base_prefix_group_delete" />` |
   | `demo_example_item_prefix_quickset_chooser` | See below |
   | `demo_example_item_prefix_quickset_editor` | `<xf:include template="base_prefix_quickset_editor" />` |

   `demo_example_item_prefix_edit` adds the category list to the form:

   ```html
   <xf:include template="base_prefix_edit">
       <xf:set var="$extraOptions">
           <xf:selectrow name="category_ids[]" value="{$categoryIds}" multiple="multiple" size="7"
               label="{{ phrase('categories') }}">
               <xf:foreach loop="$categoryTree.getFlattened(0)" value="$treeEntry">
                   <xf:option value="{$treeEntry.record.category_id}">{{ repeat('--', $treeEntry.depth) }} {$treeEntry.record.title}</xf:option>
               </xf:foreach>
           </xf:selectrow>
       </xf:set>
   </xf:include>
   ```

   `demo_example_item_prefix_quickset_chooser` needs your content type, to look up the titles:

   ```html
   <xf:include template="base_prefix_quickset_chooser">
       <xf:set var="$prefixType" value="demo_item" />
   </xf:include>
   ```

### Let people choose a prefix

1. In the `Category` entity, add the column to the structure, and methods that return the prefixes a member can use:

   ```php
   $structure->columns['prefix_cache'] = ['type' => self::JSON_ARRAY, 'default' => []];
   ```

   ```php
   public function getUsablePrefixes($forcePrefixId = 0)
   {
       if (!$this->prefix_cache)
       {
           return [];
       }

       return $this->finder('Demo\Example:ItemPrefix')
           ->where('prefix_id', $this->prefix_cache)
           ->order('materialized_order')
           ->fetch()
           ->filter(function (ItemPrefix $prefix) use ($forcePrefixId)
           {
               return $prefix->prefix_id == $forcePrefixId || $prefix->isUsableByUser();
           })
           ->groupBy('prefix_group_id');
   }

   public function isPrefixValid($prefixId)
   {
       return !$prefixId || isset($this->prefix_cache[$prefixId]);
   }

   public function isPrefixUsable($prefixId)
   {
       if (!$prefixId)
       {
           return true;
       }

       $prefix = $this->isPrefixValid($prefixId)
           ? $this->em()->find('Demo\Example:ItemPrefix', $prefixId)
           : null;
       return $prefix && $prefix->isUsableByUser();
   }
   ```

   `$forcePrefixId` keeps an item's existing prefix in the list when someone who can't use that prefix edits the item.

2. In the `Item` entity, add the column. Clear the prefix if the item moves to a category that doesn't offer it:

   ```php
   $structure->columns['prefix_id'] = ['type' => self::UINT, 'default' => 0];
   ```

   ```php
   protected function _preSave()
   {
       if ($this->prefix_id && $this->isChanged(['prefix_id', 'category_id'])
           && !$this->Category->isPrefixValid($this->prefix_id))
       {
           $this->prefix_id = 0;
       }
   }
   ```

3. In the public template for your form, replace the title row with a row that has both inputs. Pass it the item, and `$category->getUsablePrefixes($item->prefix_id)` as `$prefixes`. For a new item, `CreatorService` has the item before it's saved: create the service before the `isPost()` check, and use `$creator->getItem()`:

   ```html
   <xf:prefixinputrow label="{{ phrase('title') }}"
       prefixes="{$prefixes}"
       type="demo_item"
       prefix-value="{$item.prefix_id}"
       textbox-value="{$item.title}"
       maxlength="{{ max_length($item, 'title') }}" />
   ```

4. The row sends `prefix_id` and `title`. Before you validate the item, check that the person can use the prefix, because the entity checks only that the category offers it:

   ```php
   $prefixId = $this->filter('prefix_id', 'uint');
   if ($prefixId == $item->prefix_id || $category->isPrefixUsable($prefixId))
   {
       $item->prefix_id = $prefixId;
   }
   ```

   In `ItemController::actionEdit()`, `$category` is `$item->Category`.

### Show the prefix

Put the `prefix()` function in front of the title wherever you show it:

```html
{{ prefix('demo_item', $item) }}{$item.title}
```

It returns HTML. Where only text is allowed, such as in a page's `<title>`, pass `'plain'` as a third argument.

## Check that it worked

1. Go to **Content > Example prefixes**, select **Add prefix**, enter a title, select a category and save.
2. As a member, start an item in that category. The prefix is in the list beside the title. In a category you didn't select, it isn't.
3. Save an item with the prefix. Its title is shown with the prefix in front.

If the prefix can be selected but isn't shown in front of the title, check that the listener runs and that its container key ends with your content type.

## Undo the change

Administrators, not your add-on, created the phrases that hold the prefix titles, so XenForo doesn't remove them when your add-on is uninstalled. Delete them in an uninstall step of your Setup class, along with the tables:

```php
foreach (['demo_item_prefix.%', 'demo_item_prefix_group.%'] AS $title)
{
    $phrases = \XF::finder('XF:Phrase')->where('title', 'LIKE', $title)->fetch();
    foreach ($phrases AS $phrase)
    {
        $phrase->delete();
    }
}
```

## Related

- [Add custom fields to your content](./add-custom-fields.md): collect more information, with fields that administrators define
- [Add prompts to your content](./add-prompts.md): show suggestions in an empty title box
- [Create a thread prefix](../../../manual/running/forums-and-content/threads/create-a-thread-prefix.md): how administrators use pages like these
