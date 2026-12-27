---
title: Add an embed resolver handler
description: Render links to an add-on's content as embeds and provide oEmbed output for it with an embed resolver handler.
type: how-to
covers:
  - extension-point:XF:embed-resolver-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

When someone puts a link to a thread on its own line in a message, XenForo shows a box with a preview of the thread instead of the link. As an add-on developer, you can do the same for your own content with an embed resolver handler, the class that renders the preview. The same handler lets other sites embed your content through oEmbed, a standard that tells a site how to embed a page from its URL.

[Embed a post or thread from the board](../../../manual/using/editor/embed-board-content.md) shows how embeds work for members.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) with a `canView()` method, and set its content type in the structure (`$structure->contentType`). [Register the content type](./register-a-content-type.md) with the `entity` field. The examples use `Demo\Example:Item`, with the content type `demo_item`, `title`, `message` and `item_date` columns, and `User` and `Category` relations.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), which adds the `canView()` method and a page that shows one item. The examples use the route `demo-items/:int<item_id,title>/` and its `index` action.

## Steps

### Create and register the handler

1. Create a class that extends `XF\EmbedResolver\AbstractHandler` in `EmbedResolver/ItemHandler.php`:

   ```php
   <?php

   namespace Demo\Example\EmbedResolver;

   use XF\EmbedResolver\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getEntityWith(): array
       {
           return ['User', 'Category'];
       }
   }
   ```

   `getEntityWith()` lists the relations to load with the item, so that the preview and the permission check don't need more queries. If your categories have [per-content permissions](../options-and-permissions/add-content-permissions.md), add `'Category.Permissions|' . \XF::visitor()->permission_combination_id`.

2. Register it for your content type. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     embed_resolver_class 'Demo\Example\EmbedResolver\ItemHandler'
   ```

By default, only people who pass the entity's `canView()` see the embed. To use a different check, override `canViewContent()`. To pass more variables to the preview, override `getTemplateData()`.

### Prepare the entity

The [entity](../../concepts/data/entities-finders-repositories.md) uses a trait for the embed methods, and implements an interface that gives its URL and title:

```php
use XF\Entity\EmbedResolverTrait;
use XF\Entity\LinkableInterface;
use XF\Mvc\Entity\Entity;
use XF\Mvc\Entity\Structure;

class Item extends Entity implements LinkableInterface
{
    use EmbedResolverTrait;

    public function getContentUrl(bool $canonical = false, array $extraParams = [], $hash = null)
    {
        $route = ($canonical ? 'canonical:' : '') . 'demo-items';
        return $this->app()->router('public')->buildLink($route, $this, $extraParams, $hash);
    }

    public function getContentPublicRoute()
    {
        return 'demo-items';
    }

    public function getContentTitle(string $context = '')
    {
        return $this->title;
    }

    public static function getStructure(Structure $structure)
    {
        // your table, content type, columns and relations

        static::addEmbedResolverStructureElements($structure);

        return $structure;
    }
}
```

### Tell XenForo which URLs show your content

XenForo finds the controller for a link's URL and asks it for the content. Add a trait and a static method to the public controller of your page:

```php
use Demo\Example\Entity\Item;
use XF\Mvc\Entity\Entity;
use XF\Mvc\ParameterBag;
use XF\Mvc\RouteMatch;
use XF\Pub\Controller\AbstractController;
use XF\Pub\Controller\EmbedResolverTrait;

class ItemController extends AbstractController
{
    use EmbedResolverTrait;

    public static function resolveToEmbeddableContent(ParameterBag $params, RouteMatch $routeMatch): ?Entity
    {
        $item = $params->item_id
            ? \XF::em()->find(Item::class, $params->item_id)
            : null;

        return $item && $item->canView() ? $item : null;
    }
}
```

Only links to the `index` action become embeds. To allow others, override the static method `getResolvableActions()` and return a list of action names.

### Create the preview

[Add a public template](../templates/add-a-template.md) named `embed_resolver_` followed by your content type, here `embed_resolver_demo_item`. The entity is in `$content`:

```html
<div class="embed-container contentRow contentRow--alignMiddle">
    <div class="contentRow-figure">
        <xf:avatar user="$content.User" size="s" />
    </div>
    <div class="contentRow-main">
        <h3 class="contentRow-header">
            <a href="{$content.getContentUrl()}" class="fauxBlockLink-blockLink u-cloaked">{$content.getContentTitle()}</a>
        </h3>
        <div class="contentRow-minor contentRow-minor--hideLinks">
            <xf:date time="{$content.item_date}" />
        </div>
    </div>
</div>

<div class="embed-preview">
    {{ bb_code_snippet($content.message, 'demo_item', $content, 600, {'withinEmbedResolver': true}) }}
</div>

<div class="embed-footer">
    <div class="embed-footer-main">
        <xf:username user="{$content.User}" />
    </div>
</div>
```

The `fauxBlockLink-blockLink` class makes the whole box a link to the item. `withinEmbedResolver` stops the preview from showing embeds of its own.

### Offer the embed to other sites

The API endpoint `oembed` returns your handler's output for any URL that the controller recognizes. Other sites can use it without an API key when the option [**Allow external embedding of content**](../../../manual/reference/options/media-embedding.md) is on, under **Setup > Options > Media embedding**, and they see what a guest can see.

To help them find it, add this to the page that shows the item:

```html
<xf:macro id="metadata_macros::oembed"
    arg-oembedUrl="{$item.getOembedEndpointUrl()}"
    arg-title="{$item.title}" />
```

`$item.getEmbedCodeHtml()` returns HTML that people can copy to their own site. To change what the endpoint returns, override `getOembedOutput()` in the handler.

## Check that it worked

1. Check that the option [**Convert internal URL to embed**](../../../manual/reference/options/message.md) is on.
2. Post a message with the full URL of an item on its own line. The message shows the preview. The editor's own preview shows a link.
3. View the message as someone who can't view the item. They see an ordinary link.
4. Turn on **Allow external embedding of content**, and open `api/oembed/?url=<item-url>` under your board's address in a browser, with the item's full URL encoded. On a board without [friendly URLs](../../../manual/installing/server/set-up-friendly-urls.md), open `index.php?api/oembed/&url=<item-url>` instead. The response is JSON that contains `html` and `author_name`.

If the message shows an ordinary link to everyone, check that the content type field is `embed_resolver_class`, and that the link leads to the `index` action.

## Related

- [Media embeds](../../../manual/concepts/content/media-embeds.md): how embeds of content from other sites work
- [Media embedding options](../../../manual/reference/options/media-embedding.md): what other sites can embed
- [Add a media site](../bb-code/add-a-media-site.md): embed pages from another site
- [REST API](../../rest-api/index.md): other ways to read a board's content
