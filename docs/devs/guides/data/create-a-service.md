---
title: Create a service
description: Write a service class that validates and performs a multi-step action, and create it with `service()`.
type: how-to
covers:
  - extension-point:XF:service
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A service is a class that carries out one action from start to finish, such as posting an item or merging two of them. As an add-on developer, write one when an action has several steps or its own validation, or when more than one place triggers it, such as a page, the REST API and a job. If all you do is set a few values and save, the [entity](../../concepts/data/entities-finders-repositories.md) is enough.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an entity](./create-an-entity.md). The examples use `Demo\Example:Item` and `Demo\Example:Category` from that guide.

## Steps

This service creates an item, limits each member to ten items a day, and logs the IP address the item was posted from.

1. Generate the class. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:service Demo/Example:Item/CreatorService
   ```

2. Replace the contents of `Service/Item/CreatorService.php`:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Service\Item;

   use Demo\Example\Entity\Category;
   use Demo\Example\Entity\Item;
   use Demo\Example\Finder\ItemFinder;
   use XF\App;
   use XF\Repository\IpRepository;
   use XF\Service\AbstractService;
   use XF\Service\ValidateAndSavableTrait;

   class CreatorService extends AbstractService
   {
       use ValidateAndSavableTrait;

       /**
        * @var Item
        */
       protected $item;

       public function __construct(App $app, Category $category)
       {
           parent::__construct($app);

           $this->item = $this->em()->create(Item::class);
           $this->item->category_id = $category->category_id;
           $this->item->user_id = \XF::visitor()->user_id;
           $this->item->username = \XF::visitor()->username;
       }

       public function getItem(): Item
       {
           return $this->item;
       }

       public function setTitle(string $title): void
       {
           $this->item->title = $title;
       }

       public function setMessage(string $message): void
       {
           $this->item->message = $message;
       }

       protected function _validate(): array
       {
           $this->item->preSave();
           $errors = $this->item->getErrors();

           $recentItems = $this->finder(ItemFinder::class)
               ->where('user_id', $this->item->user_id)
               ->where('item_date', '>', \XF::$time - 86400)
               ->total();
           if ($recentItems >= 10)
           {
               $errors[] = \XF::phrase('demo_example_daily_item_limit_reached');
           }

           return $errors;
       }

       protected function _save(): Item
       {
           $db = $this->db();
           $db->beginTransaction();

           $this->item->save(true, false);

           $this->repository(IpRepository::class)->logIp(
               $this->item->user_id,
               $this->app->request()->getIp(),
               'demo_item',
               $this->item->item_id,
               'create'
           );

           $db->commit();

           return $this->item;
       }
   }
   ```

   `ValidateAndSavableTrait` adds the public `validate()` and `save()` methods, which call your `_validate()` and `_save()`. The transaction makes sure that a database error can't leave one row written without the other. The second argument to the entity's `save()` is `false` because the service has already started the transaction. `getItem()` gives calling code the entity before it's saved, such as to set other columns.

3. [Add the phrase](../templates/add-a-phrase.md) `demo_example_daily_item_limit_reached`, such as "You can post up to ten items a day."

4. Use the service. In a [controller action](../controllers-and-routes/add-a-public-page.md), where `$category` is the category the member is posting in:

   ```php
   use Demo\Example\Service\Item\CreatorService;
   use XF\ControllerPlugin\EditorPlugin;

   $creator = $this->service(CreatorService::class, $category);
   $creator->setTitle($this->filter('title', 'str'));
   $creator->setMessage($this->plugin(EditorPlugin::class)->fromInput('message'));

   if (!$creator->validate($errors))
   {
       return $this->error($errors);
   }

   $item = $creator->save();
   ```

   `EditorPlugin` turns what the editor sends into [BB code](../../../manual/concepts/content/bb-code.md). [Save a form from a controller](../controllers-and-routes/save-a-form.md#save-a-form-that-members-use) shows the whole action and its form.

   Outside a controller, use `\XF::service()`. XenForo passes the `App` object itself, so you give only the arguments after it. Each call returns a new object, so a service can keep the details of one action in its properties.

When you write or call a service like this one:

- **Set everything before `validate()`.** Once it has run, the entity is ready to save, and changing one of its values throws an exception.
- **Call `validate()` before `save()`.** If there are errors, `save()` throws a `LogicException` instead of a message the member can act on.
- **Check permissions first.** The service in this example doesn't check whether the member can post, so the controller must. This also lets a job or an import use the service without a member's permissions.

A service doesn't have to use the trait. For an action with nothing to validate, extend `AbstractService` and give the class one public method, such as `approve()`.

## Check that it worked

Submit the form that uses your controller action. The new item is in the `demo_item` table, and the `xf_ip` table has a row with the content type `demo_item`. Submit it again without a title: you see "Please enter a valid title.", and nothing is saved.

## Related

- [Create content with built-in services](./use-core-services.md): the services XenForo already has
- [Extend a class](../extending/extend-a-class.md): change what an existing service does
- [Create a job](../jobs-and-commands/create-a-job.md): run a long action in the background
