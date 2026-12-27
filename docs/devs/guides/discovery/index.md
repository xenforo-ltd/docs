---
title: Feeds, trending content and statistics
description: Put an add-on's content in the news feed, What's new, trending and featured content, the sitemap and statistics.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo has several shared places that show what's happening across a whole board: the [What's new area](../../../manual/using/finding-content/whats-new.md), the news feed, [widgets](../../../manual/concepts/board/widgets.md) (blocks on a page) for trending and featured content, the sitemap that search engines read, and the statistics graphs. This section is for add-on developers who want their own content in those places, next to threads and posts.

## How your content joins

Each place works with any [content type](../../concepts/data/content-types.md) that has a handler for it. A handler is a class that answers questions about your content, such as how to load it and who can view it. You write the class, then name it in a field of your content type, such as `news_feed_handler_class`. XenForo provides the pages, the storage and the scheduled tasks.

So the first step is always to [register a content type](../content/register-a-content-type.md). After that, add only the handlers your content needs. They're independent, with one exception: trending content is worked out from the activity log, so it needs both of those handlers.

## Showing content to visitors

- [Add a news feed handler](./add-a-news-feed-handler.md): list what each member did, such as posting an item, in the news feed and on their profile
- [Add a "What's new" handler](./add-a-whats-new-handler.md): give your latest content its own tab in What's new
- [Add an activity log handler](./log-content-activity.md): count views, replies, reactions and votes for each item, each day
- [Add a trending content handler](./add-a-trending-content-handler.md): show the items with the most logged activity in the **Trending content** widget
- [Add a featured content handler](./add-a-featured-content-handler.md): let [moderators](../../../manual/moderating/concepts/moderators.md) choose items to highlight

In all of these, each visitor sees only what your permission checks allow, so your handlers and your [entity's](../../concepts/data/entities-finders-repositories.md) `canView()` method must be right.

## Reaching search engines and administrators

- [Add a sitemap handler](./add-a-sitemap-handler.md): list your pages for search engines. XenForo builds the sitemap as a guest, so it includes only what guests can view.
- [Add a statistics handler](./add-a-stats-handler.md): add your content to the graphs in the admin control panel. These are totals for the whole board, with no permission checks.

## Interfaces your entity needs

The activity log, trending content and featured content ask your entity for its date, its URL, its title and the container it belongs to, such as a category. The entity answers by implementing three interfaces:

```php
use XF\Entity\ContainableInterface;
use XF\Entity\ContainableTrait;
use XF\Entity\DatableInterface;
use XF\Entity\DatableTrait;
use XF\Entity\LinkableInterface;
use XF\Mvc\Entity\Entity;

class Item extends Entity implements ContainableInterface, DatableInterface, LinkableInterface
{
    use ContainableTrait;
    use DatableTrait;

    public function getContentContainerIdColumn(): string
    {
        return 'category_id';
    }

    public function getContentContainerType(): string
    {
        return 'demo_category';
    }

    public function getContentDateColumn(): string
    {
        return 'item_date';
    }

    public function getContentUrl(bool $canonical = false, array $extraParams = [], $hash = null)
    {
        $route = $canonical ? 'canonical:demo-items' : 'demo-items';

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
}
```

The two traits read the ID and the date from the columns you name. If your content has no container, leave out `ContainableInterface` and its trait, and override the container methods in the handlers instead. Each guide says which ones.

## Data left after an uninstall

XenForo stores its records of your content in its own tables, so dropping your add-on's tables doesn't remove them. In the uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), `uninstallContentTypeData()` deletes the news feed entries. Delete the rest yourself:

```php
$this->uninstallContentTypeData(['demo_item']);

$db = $this->db();
$db->delete('xf_content_activity_log', 'content_type = ?', 'demo_item');
$db->delete('xf_featured_content', 'content_type = ?', 'demo_item');
$db->delete('xf_find_new_default', 'content_type = ?', 'demo_item');
$db->delete('xf_stats_daily', 'stats_type = ?', 'demo_item');
```

`xf_find_new_default` holds the filters that members saved in What's new. In the last line, use the names of your statistics, which can differ from the content type.

## Related

- [Content types and content type handlers](../../concepts/data/content-types.md): how XenForo finds your handlers
- [Ship an activity summary section](../alerts-and-email/add-an-activity-summary-section.md): put your content in the email that XenForo sends to inactive members
- [Search](../search/index.md): let visitors find your content by its text
