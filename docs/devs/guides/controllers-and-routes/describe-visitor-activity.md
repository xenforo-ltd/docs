---
title: Describe pages in Current visitors
description: Say what visitors to an add-on's pages are doing in the list of current visitors.
type: how-to
covers:
  - extension-point:XF:session-activity-details
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The [Current visitors](../../../manual/using/profiles/whos-online.md) page says what each person on the board is looking at, such as "Viewing thread" with a link to the thread. The same text is on a member's profile. For your add-on's pages it says "Viewing unknown page" until you describe them. As an add-on developer, do that with one static method, `getActivityDetails()`, in each public [controller](../../concepts/architecture/controller-replies.md).

## Before you start

[Add a public page](./add-a-public-page.md). The examples continue from that guide: `CategoryController` shows a list of categories at `demo-categories/`, and a page for each one. To hide the names of private categories, the `Demo\Example:Category` [entity](../../concepts/data/entities-finders-repositories.md) also needs a `canView()` method.

## Steps

Add one of the following three versions of `getActivityDetails()` to your public controller, `CategoryController` in these examples. To show no activity for some pages, also see [Leave a controller out](#leave-a-controller-out).

### Use one description for the whole controller

Return a [phrase](../templates/add-a-phrase.md). This suits a controller whose pages all do the same job:

```php
public static function getActivityDetails(array $activities)
{
    return \XF::phrase('demo_example_viewing_categories');
}
```

### Name the content and link to it

1. In the controller, add this method instead:

   ```php
   public static function getActivityDetails(array $activities)
   {
       return self::getActivityDetailsForContent(
           $activities,
           \XF::phrase('demo_example_viewing_category'),
           'category_id',
           function (array $ids)
           {
               $categories = \XF::em()->findByIds(Category::class, $ids);
               $router = \XF::app()->router('public');
               $data = [];

               foreach ($categories->filterViewable() AS $id => $category)
               {
                   $data[$id] = [
                       'title' => $category->title,
                       'url' => $router->buildLink('demo-categories', $category),
                   ];
               }

               return $data;
           },
           \XF::phrase('demo_example_viewing_categories')
       );
   }
   ```

   The arguments after `$activities` are:

   - the phrase to show before the title
   - the [route](../../concepts/architecture/routing.md) parameter that holds the content's ID
   - a function that takes all the IDs on the page and returns a title and URL for each, so that one query loads them all
   - the phrase for a page with no ID, such as the list

   `filterViewable()` leaves out categories that the person reading the list can't view. They see only "Viewing category", without the title.

2. [Add the phrases](../templates/add-a-phrase.md): `demo_example_viewing_category`, such as "Viewing category", and `demo_example_viewing_categories`, such as "Viewing categories".

### Describe each action differently

For full control, return an array with the same keys as `$activities`. Each value is a phrase, or an array with the keys `description`, `title` and `url`:

```php
public static function getActivityDetails(array $activities)
{
    $output = [];
    foreach ($activities AS $key => $activity)
    {
        $output[$key] = $activity->controller_action == 'AddItem'
            ? \XF::phrase('demo_example_adding_item')
            : \XF::phrase('demo_example_viewing_categories');
    }

    return $output;
}
```

`controller_action` is the method's name without `action`. `$activity->pluckParam('category_id')` returns a value that the route took from the URL. Nothing from the query string is stored.

### Leave a controller out

XenForo doesn't record redirects or requests from its JavaScript. If a controller has other pages that nobody really visits, such as a file download, override the method that records them. The list then keeps showing the visitor's previous page:

```php
use XF\Mvc\Reply\AbstractReply;

protected function updateSessionActivity($action, ParameterBag $params, AbstractReply &$reply)
{
}
```

The `use` line goes at the top of the file.

## Check that it worked

1. In one browser, log in as a test member and open a category.
2. In another browser, as a different member, open `index.php?online/`. The test member's entry says "Viewing category", with a link to it.
3. Have the test member open the list of categories, then reload. The entry says "Viewing categories".

If you still see "Viewing unknown page", rest the pointer on that text as an administrator. It shows the controller and action that XenForo recorded.

## Related

- [Phrases](../../concepts/systems/phrases.md)
- [Hide your online status](../../../manual/using/settings/hide-your-online-status.md): how members keep their activity private
- [Add a navigation entry to your add-on](./add-a-navigation-entry.md)
