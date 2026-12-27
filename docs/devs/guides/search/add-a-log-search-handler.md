---
title: Add a log search handler
description: Make an add-on's log entries findable in the control panel log search with a log search handler.
type: how-to
covers:
  - extension-point:XF:log-search-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

**Logs > Search logs** in the admin control panel [searches several logs at once](../../../manual/running/system/logs-and-maintenance/search-the-logs.md). If your add-on keeps a log in its own table, add a log search handler to include it. This guide is for add-on developers. If you use XenForo's moderator log or server error log, their entries are already searched.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the log entries. The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:ActionLog`, with the columns `log_id`, `log_date`, `user_id` and `message`, and a `User` relation.
- [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md) that shows one entry. The examples use the admin route `demo-log`, with the format `:int<log_id>/`. Search results open it in an overlay.

## Steps

1. Create `LogSearch/ActionLogHandler.php` in your add-on:

   ```php
   <?php

   namespace Demo\Example\LogSearch;

   use XF\LogSearch\AbstractHandler;
   use XF\Mvc\Entity\Entity;
   use XF\Mvc\Entity\Finder;

   class ActionLogHandler extends AbstractHandler
   {
       protected $searchFields = ['message', 'User.username'];

       protected function getFinderName()
       {
           return 'Demo\Example:ActionLog';
       }

       protected function getFinder()
       {
           if (!$this->finder)
           {
               $this->finder = parent::getFinder();
           }

           return $this->finder;
       }

       protected function getFinderConditions(Finder &$finder)
       {
           $finder->with('User')->order('log_date', 'DESC');
       }

       protected function getDateField()
       {
           return 'log_date';
       }

       protected function getRouteName()
       {
           return 'demo-log';
       }

       protected function getLogUser(Entity $record)
       {
           return $record->User;
       }
   }
   ```

   - `$searchFields` lists the columns to search. The first one is also the result's label. To show something else, override `getLabel()` and return text, or a list of texts.
   - `getFinder()` keeps one finder for the whole search. Without this method, the dates an administrator enters in **Log date between** have no effect on your log in XenForo 2.3.
   - `getFinderConditions()` puts the newest entries first. Otherwise, results are in order of the first search field. The search shows at most five entries from each log.
   - `getLogUser()` returns the member whose name is shown with the entry. Leave it out if your log has none.

2. Register the handler for a [content type](../../concepts/data/content-types.md) of its own, here `demo_action_log`. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_action_log \
     log_search_class 'Demo\Example\LogSearch\ActionLogHandler'
   ```

3. Name the log in the search form and results. [Add a phrase](../templates/add-a-phrase.md) such as "Example logs", here `demo_example_action_logs`, and set it as the content type's plural name:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_action_log \
     phrase_plural demo_example_action_logs
   ```

Any administrator with the **View logs** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) can search your log. If your page requires another permission, override `isSearchable()` to check it, so that the search doesn't show entries to people who can't open the page:

```php
public function isSearchable()
{
    return \XF::visitor()->hasAdminPermission('demoExample');
}
```

A search field can have a pattern, so that it's searched only when the text could match. For example, `'url' => self::NO_SPACES` skips the `url` column when the text has a space in it. Put such fields after the first one.

## Check that it worked

1. Go to **Logs > Search logs**. Your log is in the list of logs, and is selected.
2. Search for a word from one of its entries. The entry appears under your log's name, with its date.
3. Select it. Its page opens in an overlay, a window over the results.

## Undo the change

Go to **Development > Execution manipulation > Content types**. Select each of the content type's fields, select **Delete** and confirm. Then delete the class. Your log entries aren't affected.

## Related

- [Add a control panel search handler](./add-a-control-panel-search-handler.md): for items rather than logs
- [Add a moderator log handler](../moderation/log-moderator-actions.md): use XenForo's moderator log instead of your own
- [Logs](../../../manual/concepts/system/logs.md)
