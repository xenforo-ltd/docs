---
title: Add a featured content handler
description: Let moderators feature an add-on's content with a featured content handler and the `Featurable` behavior.
type: how-to
covers:
  - extension-point:XF:featured-content-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

[Featured content](../../../manual/using/finding-content/featured-content.md) is a list of items that [moderators](../../../manual/moderating/concepts/moderators.md) choose to highlight. It has a page in What's new, and administrators can show it in a [widget](../../../manual/concepts/board/widgets.md). As an add-on developer, add a handler so that moderators can feature your content as they [feature a thread](../../../manual/moderating/threads/feature-a-thread.md).

The handler gives XenForo an item's text and image, which are shown unless the moderator enters others. XenForo supplies the forms, the list and the default layout.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](../content/register-a-content-type.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type and table `demo_item`, the columns `message`, `user_id` and `item_state`, the relations `User` and `Category`, and the public route `demo-items`. It needs `canView()` and `isVisible()` methods, and a page that shows an item: see [Build pages for your content](../controllers-and-routes/build-content-pages.md).
- Implement all three interfaces in [Interfaces your entity needs](./index.md#interfaces-your-entity-needs).
- [Add a moderator log handler](../moderation/log-moderator-actions.md). XenForo logs each feature that a moderator adds, and featuring fails with an error if your content type doesn't have one.
- [Add a permission](../options-and-permissions/add-a-permission.md) for featuring, here `featureUnfeature` in the permission group `demoExample`.

## Steps

### Create the handler

1. Create the class in `FeaturedContent/ItemHandler.php` in your add-on's directory:

   ```php
   <?php

   namespace Demo\Example\FeaturedContent;

   use XF\FeaturedContent\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       public function getContentImage(Entity $content, ?string $sizeCode = null): ?string
       {
           return null;
       }

       public function getContentSnippet(Entity $content): string
       {
           return $this->getSnippetFromString($content->message);
       }

       public function getEntityWithForStyle(string $style): array
       {
           return ['User', 'Category'];
       }
   }
   ```

   `getContentImage()` returns the URL of an image, or `null` if the item has none. `getSnippetFromString()` shortens the text to 500 characters and removes [BB code](../../../manual/concepts/content/bb-code.md). `getEntityWithForStyle()` names the relations to load with the items.

   If your content has no container, such as a category, also override `getContentContainerId()` to return `0`.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     featured_content_handler_class 'Demo\Example\FeaturedContent\ItemHandler'
   ```

3. [Add the phrases](../templates/add-a-phrase.md) that the moderator log shows:

   ```bash
   php cmd.php xf-make:phrase Demo/Example:mod_log.demo_item_feature_create --text="Item featured"
   php cmd.php xf-make:phrase Demo/Example:mod_log.demo_item_feature_edit --text="Item feature edited"
   php cmd.php xf-make:phrase Demo/Example:mod_log.demo_item_feature_delete --text="Item unfeatured"
   ```

### Prepare the entity

1. Add a column that marks featured items, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('featured', 'tinyint')->setDefault(0);
   });
   ```

2. In the entity, use XenForo's trait and add the permission check that it requires:

   ```php
   use \XF\Entity\FeatureTrait;

   public function canFeatureUnfeature(&$error = null): bool
   {
       $visitor = \XF::visitor();

       return $visitor->user_id && $visitor->hasPermission('demoExample', 'featureUnfeature');
   }
   ```

3. At the end of `getStructure()`, before `return $structure;`, add the [behavior](../../concepts/data/entity-behaviors.md), the column and the relation to the feature:

   ```php
   $structure->contentType = 'demo_item';
   $structure->behaviors['XF:Featurable'] = ['stateField' => 'item_state'];

   static::addFeaturableStructureElements($structure);
   ```

   The behavior hides the feature while the item isn't visible, and deletes it with the item. `stateField` is required: use an empty string if your items have no state column.

### Add the pages and the link

1. Add two actions to the public controller, which pass the request to XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md):

   ```php
   use XF\ControllerPlugin\FeaturedContentPlugin;

   public function actionFeature(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);

       return $this->plugin(FeaturedContentPlugin::class)->actionFeature(
           $item,
           [],
           $this->buildLink('demo-items/feature', $item),
           $this->buildLink('demo-items/unfeature', $item)
       );
   }

   public function actionUnfeature(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);

       return $this->plugin(FeaturedContentPlugin::class)->actionUnfeature(
           $item,
           [],
           $this->buildLink('demo-items/unfeature', $item)
       );
   }
   ```

   The plugin checks `canFeatureUnfeature()`. The empty array is for the item's breadcrumbs.

2. In the template that shows an item, add the link that opens the form:

   ```html
   <xf:if is="$item.canFeatureUnfeature()">
       <a href="{{ link('demo-items/feature', $item) }}" data-xf-click="overlay">
           {{ $item.isFeatured() ? phrase('manage_feature') : phrase('feature') }}
       </a>
   </xf:if>
   ```

### Change how features look

XenForo shows your features with the macros in its `featured_content_item` template. To change one, [add a public template](../templates/add-a-template.md) named `featured_content_item_` and your content type. Any [macro](../../../manual/concepts/styles-and-languages/template-syntax.md) you leave out (`article`, `simple` or `carousel`) keeps the default. This adds a link below the text, labeled with a phrase of your own:

```html
<xf:macro id="article" extends="featured_content_item::article"
    arg-feature="!" arg-content="!" arg-snippetLength="{{ 0 }}">

    <xf:extension id="links">
        <xf:extensionparent />
        <a href="{$feature.content_link}">{{ phrase('demo_example_view_item') }}</a>
    </xf:extension>
</xf:macro>
```

### Feature new items automatically

XenForo asks the handler about each new item. To feature some of them without a moderator, such as those in one category, override this method. `auto_feature` stands for your own column:

```php
public function shouldAutoFeature(Entity $content): bool
{
    return $content->Category->auto_feature ?? false;
}
```

## Check that it worked

1. As a moderator with the permission, open an item, select **Feature**, then select **Feature** in the form.
2. Select **What's new** at the top of the page (on a narrow screen, the lightning bolt icon), then **Featured content**. The item is first, with its own title and text.
3. View the page as someone who can't view the item. The item isn't listed, unless the moderator selected **Always visible**, which XenForo offers when guests can't view the item.
4. Open the item again, and select **Manage feature** and then **Unfeature...** to remove it.

## Undo the change

Remove the link, the two actions, and the trait, behavior and structure call from the entity. Then drop the `featured` column, and delete the `featured_content_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, the phrases, the template and the handler. Features that are left aren't shown, but they stay in the database: [delete them](./index.md#data-left-after-an-uninstall).

## Related

- [Add a trending content handler](./add-a-trending-content-handler.md): content that XenForo chooses, from its activity
- [Add webhook events for your content](../api-and-webhooks/add-webhook-events.md)
- [Add inline moderation](../moderation/add-inline-moderation.md): let moderators act on several items at once
