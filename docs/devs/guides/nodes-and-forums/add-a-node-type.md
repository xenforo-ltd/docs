---
title: Add a node type
description: Add a new kind of node to the node tree with a node type handler, entity and controllers.
type: how-to
covers:
  - extension-point:XF:node-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A node type is a kind of item in the forum list, such as a category, a page or a link forum. As an add-on developer, add one when your add-on needs its own page in the forum list, with a parent, a position and permissions like any other [node](../../concepts/systems/nodes-and-types.md). The example adds a "Library" node with an introduction text. To change how a forum works, [add a forum type](./add-a-forum-type.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- Know how to add [a public page](../controllers-and-routes/add-a-public-page.md) and [a control panel page](../controllers-and-routes/add-a-control-panel-page.md). A node type needs both.

## Steps

XenForo keeps the parts that every node has, such as the title, description and position, in `xf_node`. Your table and [entity](../../concepts/data/entities-finders-repositories.md) hold only the rest, with the same `node_id`.

### Create the entity

Create `src/addons/Demo/Example/Entity/Library.php`:

```php
<?php

namespace Demo\Example\Entity;

use XF\Entity\AbstractNode;
use XF\Mvc\Entity\Structure;

class Library extends AbstractNode
{
    public function getNodeTemplateRenderer($depth)
    {
        return [
            'template' => 'demo_example_node_list_library',
            'macro' => $depth <= 2 ? 'depth' . $depth : 'depthN',
        ];
    }

    public static function getStructure(Structure $structure)
    {
        $structure->table = 'demo_library';
        $structure->shortName = 'Demo\Example:Library';
        $structure->primaryKey = 'node_id';
        $structure->columns = [
            'node_id' => ['type' => self::UINT, 'required' => true],
            'intro' => ['type' => self::STR, 'default' => ''],
        ];

        static::addDefaultNodeElements($structure);

        return $structure;
    }
}
```

`getNodeTemplateRenderer()` names the template macro that draws the node in the forum list. The depth is 1 at the top of the list.

### Create the handler

The node type handler saves your own fields when a node is added or edited through the REST API. Create `src/addons/Demo/Example/NodeType/LibraryHandler.php`:

```php
<?php

namespace Demo\Example\NodeType;

use XF\Entity\AbstractNode;
use XF\Entity\Node;
use XF\InputFiltererArray;
use XF\Mvc\FormAction;
use XF\NodeType\AbstractHandler;
use XF\Util\Arr;

class LibraryHandler extends AbstractHandler
{
    public function setupApiTypeDataEdit(
        Node $node,
        AbstractNode $data,
        InputFiltererArray $inputFilterer,
        FormAction $form
    )
    {
        $input = $inputFilterer->filter(['intro' => '?str']);
        $data->bulkSet(Arr::filterNull($input));
    }
}
```

### Create the table and register the type

Add an install step to your Setup class:

```php
public function installStep1()
{
    $this->createTable('demo_library', function (\XF\Db\Schema\Create $table)
    {
        $table->addColumn('node_id', 'int')->primaryKey();
        $table->addColumn('intro', 'mediumtext');
    });

    $this->db()->insert('xf_node_type', [
        'node_type_id' => 'DemoLibrary',
        'entity_identifier' => 'Demo\Example:Library',
        'permission_group_id' => 'demoLibrary',
        'admin_route' => 'demo-libraries',
        'public_route' => 'demo-libraries',
        'handler_class' => \Demo\Example\NodeType\LibraryHandler::class,
    ]);

    \XF::repository(\XF\Repository\NodeTypeRepository::class)->rebuildNodeTypeCache();
}
```

The node type ID can have up to 25 letters and numbers. Always set a permission group, even if you define no permissions in it, because nobody can see a node whose type has none. XenForo applies its own "View node" permission for you.

Then run the step on your development board, in its root directory, where `cmd.php` is:

```bash
php cmd.php xf-addon:install-step Demo/Example 1
```

[Add the phrase](../templates/add-a-phrase.md) `node_type.DemoLibrary` with the text "Library". It's the name administrators see.

### Add the admin pages

1. Create `src/addons/Demo/Example/Admin/Controller/LibraryController.php`. The parent class already checks the admin permission, and adds, edits and deletes nodes:

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use XF\Admin\Controller\AbstractNode;
   use XF\Entity\Node;
   use XF\Mvc\FormAction;

   class LibraryController extends AbstractNode
   {
       protected function getNodeTypeId()
       {
           return 'DemoLibrary';
       }

       protected function getDataParamName()
       {
           return 'library';
       }

       protected function getTemplatePrefix()
       {
           return 'demo_example_library';
       }

       protected function getViewClassPrefix()
       {
           return 'Demo\Example:Library';
       }

       protected function saveTypeData(FormAction $form, Node $node, \XF\Entity\AbstractNode $data)
       {
           $data->intro = $this->filter('intro', 'str');
       }
   }
   ```

2. Add the admin route. Run this command, and the one for the public route below, in the board's root directory:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-libraries --type=admin --format=':int<node_id,title>/' --context=nodes --controller=LibraryController --no-controller
   ```

3. [Add the admin template](../templates/add-a-template.md) `demo_example_library_edit`. The macros draw the fields that all nodes have:

   ```html
   <xf:title>{{ $node.isInsert() ? phrase('demo_example_add_library') : $node.title }}</xf:title>

   <xf:pageaction if="$node.isUpdate()">
       <xf:button href="{{ link('demo-libraries/delete', $node) }}" icon="delete" overlay="true" />
   </xf:pageaction>

   <xf:form action="{{ link('demo-libraries/save', $node) }}" ajax="true" class="block">
       <div class="block-container">
           <div class="block-body">
               <xf:macro id="node_edit_macros::title" arg-node="{$node}" />
               <xf:macro id="node_edit_macros::description" arg-node="{$node}" />

               <xf:textarearow name="intro" value="{$library.intro}" autosize="true"
                   label="{{ phrase('demo_example_introduction') }}" />

               <xf:macro id="node_edit_macros::position" arg-node="{$node}" arg-nodeTree="{$nodeTree}" />
               <xf:macro id="node_edit_macros::style" arg-node="{$node}" arg-styleTree="{$styleTree}" />
               <xf:macro id="node_edit_macros::navigation" arg-node="{$node}" arg-navChoices="{$navChoices}" />
           </div>
           <xf:submitrow sticky="true" icon="save" />
       </div>
   </xf:form>
   ```

4. Add the admin template `demo_example_library_delete`. Copy XenForo's `link_forum_delete`, and replace `link-forums` with `demo-libraries`.

5. Add the phrases `demo_example_add_library` and `demo_example_introduction`.

### Add the public page

1. Create `src/addons/Demo/Example/Pub/Controller/LibraryController.php`:

   ```php
   <?php

   namespace Demo\Example\Pub\Controller;

   use Demo\Example\Entity\Library;
   use XF\ControllerPlugin\NodePlugin;
   use XF\Mvc\ParameterBag;
   use XF\Pub\Controller\AbstractController;

   class LibraryController extends AbstractController
   {
       public function actionIndex(ParameterBag $params)
       {
           $visitor = \XF::visitor();

           $library = $this->assertRecordExists(Library::class, $params->node_id, [
               'Node.Permissions|' . $visitor->permission_combination_id,
           ]);
           if (!$library->canView($error))
           {
               return $this->noPermission($error);
           }

           $this->assertCanonicalUrl($this->buildLink('demo-libraries', $library));
           $this->plugin(NodePlugin::class)->applyNodeContext($library->Node);

           return $this->view('Demo\Example:Library\View', 'demo_example_library_view', [
               'library' => $library,
           ]);
       }
   }
   ```

   `applyNodeContext()` uses the style and navigation tab that the administrator chose for the node.

2. Add the public route:

   ```bash
   php cmd.php xf-make:route Demo/Example:demo-libraries --type=public --format=':int<node_id,title>/' --context=forums --controller=LibraryController --no-controller
   ```

3. Add the public template `demo_example_library_view`:

   ```html
   <xf:title>{$library.title}</xf:title>
   <xf:breadcrumb source="$library.getBreadcrumbs(false)" />

   <div class="block">
       <div class="block-container">
           <div class="block-body block-row">{{ structured_text($library.intro) }}</div>
       </div>
   </div>
   ```

4. Add the public template `demo_example_node_list_library`, which draws the node in the forum list. Copy XenForo's `node_list_link_forum`, then replace `link-forums` with `demo-libraries` and `fa-link` with your own [icon](../templates/use-icons.md).

### Clean up on uninstall

XenForo doesn't link a node type to your add-on, so your Setup class has to remove it. Otherwise the forum list fails to load if it has any of your nodes. Delete the nodes first, while your entity class is still there, and start with the deepest ones, so that nodes inside them move up correctly.

```php
public function uninstallStep1()
{
    $nodes = \XF::finder(\XF\Finder\NodeFinder::class)
        ->where('node_type_id', 'DemoLibrary')
        ->order('lft', 'DESC')
        ->fetch();
    foreach ($nodes as $node)
    {
        $node->delete();
    }

    $this->db()->delete('xf_node_type', 'node_type_id = ?', 'DemoLibrary');
    \XF::repository(\XF\Repository\NodeTypeRepository::class)->rebuildNodeTypeCache();

    $this->dropTable('demo_library');
}
```

Nodes inside a deleted node move up to its parent.

## Check that it worked

1. Go to **Forums > Nodes**, select **Add node**, choose **Library** and select **Proceed...**.
2. Enter a title and an introduction, and save.
3. Open the forum list. The library is there, and its page shows the introduction.
4. Set **View node** to **Never** for a group in the [node's permissions](../../../manual/concepts/groups-and-permissions/node-permissions.md). Members of that group no longer see the library.

## Related

- [Nodes, forum types and thread types](../../concepts/systems/nodes-and-types.md)
- [Add content permissions](../options-and-permissions/add-content-permissions.md)
- [Create database tables](../add-ons/create-database-tables.md)
- [Create a forum](../../../manual/running/forums-and-content/nodes/create-a-forum.md): how administrators add nodes
