---
title: Add per-content permissions
description: Let administrators set permissions per category or other container, as they can for nodes, with a permission handler.
type: how-to
covers:
  - extension-point:XF:content-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Per-content permissions let an administrator change a [permission](../../../manual/concepts/groups-and-permissions/permissions.md) for one container, such as a category, in the way that [node permissions](../../../manual/concepts/groups-and-permissions/node-permissions.md) do for a forum. As an add-on developer, add them when your content is organized in categories that shouldn't all have the same audience.

You need a permission handler, which works out the final permissions for each category, and pages where administrators can edit them.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Build a category tree](../content/build-a-category-tree.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Category` and its repository, with the [content type](../../concepts/data/content-types.md) `demo_category` and the primary key `category_id`.
- [Add the permissions](./add-a-permission.md) that can vary by category. The examples use the permission group `demoExample`, which contains the flag `view`.
- [Add an admin permission](./add-an-admin-permission.md), here `demoExample`, to protect the editing pages.

## Steps

### Create the permission handler

1. Create a class that extends `XF\Permission\TreeContentPermissions`:

   ```php
   <?php

   namespace Demo\Example\Permission;

   use Demo\Example\Repository\CategoryRepository;
   use XF\Entity\Permission;
   use XF\Mvc\Entity\Entity;
   use XF\Permission\TreeContentPermissions;

   class CategoryPermissions extends TreeContentPermissions
   {
       public function getContentType()
       {
           return 'demo_category';
       }

       public function getAnalysisTypeTitle()
       {
           return \XF::phrase('demo_example_category_permissions');
       }

       public function getContentTitle(Entity $entity)
       {
           return $entity->title;
       }

       public function isValidPermission(Permission $permission)
       {
           return $permission->permission_group_id == 'demoExample';
       }

       public function getContentTree()
       {
           $repo = $this->builder->em()->getRepository(CategoryRepository::class);
           return $repo->createCategoryTree($repo->findCategoryList()->fetch());
       }

       protected function getFinalPerms($contentId, array $calculated, array &$childPerms)
       {
           $final = $this->builder->finalizePermissionValues($calculated['demoExample'] ?? []);

           if (empty($final['view']))
           {
               $childPerms['demoExample']['view'] = 'deny';
           }

           return $final;
       }

       protected function getFinalAnalysisPerms($contentId, array $calculated, array &$childPerms)
       {
           $final = $this->builder->finalizePermissionValues($calculated);

           if (empty($final['demoExample']['view']))
           {
               $childPerms['demoExample']['view'] = 'deny';
           }

           return $final;
       }
   }
   ```

   `isValidPermission()` chooses the permissions that can be set per category. In the last two methods, changing `$childPerms` affects the categories below this one: here, someone who can't view a category can't view its children either.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_category_permissions`, such as "Example category permissions".

3. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     permission_handler_class 'Demo\Example\Permission\CategoryPermissions'
   ```

If your containers can't be nested, extend `XF\Permission\FlatContentPermissions` instead, and return a collection of entities from `getContentList()` rather than a tree from `getContentTree()`.

### Keep the stored permissions up to date

XenForo stores the calculated permissions for each category, so they must be rebuilt when categories change.

An entity that extends `XF\Entity\AbstractCategoryTree` does this for you, if you set `$structure->contentType` before you call `addCategoryTreeStructureElements()`. For any other entity, add a [behavior](../../concepts/data/entity-behaviors.md) to its structure:

```php
$structure->behaviors['XF:PermissionRebuildable'] = [
    'permissionContentType' => 'demo_category',
];
```

Categories that existed before you registered the handler need one rebuild. If your add-on already has users, queue it in the `postUpgrade()` method of your [Setup class](../add-ons/write-a-setup-class.md). An upgrade step is too early, because XenForo imports the handler after the steps have run.

```php
$this->app->jobManager()->enqueueUnique('permissionRebuild', \XF\Job\PermissionRebuild::class);
```

### Add the editing pages

XenForo has a controller plugin and [template](../../../manual/concepts/styles-and-languages/template-syntax.md) macros for these pages, so you mostly supply names.

1. Create the [controller plugin](../controllers-and-routes/use-a-controller-plugin.md):

   ```php
   <?php

   namespace Demo\Example\ControllerPlugin;

   use XF\ControllerPlugin\AbstractPermission;

   class CategoryPermissionPlugin extends AbstractPermission
   {
       protected $viewFormatter = 'Demo\Example:Permission\Category%s';
       protected $templateFormatter = 'demo_example_permission_category_%s';
       protected $routePrefix = 'permissions/demo-categories';
       protected $contentType = 'demo_category';
       protected $entityIdentifier = 'Demo\Example:Category';
       protected $primaryKey = 'category_id';
       protected $privatePermissionGroupId = 'demoExample';
       protected $privatePermissionId = 'view';
   }
   ```

   The last two properties name the permission that the **Private category** checkbox resets. The checkbox is at the top of each category's page, above the user groups.

2. Create the admin controller:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use Demo\Example\ControllerPlugin\CategoryPermissionPlugin;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Admin\Controller\AbstractController;
   use XF\Mvc\ParameterBag;

   class PermissionController extends AbstractController
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }

       public function actionCategory(ParameterBag $params)
       {
           if ($params->category_id)
           {
               return $this->plugin(CategoryPermissionPlugin::class)->actionList($params);
           }

           $repo = $this->repository(CategoryRepository::class);
           $viewParams = [
               'categoryTree' => $repo->createCategoryTree($repo->findCategoryList()->fetch()),
           ];
           return $this->view(
               'Demo\Example:Permission\CategoryOverview',
               'demo_example_permission_category_overview',
               $viewParams
           );
       }

       public function actionCategoryEdit(ParameterBag $params)
       {
           return $this->plugin(CategoryPermissionPlugin::class)->actionEdit($params);
       }

       public function actionCategorySave(ParameterBag $params)
       {
           return $this->plugin(CategoryPermissionPlugin::class)->actionSave($params);
       }
   }
   ```

3. Add the route and a navigation entry:

   ```bash
   php cmd.php xf-make:route Demo/Example:permissions --type=admin \
     --sub-name=demo-categories --format="demo-categories/:int<category_id,title>/" \
     --controller=PermissionController --action-prefix=category \
     --context=demoExampleCategoryPermissions --no-controller
   php cmd.php xf-make:admin-navigation Demo/Example:demoExampleCategoryPermissions \
     --title="Example category permissions" --parent=permissions \
     --link=permissions/demo-categories --permission=demoExample
   ```

4. [Add three admin templates](../templates/add-a-template.md). The first, `demo_example_permission_category_overview`, lists the categories:

   ```html
   <xf:title>{{ phrase('demo_example_category_permissions') }}</xf:title>

   <div class="block">
       <div class="block-container">
           <div class="block-body">
               <xf:datalist>
                   <xf:foreach loop="$categoryTree.getFlattened(0)" value="$treeEntry">
                       <xf:datarow
                           label="{$treeEntry.record.title}"
                           href="{{ link('permissions/demo-categories', $treeEntry.record) }}" />
                   </xf:foreach>
               </xf:datalist>
           </div>
       </div>
   </div>
   ```

   The second, `demo_example_permission_category_list`, lists the user groups and members for one category:

   ```html
   <xf:title>{$record.title}</xf:title>

   <xf:macro id="permission_category_macros::list"
       arg-category="{$record}"
       arg-isPrivate="{$isPrivate}"
       arg-userGroups="{$userGroups}"
       arg-users="{$users}"
       arg-entries="{$entries}"
       arg-routeBase="{$routePrefix}" />
   ```

   The third, `demo_example_permission_category_edit`, is the form for one user group or member:

   ```html
   <xf:title>{{ $userGroup ? $userGroup.title : $user.username }}</xf:title>
   <xf:breadcrumb href="{{ link($routePrefix, $record) }}">{$record.title}</xf:breadcrumb>

   <xf:macro id="permission_category_macros::edit"
       arg-category="{$record}"
       arg-permissionData="{$permissionData}"
       arg-typeEntries="{$typeEntries}"
       arg-routeBase="{$routePrefix}"
       arg-saveParams="{$saveParams}" />
   ```

### Check the permission in code

Wherever your code called `hasPermission()` for something in a category, call `hasContentPermission()` with the content type, the category's ID and the permission ID:

```php
public function canView(&$error = null)
{
    return \XF::visitor()->hasContentPermission('demo_category', $this->category_id, 'view');
}
```

If you followed [Build pages for your content](../controllers-and-routes/build-content-pages.md), an item's `canView()` calls the one of its category, so the items follow this change too. Make the same change to the other checks that should vary by category, such as `canAddItem()`.

Before you check many categories in a loop, load all their permissions with one query:

```php
\XF::visitor()->getPermissionSet()->cacheAllContentPerms('demo_category');
```

## Check that it worked

1. Go to **Groups & permissions > Permissions > Example category permissions** and select a category.
2. Select a user group, set the permission that controls viewing (`view` in the example) to **Never**, and select **Save**.
3. View the board as a member of that group. The category is no longer available, but the others are.
4. Go to **Groups & permissions > Permissions > Analyze permissions**. Your content type has its own tab, which shows how the result for a member and a category was reached.

## Undo the change

Change the checks in your code back to `hasPermission()` first. Then delete the `permission_handler_class` field at **Development > Execution manipulation > Content types**, the route, the navigation entry, the templates and the classes. The values that administrators set for each category stay in the database, but have no effect without the handler.

When your add-on is uninstalled, XenForo doesn't remove the stored results for your categories. Delete them in the uninstall step of your Setup class:

```php
$this->db()->delete('xf_permission_cache_content', "content_type = 'demo_category'");
```

## Related

- [Permissions from code](../../concepts/systems/permissions.md): how the values from user groups, members and content are combined
- [Set node permissions](../../../manual/running/members/groups-and-permissions/set-node-permissions.md): how administrators use pages like these
- [Add a content moderator handler](../moderation/add-a-moderator-handler.md): let administrators appoint moderators for one category
