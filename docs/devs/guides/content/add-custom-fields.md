---
title: Add custom fields to your content
description: Give an add-on's content custom fields that administrators define, as threads and members have.
type: how-to
covers:
  - extension-point:XF:custom-fields
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

[Custom fields](../../../manual/concepts/content/custom-fields.md) let administrators add their own questions to a form, such as a text box for a price or a list of conditions, and show the answers with the content. As an add-on developer, you can support them for your own content by extending XenForo's abstract field classes, which include the pages for managing fields and the checks on what people enter.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Build a category tree](./build-a-category-tree.md). The examples let administrators choose the fields for each `Demo\Example:Category`.
- [Create the entity](../data/create-an-entity.md) for your content. The examples use `Demo\Example:Item`, with a `Category` relation.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the forms that post and edit an item.
- [Add an admin permission](../options-and-permissions/add-an-admin-permission.md), here `demoExample`.

## Steps

### Create the tables

[Add three tables and two columns](../add-ons/create-database-tables.md) in your [Setup class](../add-ons/write-a-setup-class.md):

```php
use XF\Db\Schema\Alter;
use XF\Db\Schema\Create;

$sm = $this->schemaManager();

$sm->createTable('demo_item_field', function (Create $table)
{
    $table->addColumn('field_id', 'varbinary', 25)->primaryKey();
    $table->addColumn('display_group', 'varchar', 25);
    $table->addColumn('display_order', 'int')->setDefault(1);
    $table->addColumn('field_type', 'varbinary', 25)->setDefault('textbox');
    $table->addColumn('field_choices', 'blob');
    $table->addColumn('match_type', 'varbinary', 25)->setDefault('none');
    $table->addColumn('match_params', 'blob');
    $table->addColumn('max_length', 'int')->setDefault(0);
    $table->addColumn('required', 'tinyint')->setDefault(0);
    $table->addColumn('display_template', 'text');
    $table->addColumn('wrapper_template', 'text');
    $table->addKey(['display_group', 'display_order']);
});
$sm->createTable('demo_category_field', function (Create $table)
{
    $table->addColumn('field_id', 'varbinary', 25);
    $table->addColumn('category_id', 'int');
    $table->addPrimaryKey(['field_id', 'category_id']);
    $table->addKey('category_id');
});
$sm->createTable('demo_item_field_value', function (Create $table)
{
    $table->addColumn('item_id', 'int');
    $table->addColumn('field_id', 'varbinary', 25);
    $table->addColumn('field_value', 'mediumtext');
    $table->addPrimaryKey(['item_id', 'field_id']);
    $table->addKey('field_id');
});
$sm->alterTable('demo_category', function (Alter $table)
{
    $table->addColumn('field_cache', 'mediumblob');
});
$sm->alterTable('demo_item', function (Alter $table)
{
    $table->addColumn('custom_fields', 'mediumblob');
});
```

Answers are stored twice: all together in `custom_fields`, to show them quickly, and one per row in `demo_item_field_value`, so that you can search by them.

### Create the entities

1. Create the [entity](../../concepts/data/entities-finders-repositories.md) for a field in `Entity/ItemField.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use Demo\Example\Repository\CategoryFieldRepository;
   use XF\Entity\AbstractField;
   use XF\Mvc\Entity\Structure;

   class ItemField extends AbstractField
   {
       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemField';
       }

       protected static function getPhrasePrefix()
       {
           return 'demo_item_field';
       }

       protected function _postDelete()
       {
           $this->repository(CategoryFieldRepository::class)->removeFieldAssociations($this);
           $this->db()->delete('demo_item_field_value', 'field_id = ?', $this->field_id);

           parent::_postDelete();
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure($structure, 'demo_item_field', 'Demo\Example:ItemField', [
               'groups' => ['above_info', 'below_info'],
               'has_wrapper_template' => true,
           ]);

           $structure->relations['CategoryFields'] = [
               'entity' => 'Demo\Example:CategoryField',
               'type' => self::TO_MANY,
               'conditions' => 'field_id',
           ];

           return $structure;
       }
   }
   ```

   `groups` lists the places on your page where an administrator can show a field. The titles, descriptions and choices are [phrases](../../concepts/systems/phrases.md) that start with the value of `getPhrasePrefix()`.

2. Create the link between a field and a category in `Entity/CategoryField.php`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractFieldMap;
   use XF\Mvc\Entity\Structure;

   class CategoryField extends AbstractFieldMap
   {
       public static function getContainerKey()
       {
           return 'category_id';
       }

       public static function getStructure(Structure $structure)
       {
           self::setupDefaultStructure(
               $structure,
               'demo_category_field',
               'Demo\Example:CategoryField',
               'Demo\Example:ItemField'
           );

           return $structure;
       }
   }
   ```

3. In the `Category` entity, add the column that lists the category's fields:

   ```php
   $structure->columns['field_cache'] = ['type' => self::JSON_ARRAY, 'default' => []];
   ```

4. In the `Item` entity, add the column, a getter that returns the answers as an object, and the [behavior](../../concepts/data/entity-behaviors.md) that maintains the table of values:

   ```php
   $structure->columns['custom_fields'] = ['type' => self::JSON_ARRAY, 'default' => []];
   $structure->getters['custom_fields'] = true;
   $structure->behaviors['XF:CustomFieldsHolder'] = [
       'valueTable' => 'demo_item_field_value',
       'checkForUpdates' => ['category_id'],
       'getAllowedFields' => function (Item $item)
       {
           return $item->Category ? $item->Category->field_cache : [];
       },
   ];
   ```

   ```php
   public function getCustomFields()
   {
       $class = \XF::extendClass(\XF\CustomField\Set::class);

       return new $class($this->app()->container('customFields.demoItems'), $this);
   }
   ```

   With `checkForUpdates` and `getAllowedFields`, an item that moves to another category loses its answers to fields that the new category doesn't use.

### Create the repositories

1. `Repository/ItemFieldRepository.php` names the registry entry where XenForo caches the fields, which can have up to 25 characters, and gives a title to each of the groups in the entity:

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Repository\AbstractField;

   class ItemFieldRepository extends AbstractField
   {
       protected function getRegistryKey()
       {
           return 'demoItemFields';
       }

       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemField';
       }

       public function getDisplayGroups()
       {
           return [
               'above_info' => \XF::phrase('demo_example_above_item_information'),
               'below_info' => \XF::phrase('demo_example_below_item_information'),
           ];
       }
   }
   ```

   [Add the two phrases](../templates/add-a-phrase.md).

2. `Repository/CategoryFieldRepository.php` copies each category's list of fields to its `field_cache` column whenever the list changes:

   ```php
   <?php

   namespace Demo\Example\Repository;

   use XF\Entity\AbstractField;
   use XF\Repository\AbstractFieldMap;

   class CategoryFieldRepository extends AbstractFieldMap
   {
       protected function getMapEntityIdentifier()
       {
           return 'Demo\Example:CategoryField';
       }

       protected function getAssociationsForField(AbstractField $field)
       {
           return $field->getRelation('CategoryFields');
       }

       protected function updateAssociationCache(array $cache)
       {
           $categories = $this->em->findByIds('Demo\Example:Category', array_keys($cache));
           foreach ($categories AS $category)
           {
               $category->field_cache = $cache[$category->category_id];
               $category->saveIfChanged();
           }
       }
   }
   ```

### Load the field definitions

The getter and XenForo's templates read the fields from the [app container](../../concepts/architecture/app-and-container.md), under a key that starts with `customFields.`. Add that key when the [code event](../extending/listen-to-a-code-event.md) `app_setup` fires.

1. If your add-on doesn't listen to `app_setup` yet, create the listener. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:listener Demo/Example:app_setup
   ```

2. Add this to the method in `Listener.php`:

   ```php
   public static function appSetup(\XF\App $app)
   {
       $app->container()['customFields.demoItems'] = $app->fromRegistry(
           'demoItemFields',
           function (\XF\Container $c)
           {
               return $c['em']->getRepository('Demo\Example:ItemField')->rebuildFieldCache();
           },
           function (array $fields) use ($app)
           {
               $class = $app->extendClass(\XF\CustomField\DefinitionSet::class);

               return new $class($fields);
           }
       );
   }
   ```

### Add the admin control panel pages

1. Create the [admin controller](../controllers-and-routes/add-a-control-panel-page.md) in `Admin/Controller/ItemFieldController.php`. The parent class provides all the pages, so you only add the list of categories:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use Demo\Example\Repository\CategoryFieldRepository;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Admin\Controller\AbstractField;
   use XF\Mvc\FormAction;
   use XF\Mvc\ParameterBag;
   use XF\Mvc\Reply\View;

   class ItemFieldController extends AbstractField
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }

       protected function getClassIdentifier()
       {
           return 'Demo\Example:ItemField';
       }

       protected function getLinkPrefix()
       {
           return 'demo-example/fields';
       }

       protected function getTemplatePrefix()
       {
           return 'demo_example_item_field';
       }

       protected function fieldAddEditResponse(\XF\Entity\AbstractField $field)
       {
           $reply = parent::fieldAddEditResponse($field);

           if ($reply instanceof View)
           {
               $associations = $field->getRelationOrDefault('CategoryFields', false);
               $reply->setParams([
                   'categoryTree' => $this->repository(CategoryRepository::class)->createCategoryTree(),
                   'categoryIds' => $associations->pluckNamed('category_id'),
               ]);
           }

           return $reply;
       }

       protected function saveAdditionalData(FormAction $form, \XF\Entity\AbstractField $field)
       {
           $categoryIds = $this->filter('category_ids', 'array-uint');

           $form->complete(function () use ($field, $categoryIds)
           {
               $this->repository(CategoryFieldRepository::class)
                   ->updateFieldAssociations($field, $categoryIds);
           });
       }
   }
   ```

2. Add the route and a navigation entry. Run these in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=fields --format="fields/:str<field_id>/" \
     --controller=ItemFieldController --context=demoExampleFields --no-controller
   php cmd.php xf-make:admin-navigation Demo/Example:demoExampleFields \
     --title="Example fields" --parent=content \
     --link=demo-example/fields --permission=demoExample
   ```

3. [Add three admin templates](../templates/add-a-template.md). `demo_example_item_field_list`:

   ```html
   <xf:title>{{ phrase('admin_navigation.demoExampleFields') }}</xf:title>

   <xf:include template="base_custom_field_list" />
   ```

   `demo_example_item_field_delete`:

   ```html
   <xf:include template="base_custom_field_delete" />
   ```

   `demo_example_item_field_edit`:

   ```html
   <xf:include template="base_custom_field_edit">
       <xf:set var="$extraOptions">
           <xf:macro id="base_custom_field_macros::common_options" arg-field="{$field}" />
       </xf:set>
       <xf:set var="$displayOptions">
           <xf:selectrow name="category_ids[]" value="{$categoryIds}" multiple="multiple" size="7"
               label="{{ phrase('categories') }}">
               <xf:foreach loop="$categoryTree.getFlattened(0)" value="$treeEntry">
                   <xf:option value="{$treeEntry.record.category_id}">{{ repeat('--', $treeEntry.depth) }} {$treeEntry.record.title}</xf:option>
               </xf:foreach>
           </xf:selectrow>
       </xf:set>
   </xf:include>
   ```

### Ask for the answers and save them

1. In the public template for your form, add the inputs. `arg-type` is the part of the container key after `customFields.`:

   ```html
   <xf:macro id="custom_fields_macros::custom_fields_edit"
       arg-type="demoItems"
       arg-set="{$item.custom_fields}"
       arg-onlyInclude="{$category.field_cache}" />
   ```

   For a new item, `CreatorService` has the item before it's saved: create the service before the `isPost()` check, and pass `$creator->getItem()` to the template as `$item`. When you edit an item, `$category` is `$item->Category`.

2. Before your controller validates the item, set the answers. This accepts only the fields that the form showed:

   ```php
   $fieldSet = $item->custom_fields;
   $shownFields = $fieldSet->getDefinitionSet()
       ->filterEditable($fieldSet, 'user')
       ->filterOnly($item->Category->field_cache);
   $shownFieldIds = array_keys($shownFields->getFieldDefinitions());

   if ($shownFieldIds)
   {
       $fieldSet->bulkSet($this->filter('custom_fields', 'array'), $shownFieldIds);
   }
   ```

   If a required answer is missing or an answer isn't valid, the entity has an error and doesn't save.

### Show the answers

In the public template that shows an item, add this once for each group, in the place that the group's title describes. Fields without an answer are left out:

```html
<xf:macro id="custom_fields_macros::custom_fields_view"
    arg-type="demoItems"
    arg-group="below_info"
    arg-onlyInclude="{$item.Category.field_cache}"
    arg-set="{$item.custom_fields}" />
```

## Check that it worked

1. Go to **Content > Example fields** and select **Add field**. Give it an ID and a title, make it required, select a category and save.
2. As a member, start an item in that category. The field is on the form, and the item doesn't save until you fill it in.
3. View the item. The answer is shown in the place you chose, and there's a row for it in the `demo_item_field_value` table.

## Undo the change

Administrators, not your add-on, created the phrases that hold the titles, descriptions and choices, so XenForo doesn't remove them when your add-on is uninstalled. Delete them in an uninstall step of your Setup class, along with the tables:

```php
foreach (['demo_item_field_title.%', 'demo_item_field_desc.%', 'demo_item_field_choice.%'] AS $title)
{
    $phrases = \XF::finder('XF:Phrase')->where('title', 'LIKE', $title)->fetch();
    foreach ($phrases AS $phrase)
    {
        $phrase->delete();
    }
}
```

## Related

- [Add prefixes to your content](./add-prefixes.md): label titles, with prefixes that administrators define
- [Add a custom thread field](../../../manual/running/forums-and-content/threads/add-a-custom-thread-field.md): how administrators use pages like these
- [Entity behaviors](../../concepts/data/entity-behaviors.md): how `XF:CustomFieldsHolder` and other behaviors work
