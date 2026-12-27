---
title: Add a report handler
description: Let users report an add-on's content to moderators with a report handler.
type: how-to
covers:
  - extension-point:XF:report-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A report tells [moderators](../../../manual/moderating/concepts/moderators.md) that a piece of content may break the rules. As an add-on developer, add a report [handler](../../concepts/data/content-types.md) when members can post content through your add-on, so that it can be [reported](../../../manual/using/posting/report-content.md) like a post, and handled in the same [list of reports](../../../manual/moderating/reports/index.md).

The handler copies the details of the content into the report and decides which moderators can see it. XenForo provides the form, the report's page and the notifications.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register](../content/register-a-content-type.md) its [content type](../../concepts/data/content-types.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type `demo_item`. It has the columns `item_id`, `title`, `message` and `user_id`, and a `User` relation.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows an item. The examples use the route `demo-items`.
- [Add the permissions](../options-and-permissions/add-a-permission.md) that your moderators need. The examples use `view`, `editAny` and `deleteAny` in the permission group `demoExample`.

## Steps

1. Create the handler:

   ```php
   <?php

   namespace Demo\Example\Report;

   use XF\Entity\Report;
   use XF\Mvc\Entity\Entity;
   use XF\Report\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       protected function canViewContent(Report $report)
       {
           return \XF::visitor()->hasPermission('demoExample', 'view');
       }

       protected function canActionContent(Report $report)
       {
           $visitor = \XF::visitor();

           return $visitor->hasPermission('demoExample', 'editAny')
               || $visitor->hasPermission('demoExample', 'deleteAny');
       }

       public function setupReportEntityContent(Report $report, Entity $content)
       {
           $report->content_user_id = $content->user_id;
           $report->content_info = [
               'item_id' => $content->item_id,
               'title' => $content->title,
               'message' => $content->message,
           ];
       }

       public function getContentTitle(Report $report)
       {
           return $report->content_info['title'];
       }

       public function getContentMessage(Report $report)
       {
           return $report->content_info['message'];
       }

       public function getContentLink(Report $report)
       {
           return \XF::app()->router('public')->buildLink(
               'canonical:demo-items',
               $report->content_info
           );
       }
   }
   ```

   A moderator sees a report only if `canViewContent()` and `canActionContent()` both return `true`. Both do by default, which would show every report to every moderator.

   Read everything from `content_info`, not from the content itself, because a report outlives content that's deleted. If your permissions vary by category, store the category's ID there too, so that the two checks can use it.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     report_handler_class 'Demo\Example\Report\ItemHandler'
   ```

3. [Add a public template](../templates/add-a-template.md) that shows the reported content on the report's page. Its name must be `report_content_` followed by your content type, here `report_content_demo_item`:

   ```html
   <div class="block-row block-row--separated">
       {{ bb_code($report.content_info.message, 'demo_item', $content ?: $report.User) }}
   </div>
   ```

   `$content` is the entity, or `null` if it has been deleted.

4. Add a check to your entity. This one allows members who have the **Report content** permission:

   ```php
   public function canReport(&$error = null)
   {
       return \XF::visitor()->canReport($error);
   }
   ```

5. Add an action to your public controller, here `ItemController`, which passes the request to XenForo's report [plugin](../controllers-and-routes/use-a-controller-plugin.md):

   ```php
   public function actionReport(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);
       if (!$item->canReport($error))
       {
           return $this->noPermission($error);
       }

       return $this->plugin(\XF\ControllerPlugin\ReportPlugin::class)->actionReport(
           'demo_item',
           $item,
           $this->buildLink('demo-items/report', $item),
           $this->buildLink('demo-items', $item)
       );
   }
   ```

   The two links are where the form is submitted, and where the member goes afterwards.

6. In the template that shows an item, add the link that opens the form:

   ```html
   <xf:if is="$item.canReport()">
       <a href="{{ link('demo-items/report', $item) }}" data-xf-click="overlay">{{ phrase('report_verb') }}</a>
   </xf:if>
   ```

If an administrator [sends reports into a forum](../../../manual/moderating/reports/reports-in-a-forum.md), XenForo starts a thread instead of creating a report. It uses the handler's title, message and link in the thread, so you don't need any more code for it.

## Check that it worked

1. As a member, open an item and select **Report**. Enter a reason and select **Report** again. The message "Thank you for reporting this content." appears.
2. As a moderator who has the permissions that your handler checks, [open the reports](../../../manual/moderating/reports/review-reports.md). The item is listed, and its report shows your template and a **Go to content** button.
3. As a moderator who doesn't have the permissions, open the reports again. The item isn't listed.

## Undo the change

Remove the link and the controller action first, because reporting a content type without a handler causes an error. Then delete the `report_handler_class` field at **Development > Execution manipulation > Content types**, the template and the class.

Reports that members already made stay in the database, but nobody can see them without the handler. [Remove them when your add-on is uninstalled](./index.md#data-left-after-an-uninstall).

## Related

- [Add an approval queue handler](./add-an-approval-queue-handler.md): check content before it's published, rather than after a report
- [Add a warning handler](./add-warnings.md): let a moderator warn the author of reported content
- [Content types and content type handlers](../../concepts/data/content-types.md)
