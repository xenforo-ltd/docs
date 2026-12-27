---
title: Return entities from the REST API
description: Control how an entity appears in API responses by implementing `setupApiResultData()` and calling `toApiResult()`.
type: how-to
covers:
  - extension-point:XF:api-results
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The [REST API](../../rest-api/index.md) describes each thread, member or other item as a set of JSON fields. For your add-on's content, a method of the [entity](../../concepts/data/entities-finders-repositories.md) decides which fields those are. As an add-on developer, write it before you [add an endpoint](./add-an-api-endpoint.md) or [webhook events](./add-webhook-events.md), because both use it. Without it, turning the entity into a result throws an exception.

## Before you start

[Create an entity](../data/create-an-entity.md). The examples use `Demo\Example:Item`, which has the columns `item_id`, `category_id`, `user_id`, `username`, `title`, `message`, `item_state` and `item_date`, the relations `Category` and `User`, and a getter named `is_recent`. The `view_url` field in step 2 links to the public route `demo-items`; [Build pages for your content](../controllers-and-routes/build-content-pages.md) has the route, and the `canEdit()` method that step 2 uses.

## Steps

1. In the entity's `getStructure()` method, add `'api' => true` to each column and relation that every response should include. The ID is always included, because its column has `autoIncrement`:

   ```php
   $structure->columns = [
       'item_id' => ['type' => self::UINT, 'autoIncrement' => true, 'nullable' => true],
       'category_id' => ['type' => self::UINT, 'required' => true, 'api' => true],
       'user_id' => ['type' => self::UINT, 'required' => true, 'api' => true],
       'username' => ['type' => self::STR, 'maxLength' => 50, 'required' => 'please_enter_valid_name', 'api' => true],
       'title' => ['type' => self::STR, 'maxLength' => 100, 'required' => 'please_enter_valid_title', 'api' => true],
       // The other columns stay as they are
   ];
   $structure->relations = [
       'User' => [
           'entity' => 'XF:User',
           'type' => self::TO_ONE,
           'conditions' => 'user_id',
           'primary' => true,
           'api' => true,
       ],
       // The other relations stay as they are
   ];
   ```

2. Add the method, even if it's empty. Use it for fields that aren't columns, or that not everyone should see. `$verbosity` is [how much detail the caller asks for](#choose-what-a-result-includes):

   ```php
   use XF\Api\Result\EntityResult;

   protected function setupApiResultData(
       EntityResult $result,
       $verbosity = self::VERBOSITY_NORMAL,
       array $options = []
   )
   {
       $result->includeGetter('is_recent');
       $result->view_url = $this->app()->router('public')->buildLink('canonical:demo-items', $this);

       if ($result->getResultType() === EntityResult::TYPE_API)
       {
           $result->can_edit = $this->canEdit();
       }

       if ($verbosity >= self::VERBOSITY_VERBOSE)
       {
           $result->includeRelation('Category');
       }
   }
   ```

   A field about the current visitor, such as `can_edit`, goes inside the `TYPE_API` check. The other type is `TYPE_WEBHOOK`, where nobody is asking.

3. Do the same for each of your own entities that the result includes, here `Demo\Example:Category`. Some of XenForo's entities, such as `User` and `Thread`, already have the method.

4. Tell XenForo what to load with the entity, so that a list of items doesn't run a query for each one. By convention, this is an alias named `api`:

   ```php
   $structure->withAliases['api'] = ['User.api', 'Category'];
   ```

   Then load entities with it, as in `$finder->with('api')`.

5. In your API controller, turn the entity into a result:

   ```php
   // One item, with more detail
   return $this->apiResult(['item' => $item->toApiResult(Entity::VERBOSITY_VERBOSE)]);

   // A collection of items
   return $this->apiResult(['items' => $items->toApiResults()]);
   ```

### Choose what a result includes

These methods of the `$result` object take one name or a list of names:

| Method | What it does |
| --- | --- |
| `includeColumn()`, `skipColumn()` | Adds a column that isn't marked `api`, or leaves out one that is |
| `includeRelation()`, `skipRelation()` | The same for a relation. `includeRelation()` also takes a verbosity and options to pass on |
| `includeGetter()` | Adds a getter's value |
| `includeExtra()` | Adds values of your own, as a name and a value or as an array. Setting a property, such as `$result->view_url`, does the same |

An entity, collection or [phrase](../../concepts/systems/phrases.md) that you give as a value is converted for you.

The caller can ask for less or more detail with the verbosity: `VERBOSITY_QUIET`, `VERBOSITY_NORMAL` or `VERBOSITY_VERBOSE`. For anything more specific, it can pass an option, as in `$item->toApiResult(Entity::VERBOSITY_NORMAL, ['with_category' => true])`, for your method to read from `$options`.

### Add fields to an existing entity

To add a field to a thread or another entity that you didn't create, [extend the entity](../extending/extend-an-entity.md). A column that you add with `'api' => true` appears without any more code. For other fields, override the method and call the parent first:

```php
protected function setupApiResultData(
    \XF\Api\Result\EntityResult $result,
    $verbosity = self::VERBOSITY_NORMAL,
    array $options = []
)
{
    parent::setupApiResultData($result, $verbosity, $options);

    $result->demo_example_rating = $this->demo_example_rating;
}
```

## Check that it worked

After you [add the endpoint](./add-an-api-endpoint.md), [send a request](../../rest-api/make-your-first-api-request.md) for one item. The response has the fields you chose, with the relations after the other fields:

```json
{
    "item": {
        "can_edit": true,
        "category_id": 1,
        "is_recent": true,
        "item_id": 5,
        "title": "My first item",
        "user_id": 2,
        "username": "Alex",
        "view_url": "https://example.com/demo-items/my-first-item.5/",
        "Category": {
            "category_id": 1,
            "title": "Tools"
        },
        "User": {
            "user_id": 2,
            "username": "Alex"
        }
    }
}
```

The real `User` has more fields than this. Which ones depends on the permissions of the member that the request acts as.

## Undo the change

Remove `'api' => true`, or the line that adds the field. Software that already uses the field stops finding it, so once your add-on is released, add fields rather than removing or renaming them.

## Related

- [Add a REST API endpoint](./add-an-api-endpoint.md)
- [Document REST API endpoints](./document-api-endpoints.md): describe these fields
- [Add webhook events for your content](./add-webhook-events.md): send the same fields to another service
