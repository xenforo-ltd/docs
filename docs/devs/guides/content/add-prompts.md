---
title: Add prompts to your content
description: Show administrator-defined prompts in an add-on's content form, as thread prompts do, using the abstract prompt classes.
type: how-to
covers:
  - extension-point:XF:prompts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A prompt is the hint shown in an empty title box, such as "What do you want to sell?". Administrators write the prompts and choose where each one appears. If a place has several, visitors see one at random. As an add-on developer, you can offer [the same feature that threads have](../../../manual/running/forums-and-content/threads/create-a-thread-prompt.md) in the form for your own content, by extending XenForo's abstract prompt classes.

The classes follow the same pattern as [prefixes](./add-prefixes.md), but a prompt has no style, no [user group](../../../manual/concepts/groups-and-permissions/user-groups.md) restrictions, and no [listener](../extending/listen-to-a-code-event.md) to write.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Build a category tree](./build-a-category-tree.md). The examples let administrators choose the prompts for each `Demo\Example:Category`.
- [Create the entity](../data/create-an-entity.md) for your content, and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the content type `demo_item`, a `title` and a `Category` relation.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the form that posts an item.
- [Add an admin permission](../options-and-permissions/add-an-admin-permission.md), here `demoExample`.

## Steps

### Create the tables

[Add three tables and a column](../add-ons/create-database-tables.md) in your [Setup class](../add-ons/write-a-setup-class.md):

```php
use XF\Db\Schema\Alter;
use XF\Db\Schema\Create;

$sm = $this->schemaManager();

$sm->createTable('demo_item_prompt', function (Create $table)
{
    $table->addColumn('prompt_id', 'int')->autoIncrement();
    $table->addColumn('prompt_group_id', 'int');
    $table->addColumn('display_order', 'int');
    $table->addColumn('materialized_order', 'int');
    $table->addKey('materialized_order');
});
$sm->createTable('demo_item_prompt_group', function (Create $table)
{
    $table->addColumn('prompt_group_id', 'int')->autoIncrement();
    $table->addColumn('display_order', 'int');
});
$sm->createTable('demo_category_prompt', function (Create $table)
{
    $table->addColumn('category_id', 'int');
    $table->addColumn('prompt_id', 'int');
    $table->addPrimaryKey(['category_id', 'prompt_id']);
    $table->addKey('prompt_id');
});
$sm->alterTable('demo_category', function (Alter $table)
{
    $table->addColumn('prompt_cache', 'mediumblob');
});
```

The text of each prompt is a [phrase](../../concepts/systems/phrases.md), here `demo_item_prompt.<id>`, so it isn't in these tables.

### Create the entities

Create three [entities](../../concepts/data/entities-finders-repositories.md) in the `Entity` folder. XenForo adds `Group` to the prompt's class name to find its group, so keep those two names in step.

1. The prompt, `ItemPrompt.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use Demo\Example\Repository\CategoryPromptRepository;
   use XF\Entity\AbstractPrompt;
   use XF\Mvc\Entity\Structure;

   class ItemPrompt extends AbstractPrompt
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrompt';
       }

       protected static function getContentType()
       {
           return 'demo_item';
       }

       protected function _postDelete()
       {
           parent::_postDelete();

           $this->repository(CategoryPromptRepository::class)->removePromptAssociations($this);
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure($structure, 'demo_item_prompt', 'Demo\Example:ItemPrompt');

           $structure->relations['CategoryPrompts'] = [
               'entity' => 'Demo\Example:CategoryPrompt',
               'type' => self::TO_MANY,
               'conditions' => 'prompt_id',
           ];

           return $structure;
       }
   }
   ```

2. The group that administrators sort prompts into, `ItemPromptGroup.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractPromptGroup;
   use XF\Mvc\Entity\Structure;

   class ItemPromptGroup extends AbstractPromptGroup
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrompt';
       }

       protected static function getContentType()
       {
           return 'demo_item';
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure(
               $structure,
               'demo_item_prompt_group',
               'Demo\Example:ItemPromptGroup',
               'Demo\Example:ItemPrompt'
           );

           return $structure;
       }
   }
   ```

3. The link between a prompt and a category, `CategoryPrompt.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractPromptMap;
   use XF\Mvc\Entity\Structure;

   class CategoryPrompt extends AbstractPromptMap
   {
       public static function getContainerKey()
       {
           return 'category_id';
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure(
               $structure,
               'demo_category_prompt',
               'Demo\Example:CategoryPrompt',
               'Demo\Example:ItemPrompt'
           );

           return $structure;
       }
   }
   ```

### Create the repositories

1. `Repository/ItemPromptRepository.php`:

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Repository\AbstractPrompt;

   class ItemPromptRepository extends AbstractPrompt
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrompt';
       }
   }
   ```

2. `Repository/CategoryPromptRepository.php` copies each category's list of prompts to its `prompt_cache` column whenever the list changes:

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Entity\AbstractPrompt;
   use XF\Repository\AbstractPromptMap;

   class CategoryPromptRepository extends AbstractPromptMap
   {
       protected function getMapEntityIdentifier()
       {
           return 'Demo\Example:CategoryPrompt';
       }

       protected function getAssociations(AbstractPrompt $prompt)
       {
           return $prompt->getRelation('CategoryPrompts');
       }

       protected function updateAssociationCache(array $cache)
       {
           $categories = $this->em->findByIds('Demo\Example:Category', array_keys($cache));
           foreach ($categories AS $category)
           {
               $category->prompt_cache = $cache[$category->category_id];
               $category->saveIfChanged();
           }
       }
   }
   ```

### Add the admin control panel pages

1. Create the [admin controller](../controllers-and-routes/add-a-control-panel-page.md) in `Admin/Controller/ItemPromptController.php`. The parent class provides all the pages, so you only add the list of categories:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use Demo\Example\Repository\CategoryPromptRepository;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Admin\Controller\AbstractPrompt;
   use XF\Mvc\FormAction;
   use XF\Mvc\ParameterBag;
   use XF\Mvc\Reply\View;

   class ItemPromptController extends AbstractPrompt
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }

       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemPrompt';
       }

       protected function getLinkPrefix()
       {
           return 'demo-example/prompts';
       }

       protected function getTemplatePrefix()
       {
           return 'demo_example_item_prompt';
       }

       protected function promptAddEditResponse(\XF\Entity\AbstractPrompt $prompt)
       {
           $reply = parent::promptAddEditResponse($prompt);

           if ($reply instanceof View)
           {
               $associations = $prompt->getRelationOrDefault('CategoryPrompts', false);
               $reply->setParams([
                   'categoryTree' => $this->repository(CategoryRepository::class)->createCategoryTree(),
                   'categoryIds' => $associations->pluckNamed('category_id'),
               ]);
           }

           return $reply;
       }

       protected function saveAdditionalData(FormAction $form, \XF\Entity\AbstractPrompt $prompt)
       {
           $categoryIds = $this->filter('category_ids', 'array-uint');

           $form->complete(function () use ($prompt, $categoryIds)
           {
               $this->repository(CategoryPromptRepository::class)
                   ->updatePromptAssociations($prompt, $categoryIds);
           });
       }
   }
   ```

2. Add two routes, one for prompts and one for groups, and a navigation entry. Run these in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=prompts --format="prompts/:int<prompt_id,title>/" \
     --controller=ItemPromptController --context=demoExamplePrompts --no-controller
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=prompts/group --format="prompts/group/:int<prompt_group_id,title>/" \
     --controller=ItemPromptController --action-prefix=Group \
     --context=demoExamplePrompts --no-controller
   php cmd.php xf-make:admin-navigation Demo/Example:demoExamplePrompts \
     --title="Example prompts" --parent=content \
     --link=demo-example/prompts --permission=demoExample
   ```

3. [Add the admin templates](../templates/add-a-template.md). Each one includes a template that XenForo provides:

   | Template | Content |
   | --- | --- |
   | `demo_example_item_prompt_list` | `<xf:title>{{ phrase('admin_navigation.demoExamplePrompts') }}</xf:title>` and `<xf:include template="base_prompt_list" />` |
   | `demo_example_item_prompt_edit` | See below |
   | `demo_example_item_prompt_delete` | `<xf:include template="base_prompt_delete" />` |
   | `demo_example_item_prompt_group_edit` | `<xf:include template="base_prompt_group_edit" />` |
   | `demo_example_item_prompt_group_delete` | `<xf:include template="base_prompt_group_delete" />` |
   | `demo_example_item_prompt_quickset_chooser` | `<xf:include template="base_prompt_quickset_chooser" />` |
   | `demo_example_item_prompt_quickset_editor` | `<xf:include template="base_prompt_quickset_editor" />` |

   `demo_example_item_prompt_edit` adds the category list to the form:

   ```html
   <xf:include template="base_prompt_edit">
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

### Show a prompt in your form

1. [Add a phrase](../templates/add-a-phrase.md) named `demo_item_prompt.default`, such as "Item title". It's used in categories that have no prompts.

2. In the `Category` entity, add the column and a getter to the structure, and the method that chooses a prompt:

   ```php
   $structure->columns['prompt_cache'] = ['type' => self::JSON_ARRAY, 'default' => []];
   $structure->getters['item_prompt'] = true;
   ```

   ```php
   public function getItemPrompt()
   {
       $promptId = $this->prompt_cache ? array_rand($this->prompt_cache) : 'default';

       return \XF::phrase('demo_item_prompt.' . $promptId);
   }
   ```

3. In the public template for your form, use the prompt as the placeholder of the title input. This works on `<xf:prefixinputrow>` too:

   ```html
   <xf:textboxrow name="title" value="{$item.title}"
       placeholder="{$category.item_prompt}"
       label="{{ phrase('title') }}" />
   ```

## Check that it worked

1. Go to **Content > Example prompts** and add two prompts for the same category.
2. As a member, open the form for a new item in that category and reload the page a few times. The empty title box shows one prompt or the other.
3. Open the form in a category with no prompts. The title box shows the text of your default phrase.

## Undo the change

Administrators, not your add-on, created the phrases that hold the prompts, so XenForo doesn't remove them when your add-on is uninstalled. Delete them in an uninstall step of your Setup class, along with the tables. The `addon_id` condition leaves out your add-on's own phrases, such as `demo_item_prompt.default`:

```php
foreach (['demo_item_prompt.%', 'demo_item_prompt_group.%'] AS $title)
{
    $phrases = \XF::finder('XF:Phrase')
        ->where('title', 'LIKE', $title)
        ->where('addon_id', '')
        ->fetch();
    foreach ($phrases AS $phrase)
    {
        $phrase->delete();
    }
}
```

## Related

- [Add prefixes to your content](./add-prefixes.md): label titles, with prefixes that administrators define
- [Create a thread prompt](../../../manual/running/forums-and-content/threads/create-a-thread-prompt.md): how administrators use pages like these
