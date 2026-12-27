---
title: Save a form from a controller
description: Check the input from an add-on's form, save it to an entity, and show errors or redirect the visitor, with a form action.
type: how-to
covers:
  - extension-point:XF:save-a-form
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

When someone submits a form in your add-on, a [controller](../../concepts/architecture/controller-replies.md) reads the input, checks it, saves it and either shows errors or sends them to another page. XenForo's form action object, `XF\Mvc\FormAction`, runs those steps in order for an [entity](../../concepts/data/entities-finders-repositories.md). This guide is for add-on developers. It covers a form in the admin control panel, then one that members use, which usually saves through a [service](../data/create-a-service.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- For the admin form, [add a control panel page](./add-a-control-panel-page.md). The example continues from that guide, which lists `Demo\Example:Category` entities at the admin route `demo-categories`. Give the entity's `title` column `'maxLength' => 100` and `'required' => 'please_enter_valid_title'`, so that there's something to check.
- For the public form, [add a public page](./add-a-public-page.md) for a category, and [create a service](../data/create-a-service.md). The example uses `CreatorService` from that guide. Also [add two permissions](../options-and-permissions/add-a-permission.md) of the type **Flag** in the permission group `demoExample`: `view`, for seeing categories and items, and `addItem`, for posting items. Set both to **Yes** for a user group that you test with.

## Steps

### Save an entity from an admin form

1. Add these methods to the admin controller, with `use XF\Mvc\FormAction;` at the top of the file:

   ```php
   public function actionAdd()
   {
       $category = $this->em()->create(Category::class);
       return $this->categoryAddEdit($category);
   }

   public function actionEdit(ParameterBag $params)
   {
       $category = $this->assertRecordExists(Category::class, $params->category_id);
       return $this->categoryAddEdit($category);
   }

   protected function categoryAddEdit(Category $category)
   {
       $viewParams = ['category' => $category];
       return $this->view('Demo\Example:Category\Edit', 'demo_example_category_edit', $viewParams);
   }

   public function actionSave(ParameterBag $params)
   {
       $this->assertPostOnly();

       if ($params->category_id)
       {
           $category = $this->assertRecordExists(Category::class, $params->category_id);
       }
       else
       {
           $category = $this->em()->create(Category::class);
       }

       $this->categorySaveProcess($category)->run();

       return $this->redirect($this->buildLink('demo-categories'));
   }

   protected function categorySaveProcess(Category $category): FormAction
   {
       $input = $this->filter([
           'title' => 'str',
       ]);

       $form = $this->formAction();
       $form->basicEntitySave($category, $input);

       return $form;
   }
   ```

   - `filter()` [reads each field as the type you give](../../concepts/architecture/input-filtering.md). Every key must be a column of the entity, or saving throws an exception.
   - `basicEntitySave()` sets the values, checks them against the entity's rules and saves the entity. Nothing happens until `run()`.
   - If a value isn't valid, `run()` throws an `XF\PrintableException` with every error, and nothing is saved. XenForo catches it and shows the messages, so `redirect()` is reached only after a save.

2. [Add a template](../templates/add-a-template.md) of the type `admin`, named `demo_example_category_edit`:

   ```html
   <xf:if is="$category.isInsert()">
       <xf:title>{{ phrase('add_category') }}</xf:title>
   <xf:else />
       <xf:title>{{ phrase('edit_category') }}</xf:title>
   </xf:if>

   <xf:form action="{{ link('demo-categories/save', $category) }}" ajax="true" class="block">
       <div class="block-container">
           <div class="block-body">
               <xf:textboxrow name="title" value="{$category}" label="{{ phrase('title') }}" />
           </div>
           <xf:submitrow icon="save" sticky="true" />
       </div>
   </xf:form>
   ```

   - `<xf:form>` submits with `POST` and adds the [CSRF token](../../concepts/architecture/security.md#csrf-tokens), which XenForo checks before your action runs.
   - `ajax="true"` shows errors over the form, so nothing the person typed is lost.
   - Passing the entity as `value` fills in the column with the same name as the field, and its `maxLength`.

3. In the `demo_example_category_list` template, link to the forms:

   ```html
   <xf:pageaction>
       <xf:button href="{{ link('demo-categories/add') }}" icon="add">{{ phrase('add_category') }}</xf:button>
   </xf:pageaction>
   ```

   In the list, give each row a link: `<xf:datarow label="{$category.title}" href="{{ link('demo-categories/edit', $category) }}" />`.

### Add your own steps to the save

A form action has four stages. `run()` goes through them in this order, whatever order you add them in. Pass each method a function:

| Method | Use it to |
| --- | --- |
| `setup()` | Set values on the entity |
| `validate()` | Check values, and report problems with `logError()` |
| `apply()` | Save. These steps share one database transaction, so if one fails, none of them are saved. |
| `complete()` | Do something once everything is saved, such as rebuilding a cache |

If any `validate()` step logs an error, the last two stages don't run. For example, this refuses to save unless a checkbox named `confirm` is ticked. Add it before `return $form;`:

```php
$confirmed = $this->filter('confirm', 'bool');

$form->validate(function (FormAction $form) use ($confirmed)
{
    if (!$confirmed)
    {
        $form->logError(\XF::phrase('demo_example_please_confirm'), 'confirm');
    }
});
```

To try it, add a checkbox with that name to the form, and [add the phrase](../templates/add-a-phrase.md). Keeping the save in its own method, such as `categorySaveProcess()`, lets another add-on [extend it](../extending/extend-a-class.md) to add fields and steps.

### Save a form that members use

Saving content that members post often takes more than one entity, so XenForo's own code does it in a service.

1. Add two methods to the `Demo\Example:Category` entity, which check the permissions:

   ```php
   public function canView(&$error = null)
   {
       return \XF::visitor()->hasPermission('demoExample', 'view');
   }

   public function canAddItem(&$error = null)
   {
       $visitor = \XF::visitor();

       return $visitor->user_id && $visitor->hasPermission('demoExample', 'addItem');
   }
   ```

2. In the public `CategoryController`, add one action that both shows the form and saves it:

   ```php
   use Demo\Example\Service\Item\CreatorService;
   use XF\ControllerPlugin\EditorPlugin;

   public function actionAddItem(ParameterBag $params)
   {
       $category = $this->assertViewableRecord(Category::class, $params->category_id);
       if (!$category->canAddItem($error))
       {
           return $this->noPermission($error);
       }

       if ($this->isPost())
       {
           $creator = $this->service(CreatorService::class, $category);
           $creator->setTitle($this->filter('title', 'str'));
           $creator->setMessage($this->plugin(EditorPlugin::class)->fromInput('message'));

           if (!$creator->validate($errors))
           {
               return $this->error($errors);
           }

           $this->assertNotFlooding('post');
           $creator->save();

           return $this->redirect($this->buildLink('demo-categories', $category));
       }

       $viewParams = ['category' => $category];
       return $this->view('Demo\Example:Item\Add', 'demo_example_item_add', $viewParams);
   }
   ```

   - The `use` lines go at the top of the file.
   - `assertViewableRecord()` loads the category and calls its `canView()`. In `actionView()`, use it in place of `assertRecordExists()`, so that the permission covers the category's page too.
   - The permission check comes before `isPost()`, so it covers both the form and the save.
   - `assertNotFlooding()` stops members from posting again too quickly.

3. [Add a template](../templates/add-a-template.md) of the type `public`, named `demo_example_item_add`, and the phrase `demo_example_add_item`:

   ```html
   <xf:title>{{ phrase('demo_example_add_item') }}</xf:title>
   <xf:breadcrumb href="{{ link('demo-categories', $category) }}">{$category.title}</xf:breadcrumb>

   <xf:form action="{{ link('demo-categories/add-item', $category) }}" ajax="true" class="block">
       <div class="block-container">
           <div class="block-body">
               <xf:textboxrow name="title" maxlength="100" label="{{ phrase('title') }}" />
               <xf:editorrow name="message" label="{{ phrase('message') }}" />
           </div>
           <xf:submitrow icon="save" sticky="true" />
       </div>
   </xf:form>
   ```

   `<xf:editorrow>` shows the message editor. `EditorPlugin` reads what it sends, and turns it into BB code.

A member's own settings, or another form that changes one entity, can use `basicEntitySave()` on the public site too.

## Check that it worked

1. In the admin control panel, open your list at `admin.php?demo-categories/` and select **Add category**.
2. Save with the title empty. "Please enter a valid title." appears, and the form stays open.
3. Enter a title and save. The list opens with your category in it.
4. As a member, open `index.php?demo-categories/<category-id>/add-item` and submit the form. XenForo sends you to the category's page. As a member without the permission, the same address shows an error.

## Related

- [Build pages for your content](./build-content-pages.md): the page for an item, a list with page numbers, and a form to edit it
- [Security in add-ons](../../concepts/architecture/security.md): permissions, and when an action needs `POST`
- [Entity structure settings](../../reference/entity-structure-settings.md): the rules each column can have
- [Create or use a controller plugin](./use-a-controller-plugin.md): add a delete action, or read a message from the editor
- [Check your content for spam](../payments-captcha-and-spam/check-content-for-spam.md)
- [Save drafts of your content](../content/save-drafts.md)
