---
title: Add a tag handler
description: Let members tag your add-on's content, and list it on tag pages beside threads with the same tag.
type: how-to
covers:
  - extension-point:XF:tag-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [tag](../../../manual/using/posting/tag-a-thread.md) is a keyword that groups content on the same subject, whatever its type. As an add-on developer, add a tag handler so that members can tag your content and find it on the same [tag pages](../../../manual/using/finding-content/browse-tags.md) as threads. XenForo stores the tags and supplies the form. The handler decides who can change them, and how your content looks on a tag page.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Turn on tagging](../../../manual/running/forums-and-content/threads/turn-on-tagging.md) on your test board. It's off by default.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, a state in `item_state`, the date in `item_date` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The [entity](../../concepts/data/entities-finders-repositories.md) has `canView()` and `canEdit()` methods and a `User` relation to the author.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows an item.
- [Add a permission](../options-and-permissions/add-a-permission.md) for changing other members' items, or reuse one. The examples use `editAny` in the permission group `demoExample`.

## Steps

### Prepare the entity

1. Add a column that keeps a copy of the item's tags, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('tags', 'mediumblob');
   });
   ```

2. In `getStructure()`, after `$structure->contentType` and the list of columns, add the column and the [behavior](../../concepts/data/entity-behaviors.md):

   ```php
   $structure->columns['tags'] = ['type' => self::JSON_ARRAY, 'default' => []];
   $structure->behaviors['XF:Taggable'] = ['stateField' => 'item_state'];
   ```

   The behavior hides an item from tag pages when it isn't visible, and removes its tags when it's deleted. If your content has no state column, set `stateField` to an empty string.

3. Add a method that says who can change the tags. It must check the board's tagging option itself:

   ```php
   public function canEditTags(&$error = null)
   {
       return $this->app()->options()->enableTagging && $this->canEdit($error);
   }
   ```

### Create the handler

1. Create a class that extends `XF\Tag\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Tag;

   use XF\Mvc\Entity\Entity;
   use XF\Tag\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getPermissionsFromContext(Entity $entity)
       {
           return [
               'edit' => $entity->canEditTags(),
               'removeOthers' => \XF::visitor()->hasPermission('demoExample', 'editAny'),
               'minTotal' => 0,
           ];
       }

       public function getContentVisibility(Entity $entity)
       {
           return $entity->item_state == 'visible';
       }

       public function getContentDate(Entity $entity)
       {
           return $entity->item_date;
       }

       public function getTemplateData(Entity $entity, array $options = [])
       {
           return [
               'item' => $entity,
               'options' => $options,
           ];
       }

       public function getEntityWith($forView = false)
       {
           return $forView ? ['Category', 'User'] : [];
       }
   }
   ```

   `removeOthers` allows removing tags that someone else added, and `minTotal` is the fewest tags an item can have. XenForo adds the board's own limits, and its **Create new content tag** permission.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     tag_handler_class 'Demo\Example\Tag\ItemHandler'
   ```

### Let members edit the tags

1. Add an action to the public controller. XenForo's tag [service](../data/create-a-service.md) checks the tags and saves them:

   ```php
   public function actionTags(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       if (!$item->canEditTags($error))
       {
           return $this->noPermission($error);
       }

       $tagger = $this->service(\XF\Service\Tag\ChangerService::class, 'demo_item', $item);

       if ($this->isPost())
       {
           $tagger->setEditableTags($this->filter('tags', 'str'));

           if ($tagger->hasErrors())
           {
               return $this->error($tagger->getErrors());
           }

           $tagger->save();

           return $this->redirect($this->buildLink('demo-items', $item));
       }

       $grouped = $tagger->getExistingTagsByEditability();

       return $this->view('Demo\Example:Item\Tags', 'demo_example_item_tags', [
           'item' => $item,
           'editableTags' => $grouped['editable'],
           'uneditableTags' => $grouped['uneditable'],
       ]);
   }
   ```

2. [Add a public template](../templates/add-a-template.md) for the form, here `demo_example_item_tags`:

   ```html
   <xf:title>{{ phrase('edit_tags') }}</xf:title>

   <xf:macro id="tag_macros::edit_form"
       arg-action="{{ link('demo-items/tags', $item) }}"
       arg-editableTags="{$editableTags}"
       arg-uneditableTags="{$uneditableTags}" />
   ```

3. In the template that shows the item, list the tags with a link to the form:

   ```html
   <xf:if is="$xf.options.enableTagging && ($item.tags || $item.canEditTags())">
       <xf:macro id="tag_macros::list"
           arg-tags="{$item.tags}"
           arg-tagList="tagList--demo_item-{$item.item_id}"
           arg-editLink="{{ $item.canEditTags() ? link('demo-items/tags', $item) : '' }}" />
   </xf:if>
   ```

### Accept tags on a new item

A new item has no ID until it's saved, so XenForo's tag service needs another entity to check permissions with. Give it the category that the item will go in.

1. Add a method to the `Category` entity that says who can tag a new item:

   ```php
   public function canEditTags(&$error = null)
   {
       return $this->app()->options()->enableTagging && $this->canAddItem($error);
   }
   ```

2. In the tag handler, add `use Demo\Example\Entity\Category;` and accept a category too:

   ```php
   public function getPermissionsFromContext(Entity $entity)
   {
       return [
           'edit' => $entity->canEditTags(),
           'removeOthers' => $entity instanceof Category
               ? false
               : \XF::visitor()->hasPermission('demoExample', 'editAny'),
           'minTotal' => 0,
       ];
   }
   ```

3. In [`CreatorService`](../data/create-a-service.md), create the tag service at the end of the constructor, with `use XF\Service\Tag\ChangerService;` at the top of the file:

   ```php
   $this->tagChanger = $this->service(ChangerService::class, 'demo_item', $category);
   ```

   Then add the property and a method that sets the tags:

   ```php
   protected $tagChanger;

   public function setTags(string $tags): void
   {
       if ($this->tagChanger->canEdit())
       {
           $this->tagChanger->setEditableTags($tags);
       }
   }
   ```

4. In the same class, report errors in the tags before the item is saved, and save the tags after it:

   ```php
   // In _validate(), before "return $errors;":
   if ($this->tagChanger->canEdit())
   {
       $errors = array_merge($errors, $this->tagChanger->getErrors());
   }

   // In _save(), after "$this->item->save(true, false);":
   if ($this->tagChanger->canEdit())
   {
       $this->tagChanger->setContentId($this->item->item_id, true)->save();
   }
   ```

5. In `CategoryController::actionAddItem()`, pass on the tags before `$creator->validate()`:

   ```php
   $creator->setTags($this->filter('tags', 'str'));
   ```

6. Add the field to the form in `demo_example_item_add`:

   ```html
   <xf:if is="$category.canEditTags()">
       <xf:tokeninputrow name="tags" href="{{ link('misc/tag-auto-complete') }}"
           min-length="{$xf.options.tagLength.min}"
           max-length="{$xf.options.tagLength.max}"
           max-tokens="{$xf.options.maxContentTags}"
           label="{{ phrase('tags') }}"
           explain="{{ phrase('multiple_tags_may_be_separated_by_commas') }}" />
   </xf:if>
   ```

### Show your content on tag pages

Add a public template named `search_result_` followed by your content type, here `search_result_demo_item`. It shows one item in the list, and receives the values that `getTemplateData()` returns:

```html
<li class="block-row block-row--separated">
    <div class="contentRow">
        <span class="contentRow-figure">
            <xf:avatar user="{$item.User}" size="s" />
        </span>
        <div class="contentRow-main">
            <h3 class="contentRow-title">
                <a href="{{ link('demo-items', $item) }}">{$item.title}</a>
            </h3>
            <div class="contentRow-minor"><xf:date time="{$item.item_date}" /></div>
        </div>
    </div>
</li>
```

A [search handler](../search/make-content-searchable.md) uses a template with the same name, so one template serves both if both handlers pass the same values. You also need a search handler for your content to appear when someone looks for several tags at once.

## Check that it worked

1. As a member who can edit an item, open it and select the tag icon. Add a tag and save. The tag appears on the item.
2. Select the tag. Its page lists the item, with any threads that have the same tag.
3. If you added the field for new items, post an item with a tag. The tag appears on the item.

## Undo the change

Remove the tag list, the controller action and the behavior first. Then delete the `tag_handler_class` field at **Development > Execution manipulation > Content types**, the handler, the templates and the column. Keep `search_result_demo_item` if a search handler uses it. The links between tags and items stay in XenForo's own table until you [remove your content type's data](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled).

## Related

- [Add prefixes to your content](./add-prefixes.md): labels that administrators define, rather than members
- [Add a search handler](../search/make-content-searchable.md)
- [Turn on and configure tagging](../../../manual/running/forums-and-content/threads/turn-on-tagging.md): the limits administrators set
