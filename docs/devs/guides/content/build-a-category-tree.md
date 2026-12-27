---
title: Build a category tree for your content
description: Organize an add-on's content in nested categories using the abstract category tree classes and the `TreeStructured` behavior.
type: how-to
covers:
  - extension-point:XF:category-tree
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

A category tree lets administrators organize your content in categories that can contain other categories. As an add-on developer, you extend a few abstract classes, and XenForo keeps the nesting, the order and the breadcrumbs correct whenever a category is added, moved or deleted.

Several other guides in this section, such as [prefixes](./add-prefixes.md) and [custom fields](./add-custom-fields.md), use the category created here.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Add an admin permission](../options-and-permissions/add-an-admin-permission.md), here `demoExample`, to protect the category pages in the admin control panel.
- Know how [entities and repositories](../../concepts/data/entities-finders-repositories.md) work. The content in the categories is the entity `Demo\Example:Item`, which has a `category_id` column.

## Steps

### Create the table

[Create the table](../add-ons/create-database-tables.md) in an install step of your [Setup class](../add-ons/write-a-setup-class.md). If you already have the smaller `demo_category` table from [Create an entity](../data/create-an-entity.md), change its install step to match, and [add the new columns and indexes](../add-ons/create-database-tables.md#change-a-table-in-a-later-version) to the table on your board with `alterTable()`. Then [build the tree for the categories you have](#build-the-tree-for-existing-categories).

```php
$this->schemaManager()->createTable('demo_category', function (\XF\Db\Schema\Create $table)
{
    $table->addColumn('category_id', 'int')->autoIncrement();
    $table->addColumn('title', 'varchar', 100);
    $table->addColumn('description', 'text');
    $table->addColumn('item_count', 'int')->setDefault(0);
    $table->addColumn('parent_category_id', 'int')->setDefault(0);
    $table->addColumn('display_order', 'int')->setDefault(1);
    $table->addColumn('lft', 'int')->setDefault(0);
    $table->addColumn('rgt', 'int')->setDefault(0);
    $table->addColumn('depth', 'smallint')->setDefault(0);
    $table->addColumn('breadcrumb_data', 'blob');
    $table->addKey(['parent_category_id', 'lft']);
    $table->addKey(['lft', 'rgt']);
});
```

XenForo fills in the last four columns. `lft` and `rgt` are a nested set: a category's descendants are the rows whose `lft` and `rgt` are between its own, so one query finds a whole branch.

### Create the entity

1. [Create the entity](../data/create-an-entity.md) in `Entity/Category.php`, extending `XF\Entity\AbstractCategoryTree`. If you already have the class, keep its other methods, such as `canAddItem()`:

   ```php
   <?php

   namespace Demo\Example\Entity;

   use XF\Entity\AbstractCategoryTree;
   use XF\Mvc\Entity\Structure;

   class Category extends AbstractCategoryTree
   {
       public function canView(&$error = null)
       {
           return \XF::visitor()->hasPermission('demoExample', 'view');
       }

       public function getCategoryListExtras()
       {
           return ['item_count' => $this->item_count];
       }

       public function getBreadcrumbs($includeSelf = true, $linkType = 'public')
       {
           $link = $linkType == 'public' ? 'demo-categories' : 'demo-example/categories';

           return $this->_getBreadcrumbs($includeSelf, $linkType, $link);
       }

       public static function getStructure(Structure $structure)
       {
           $structure->table = 'demo_category';
           $structure->shortName = 'Demo\Example:Category';
           $structure->primaryKey = 'category_id';
           $structure->contentType = 'demo_category';
           $structure->columns = [
               'category_id' => ['type' => self::UINT, 'autoIncrement' => true, 'nullable' => true],
               'title' => ['type' => self::STR, 'maxLength' => 100, 'required' => 'please_enter_valid_title'],
               'description' => ['type' => self::STR, 'default' => ''],
               'item_count' => ['type' => self::UINT, 'default' => 0, 'forced' => true],
           ];

           static::addCategoryTreeStructureElements($structure, ['breadcrumb_json' => true]);

           return $structure;
       }
   }
   ```

   `addCategoryTreeStructureElements()` adds the parent, order and nested set columns, and the `XF:TreeStructured` [behavior](../../concepts/data/entity-behaviors.md) that maintains them. Set `contentType` before you call it, because it also sets up the relation used for [per-content permissions](../options-and-permissions/add-content-permissions.md).

   `canView()` checks [a permission](../options-and-permissions/add-a-permission.md) named `view` in the group `demoExample`. `getBreadcrumbs()` links to the route `demo-categories` on the public site, and to the pages you add below in the admin control panel.

2. [Register the content type](./register-a-content-type.md) `demo_category`. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     entity 'Demo\Example:Category'
   ```

### Create the repository

[Create the repository](../data/create-a-repository.md) in `Repository/CategoryRepository.php`:

```php
<?php

namespace Demo\Example\Repository;

use XF\Repository\AbstractCategoryTree;

class CategoryRepository extends AbstractCategoryTree
{
    protected function getClassName()
    {
        return 'Demo\Example:Category';
    }

    public function mergeCategoryListExtras(array $extras, array $childExtras)
    {
        $output = array_merge(['item_count' => 0, 'childCount' => 0], $extras);

        foreach ($childExtras AS $child)
        {
            $output['item_count'] += $child['item_count'] ?? 0;
            $output['childCount'] += 1 + ($child['childCount'] ?? 0);
        }

        return $output;
    }
}
```

`mergeCategoryListExtras()` adds the totals of the child categories to those of their parent, so that a category list can show a count for the whole branch.

### Add the admin control panel pages

These pages replace the simpler ones from [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md), if you have them.

1. Create the [controller plugin](../controllers-and-routes/use-a-controller-plugin.md) that lists, sorts and deletes categories, in `ControllerPlugin/CategoryTreePlugin.php`:

   ```php
   <?php

   namespace Demo\Example\ControllerPlugin;

   use XF\ControllerPlugin\AbstractCategoryTree;

   class CategoryTreePlugin extends AbstractCategoryTree
   {
       protected $viewFormatter = 'Demo\Example:Category\%s';
       protected $templateFormatter = 'demo_example_category_%s';
       protected $routePrefix = 'demo-example/categories';
       protected $entityIdentifier = 'Demo\Example:Category';
       protected $primaryKey = 'category_id';
   }
   ```

2. Create the [admin controller](../controllers-and-routes/add-a-control-panel-page.md) in `Admin/Controller/CategoryController.php`:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use Demo\Example\ControllerPlugin\CategoryTreePlugin;
   use Demo\Example\Entity\Category;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Admin\Controller\AbstractController;
   use XF\Mvc\ParameterBag;

   class CategoryController extends AbstractController
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }

       public function actionIndex()
       {
           return $this->plugin(CategoryTreePlugin::class)->actionList();
       }

       public function actionSort()
       {
           return $this->plugin(CategoryTreePlugin::class)->actionSort();
       }

       public function actionDelete(ParameterBag $params)
       {
           return $this->plugin(CategoryTreePlugin::class)->actionDelete($params);
       }

       public function actionAdd()
       {
           $category = $this->em()->create(Category::class);
           $category->parent_category_id = $this->filter('parent_category_id', 'uint');

           return $this->categoryAddEdit($category);
       }

       public function actionEdit(ParameterBag $params)
       {
           return $this->categoryAddEdit(
               $this->assertRecordExists(Category::class, $params->category_id)
           );
       }

       protected function categoryAddEdit(Category $category)
       {
           $viewParams = [
               'category' => $category,
               'categoryTree' => $this->repository(CategoryRepository::class)->createCategoryTree(),
           ];
           return $this->view('Demo\Example:Category\Edit', 'demo_example_category_edit', $viewParams);
       }

       public function actionSave(ParameterBag $params)
       {
           $this->assertPostOnly();

           $category = $params->category_id
               ? $this->assertRecordExists(Category::class, $params->category_id)
               : $this->em()->create(Category::class);

           $input = $this->filter([
               'title' => 'str',
               'description' => 'str',
               'parent_category_id' => 'uint',
               'display_order' => 'uint',
           ]);
           $this->formAction()->basicEntitySave($category, $input)->run();

           return $this->redirect(
               $this->buildLink('demo-example/categories') . $this->buildLinkHash($category->category_id)
           );
       }
   }
   ```

3. Add the route and a navigation entry. Run these in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-example --type=admin \
     --sub-name=categories --format="categories/:int<category_id,title>/" \
     --controller=CategoryController --context=demoExampleCategories --no-controller
   php cmd.php xf-make:admin-navigation Demo/Example:demoExampleCategories \
     --title="Example categories" --parent=content \
     --link=demo-example/categories --permission=demoExample
   ```

4. [Add four admin templates](../templates/add-a-template.md). XenForo's `category_tree_macros` do most of the work. First, `demo_example_category_list`:

   ```html
   <xf:title>{{ phrase('categories') }}</xf:title>

   <xf:macro id="category_tree_macros::page_action"
       arg-linkPrefix="demo-example/categories" />

   <xf:macro id="category_tree_macros::category_list"
       arg-categoryTree="{$categoryTree}"
       arg-filterKey="demo-example-categories"
       arg-linkPrefix="demo-example/categories" />
   ```

   `demo_example_category_edit`:

   ```html
   <xf:if is="$category.isInsert()">
       <xf:title>{{ phrase('add_category') }}</xf:title>
   <xf:else />
       <xf:title>{{ phrase('edit_category:') }} {$category.title}</xf:title>
   </xf:if>

   <xf:form action="{{ link('demo-example/categories/save', $category) }}" ajax="true" class="block">
       <div class="block-container">
           <div class="block-body">
               <xf:textboxrow name="title" value="{$category.title}" label="{{ phrase('title') }}" />
               <xf:textarearow name="description" value="{$category.description}" autosize="true"
                   label="{{ phrase('description') }}" />

               <xf:macro id="category_tree_macros::parent_category_select_row"
                   arg-category="{$category}"
                   arg-categoryTree="{$categoryTree}" />
               <xf:macro id="display_order_macros::row" arg-value="{$category.display_order}" />
           </div>
           <xf:submitrow icon="save" sticky="true" />
       </div>
   </xf:form>
   ```

   `demo_example_category_sort`:

   ```html
   <xf:title>{{ phrase('sort_categories') }}</xf:title>

   <xf:macro id="category_tree_macros::sortable_form"
       arg-categoryTree="{$categoryTree}"
       arg-linkPrefix="demo-example/categories" />
   ```

   `demo_example_category_delete`:

   ```html
   <xf:title>{{ phrase('confirm_action') }}</xf:title>

   <xf:macro id="category_tree_macros::category_delete_form"
       arg-linkPrefix="demo-example/categories"
       arg-category="{$category}" />
   ```

### Decide what happens to the content of a deleted category

When a category is deleted, the administrator chooses whether its child categories are deleted too or move up to its parent. Nothing happens to your items, so add a `_postDelete()` method to the entity that deletes them or moves them. A category can hold a lot of content, so [use a job](../jobs-and-commands/create-a-job.md), here one called `CategoryDelete`:

```php
protected function _postDelete()
{
    $this->app()->jobManager()->enqueueUnique(
        'demoCategoryDelete' . $this->category_id,
        'Demo\Example:CategoryDelete',
        ['category_id' => $this->category_id]
    );
}
```

### Show the categories to visitors

In a [public controller](../controllers-and-routes/add-a-public-page.md), load the categories that the visitor can view, and turn them into a tree:

```php
$repo = $this->repository(CategoryRepository::class);
$categoryTree = $repo->createCategoryTree($repo->getViewableCategories());

$viewParams = [
    'categoryTree' => $categoryTree,
    'categoryExtras' => $repo->getCategoryListExtras($categoryTree),
];
```

`getFlattened(0)` lists the tree in display order. Each entry has a `record` (the category) and a `depth`:

```html
<xf:foreach loop="$categoryTree.getFlattened(0)" value="$treeEntry">
    <xf:set var="$category" value="{$treeEntry.record}" />
    <div class="u-depth{$treeEntry.depth}">
        <a href="{{ link('demo-categories', $category) }}">{$category.title}</a>
        ({$categoryExtras.{$category.category_id}.item_count|number})
    </div>
</xf:foreach>
```

On a category's own page, this adds its breadcrumbs. They link to the public route `demo-categories`, from [Add a public page](../controllers-and-routes/add-a-public-page.md):

```html
<xf:breadcrumb source="$category.getBreadcrumbs(false)" />
```

### Build the tree for existing categories

If you add these columns to a table that already has categories, `lft` and `rgt` are `0` in every row until the tree is rebuilt. After you add the columns, do that in an upgrade step:

```php
$this->app->service(\XF\Service\RebuildNestedSetService::class, 'Demo\Example:Category', [
    'parentField' => 'parent_category_id',
])->rebuildNestedSetInfo();
```

### Use the behavior without the abstract classes

For an entity that isn't a category, such as an entry in a nested menu, skip the abstract classes and add the behavior yourself. The entity needs a parent, `display_order`, `lft`, `rgt`, `depth` and `breadcrumb_data` column, and a `title`:

```php
$structure->behaviors['XF:TreeStructured'] = [
    'parentField' => 'parent_menu_id',
];
```

`parentField` defaults to `parent_id`. The `orderField`, `titleField` and `breadcrumbField` settings do the same for the other names.

## Check that it worked

1. Go to **Content > Example categories** and add two categories, then a third with one of them as its parent. The third is indented under its parent in the list.
2. Select **Sort**, drag a category to a different place and save. The list shows the new order.
3. Edit the parent category, and select its own child as the parent. The save fails with an error, because a category can't be inside itself.
4. Delete the parent. You're asked what to do with its child.

## Related

- [Add per-content permissions](../options-and-permissions/add-content-permissions.md): let administrators choose who can view each category
- [Add prefixes to your content](./add-prefixes.md): choose the prefixes that each category offers
- [Add custom fields to your content](./add-custom-fields.md): choose the fields that each category uses
- [Entity behaviors](../../concepts/data/entity-behaviors.md): how behaviors work, and which ones XenForo includes
