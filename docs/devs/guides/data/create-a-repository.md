---
title: Create a repository
description: Write a repository class to hold reusable queries and data logic for an entity, and get it with `repository()`.
type: how-to
covers:
  - extension-point:XF:repository
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A repository is a class that holds the queries and other data work for one kind of [entity](../../concepts/data/entities-finders-repositories.md), so that your controllers, widgets and jobs can share them. As an add-on developer, move a query into a repository as soon as a second place needs it, or when you want other add-ons to be able to change it.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an entity](./create-an-entity.md) and [a finder](./create-a-finder.md). The examples use `Demo\Example:Item` and `ItemFinder` from those guides. If you followed the first one, you already have the empty repository class, `ItemRepository`.

## Steps

1. If you don't have the class yet, generate it. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:repository Demo/Example:ItemRepository
   ```

2. Add your methods to `Repository/ItemRepository.php`:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Repository;

   use Demo\Example\Entity\Category;
   use Demo\Example\Finder\ItemFinder;
   use XF\Mvc\Entity\Repository;

   class ItemRepository extends Repository
   {
       public function findItemsForList(?Category $category = null): ItemFinder
       {
           $finder = $this->finder(ItemFinder::class)
               ->isVisible()
               ->with('User')
               ->setDefaultOrder('item_date', 'DESC');

           if ($category)
           {
               $finder->where('category_id', $category->category_id);
           }

           return $finder;
       }

       public function getItemCountsByCategory(): array
       {
           return $this->db()->fetchPairs("
               SELECT category_id, COUNT(*)
               FROM demo_item
               WHERE item_state = 'visible'
               GROUP BY category_id
           ");
       }
   }
   ```

   The first method returns the finder without running it. The code that calls it can then add its own limit or conditions, and another add-on can [extend the method](../extending/extend-a-class.md) to change the query. `setDefaultOrder()` sets an order that applies only if the calling code doesn't call `order()`.

   The second method returns data, because a finder can't group rows. In XenForo's own repositories, most methods that return a finder have names that start with `find`, and most that return data start with `get`.

3. Get the repository wherever you need it, and call the method:

   ```php
   use Demo\Example\Repository\ItemRepository;

   $itemRepo = \XF::repository(ItemRepository::class);
   $items = $itemRepo->findItemsForList()->limitByPage($page, 20)->fetch();
   ```

   In a controller, entity, service, behavior or another repository, use `$this->repository(ItemRepository::class)`.

XenForo creates each repository once per request and returns the same object every time. Pass what a method needs as arguments. If you store it in a property, it's still there the next time any code uses the repository.

A repository can also change data, such as updating many rows with one query. When an action validates input or takes several steps for one item, [create a service](./create-a-service.md) instead.

## Check that it worked

Dump the query from code in your add-on, such as a controller action:

```php
\XF::dump(\XF::repository(ItemRepository::class)->findItemsForList()->getQuery());
```

The query selects from `demo_item`, joins `xf_user` and ends with ``ORDER BY `demo_item`.`item_date` DESC``. If XenForo reports "Could not find repository", check that the class's namespace and file name match.

## Related

- [Create a service](./create-a-service.md)
- [Add a public page](../controllers-and-routes/add-a-public-page.md): show the results of the query
- [Caching and the data registry](../../concepts/data/caching.md): keep the result of a slow query
