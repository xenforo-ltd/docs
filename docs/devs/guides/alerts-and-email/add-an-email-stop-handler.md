---
title: Add an email stop handler
description: Let users stop emails about an add-on's content from the links in those emails with an email stop handler.
type: how-to
covers:
  - extension-point:XF:email-stop-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

XenForo's emails about watched content end with [links that stop them](../../../manual/using/notifications/stop-emails.md), which work without logging in. An email stop handler makes those links work for a [content type](../../concepts/data/content-types.md) of your own. As an add-on developer, add one if your add-on emails members about content they watch. It also lets a member's choice to stop all emails from the board include yours.

## Before you start

- [Notify users watching your content](./notify-watchers.md). The examples continue from that guide: members watch a category, and the table `demo_category_watch` has a row for each, with `email_subscribe` set to `1` if they want emails.
- [Register a content type](../content/register-a-content-type.md) for what members watch. Here that's `demo_category`, for the category and not the item. The category entity, `Demo\Example:Category`, needs a `title` and a `canView()` method.

## Steps

1. Create a class that extends `XF\EmailStop\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\EmailStop;

   use Demo\Example\Entity\Category;
   use XF\EmailStop\AbstractHandler;
   use XF\Entity\User;

   class CategoryHandler extends AbstractHandler
   {
       public function getStopOneText(User $user, $contentId)
       {
           $category = \XF::em()->find(Category::class, $contentId);
           $canView = \XF::asVisitor($user, function () use ($category)
           {
               return $category && $category->canView();
           });

           return $canView
               ? \XF::phrase('stop_notification_emails_from_x', ['title' => $category->title])
               : null;
       }

       public function getStopAllText(User $user)
       {
           return \XF::phrase('demo_example_stop_notification_emails_from_all_categories');
       }

       public function stopOne(User $user, $contentId)
       {
           \XF::db()->update(
               'demo_category_watch',
               ['email_subscribe' => 0],
               'user_id = ? AND category_id = ?',
               [$user->user_id, $contentId]
           );
       }

       public function stopAll(User $user)
       {
           \XF::db()->update(
               'demo_category_watch',
               ['email_subscribe' => 0],
               'user_id = ?',
               $user->user_id
           );
       }
   }
   ```

   - The two `get` methods return the choices that the member sees. `getStopOneText()` returns `null` for a category they can't view, so that its title isn't revealed. That choice is then left out.
   - The two `stop` methods turn off emails for one category or for all of them. Members keep watching, and still get alerts.
   - Always use `$user`, never the current visitor. The person who opens the link may not be logged in.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_stop_notification_emails_from_all_categories`, such as "Stop notification emails from all example categories". The other phrase is XenForo's own.

3. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     email_stop_class 'Demo\Example\EmailStop\CategoryHandler'
   ```

4. Add the links at the end of your [email template](./send-an-email.md), here `demo_example_watched_category_item`:

   ```html
   {{ phrase('demo_example_watched_category_email_html_footer', {
       'category': $category.title,
       'disable_this_link': link('canonical:email-stop/content', $xf.toUser, {'t': 'demo_category', 'id': $category.category_id}),
       'disable_all_link': link('canonical:email-stop/all', $xf.toUser)
   }) }}
   ```

   `t` is the content type and `id` is the content ID. `$xf.toUser` is the recipient, so send the email with `setToUser()`. XenForo adds a key to each link that proves it came from that member's email.

5. [Add the phrase](../templates/add-a-phrase.md) `demo_example_watched_category_email_html_footer`. Its text can be HTML:

   ```html
   <p class="minorText">You watch the category "{category}". You can <a href="{disable_this_link}">disable emails from this category</a> or <a href="{disable_all_link}">disable all emails</a>.</p>
   ```

An email with one of these links also gets the headers that email apps use for their own unsubscribe button, if the board's [email options](../../../manual/reference/options/email.md) allow it. With **Send unsubscribe requests via HTTP**, the default, that button calls your `stopAll()` method, along with every other handler's. An unsubscribe request sent by email doesn't call it.

## Check that it worked

1. Watch two categories with emails on, and have another member add an item to one of them.
2. Log out, then open the first link in the email. The **Stop email notifications** page lists your two choices under **Confirm action**, then one for all emails from the board.
3. Leave the first choice selected, then select **Stop emails**. The page shows "Your email notification selections have been updated."
4. In `demo_category_watch`, `email_subscribe` is `0` for that category and still `1` for the other.

If the page offers only to stop all emails, the `t` value in the link doesn't match the registered content type.

## Undo the change

Remove the footer from the email template first, then delete the `email_stop_class` field at **Development > Execution manipulation > Content types**, the class and the phrases. Links in emails you've already sent then offer only to stop all emails, and that no longer includes yours.

## Related

- [Send an email](./send-an-email.md)
- [Email bounce and unsubscribe handling](../../../manual/concepts/system/email-bounces.md)
