---
title: Add a search source
description: Replace the search back end with a custom search source, as Enhanced Search does, from a `search_source_setup_22` listener.
type: how-to
covers:
  - extension-point:XF:search-source
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A search source is the class that stores the board's [search index](../../concepts/systems/search.md) and runs searches on it. XenForo's own source uses MySQL, and [XenForo Enhanced Search](../../../manual/official-add-ons/enhanced-search/index.md) replaces it with one for Elasticsearch. As an add-on developer, write a source to connect the board's search to another search engine. Every [search handler](./make-content-searchable.md) then works with it unchanged.

A board uses one source at a time.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Write or install a PHP client for your search engine. The examples use `Demo\Example\Search\Client`, a class of your own with the methods `save()`, `delete()`, `deleteAll()` and `find()`.
- [Add an on/off option](../options-and-permissions/add-an-option.md), here `demoExampleSearchEnabled`, that is off by default. A source starts with an empty index, so an administrator needs to choose when to switch.

## Steps

### Write the source

Create `Search/Source/DemoEngine.php`, extending `XF\Search\Source\AbstractSource`:

```php
<?php

namespace Demo\Example\Search\Source;

use Demo\Example\Search\Client;
use XF\Search\IndexRecord;
use XF\Search\Query\KeywordQuery;
use XF\Search\Source\AbstractSource;

class DemoEngine extends AbstractSource
{
    protected $client;

    protected $queue = [];

    public function __construct(Client $client)
    {
        $this->client = $client;
    }

    public function isRelevanceSupported()
    {
        return true;
    }

    public function index(IndexRecord $record)
    {
        $this->queue[] = [
            'type' => $record->type,
            'id' => $record->id,
            'title' => $record->title,
            'message' => $record->message,
            'date' => $record->date,
            'user_id' => $record->userId,
            'discussion_id' => $record->discussionId,
            'hidden' => $record->hidden,
            'metadata' => $record->metadata,
        ];

        if (!$this->bulkIndexing || count($this->queue) >= 500)
        {
            $this->flushBulkIndexing();
        }
    }

    protected function flushBulkIndexing()
    {
        if ($this->queue)
        {
            $this->client->save($this->queue);
            $this->queue = [];
        }
    }

    public function delete($type, $ids)
    {
        $this->client->delete($type, (array) $ids);
    }

    public function truncate($type = null)
    {
        if (!$type)
        {
            $this->client->deleteAll();
        }
    }

    public function search(KeywordQuery $query, $maxResults)
    {
        $results = [];
        foreach ($this->client->find($query, $maxResults) AS $match)
        {
            $results[] = [
                'content_type' => $match['type'],
                'content_id' => $match['id'],
            ];
        }

        return $results;
    }

    protected function finalizeParsedKeywords(array $parsed)
    {
        $keywords = [];
        foreach ($parsed AS [$modifier, $term])
        {
            $keywords[] = $modifier . $term;
        }

        return implode(' ', $keywords);
    }
}
```

- **`index()`** must replace the record that has the same type and ID. While `$this->bulkIndexing` is `true`, during a rebuild, it collects records, and XenForo calls `flushBulkIndexing()` at the end of each batch.
- **`delete()`** gets one ID or a list of them.
- **`truncate()`** empties the index. XenForo's own sources ignore a request to empty one content type.
- **`finalizeParsedKeywords()`** turns the search text into your engine's syntax. Each entry is a modifier and a term, and a phrase keeps its quotation marks. The modifier is an empty string or `+` for a term that must match, `-` for one that mustn't, and `|` for terms of which any can match.

Decide what happens when your engine can't be reached. `index()` and `delete()` run when members post, so catch the client's exceptions there, log them with `\XF::logException()`, and try again later. In `search()`, throw an `\XF\PrintableException` with a message for the member.

### Apply the whole query

`search()` returns the matches in order, best first. Your client must apply each part of the query:

| Method of `$query` | What to do with it |
| --- | --- |
| `getParsedKeywords()` | Match the output of `finalizeParsedKeywords()` against the title and message. It can be empty, for example in a search for one member's posts |
| `getTitleOnly()` | If `true`, search only the title |
| `getTypes()` | If set, return only these content types |
| `getUserIds()` | If not empty, return only content by these members |
| `getMinDate()`, `getMaxDate()` | If not `0`, return only content newer or older than this Unix timestamp |
| `getAllowHidden()` | Unless `true`, leave out hidden records |
| `getMetadataConstraints()`, `getTypeMetadataConstraints()` | Filter by metadata, such as the forum |
| `getPermissionConstraints()`, `getPermissionTypeConstraints()` | Filter by metadata, to leave out what the visitor can't view. The filters are in the `constraints` key of each entry |
| `getOrder()` | `relevance`, `date` (newest first) or an `XF\Search\Query\SqlOrder` object |
| `getGroupByType()` | If set, return one result for each discussion ID, with this content type and the discussion ID as the content ID |
| `getSqlConstraints()` | Conditions on MySQL tables, such as a minimum number of replies |

XenForo checks each result again before showing it, so a missed permission filter doesn't show private content. It makes result lists too short.

`getSqlConstraints()` and an `SqlOrder` can run only in MySQL. Enhanced Search copies its matches to a temporary table, then queries it under the alias `search_index`, the name that the conditions expect.

To support [search suggestions](../../../manual/official-add-ons/enhanced-search/tuning/turn-on-search-suggestions.md), also override `isAutoCompleteSupported()` and `autoComplete()`.

### Register the source

1. Create a [listener](../extending/listen-to-a-code-event.md) for the `search_source_setup_22` [code event](../../concepts/architecture/code-events.md). In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:listener Demo/Example:search_source_setup_22 --method=searchSourceSetup --execute-order=5
   ```

   Enhanced Search's listener has the order `10`. With a lower number, yours runs first.

2. Fill in the method in `Listener.php`, and remove the `: void` return type that the command gave it, because this method returns a value:

   ```php
   public static function searchSourceSetup(\XF\Container $container, &$source)
   {
       if (\XF::options()->demoExampleSearchEnabled)
       {
           $class = \XF::extendClass(\Demo\Example\Search\Source\DemoEngine::class);
           $source = new $class(new \Demo\Example\Search\Client());

           return false;
       }
   }
   ```

   Returning `false` skips the listeners after yours, so that they can't replace your source.

### Fill the index

A new index is empty, so searches miss older content until the rebuild finishes.

1. In the admin control panel, go to **Setup > Options**, select the group that holds your option, turn the option on and save.

2. [Rebuild the search index](../../../manual/running/system/logs-and-maintenance/rebuild-the-search-index.md), or run this in the board's root directory:

   ```bash
   php cmd.php xf-rebuild:search
   ```

Tell your add-on's users to do the same.

## Check that it worked

1. Search the board for a word from an old thread. The thread is in the results.
2. Create a thread, and search for a word from its title. It's in the results too.
3. Search with a forum, a member and a date selected, to test the filters.
4. As a member who can't view a private forum, search for a word that's only in that forum. The results don't include it.

## Undo the change

Turn off your option. XenForo uses its previous source again, but that index wasn't updated in the meantime, so [rebuild it](../../../manual/running/system/logs-and-maintenance/rebuild-the-search-index.md).

## Related

- [The search system](../../concepts/systems/search.md): how queries and constraints work
- [Map search metadata to Elasticsearch](./map-elasticsearch-metadata.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of `search_source_setup_22`
