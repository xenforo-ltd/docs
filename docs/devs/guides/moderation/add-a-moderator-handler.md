---
title: Add a content moderator handler
description: Let administrators appoint moderators for an add-on's containers, as they do for nodes, with a moderator handler.
type: how-to
covers:
  - extension-point:XF:moderator-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A content moderator is a [moderator](../../../manual/moderating/concepts/moderators.md) of one part of the board, such as [one forum](../../../manual/running/members/staff/add-a-forum-moderator.md). As an add-on developer, add a moderator [handler](../../concepts/data/content-types.md) when your content is organized in containers, such as categories, and administrators may want different moderators for each one.

The handler adds your containers to the choices when an administrator adds a moderator. The moderator's permissions are stored for that container, so your add-on must already support per-content permissions.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Build a category tree](../content/build-a-category-tree.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Category` and its repository, with the [content type](../../concepts/data/content-types.md) `demo_category`.
- [Add per-content permissions](../options-and-permissions/add-content-permissions.md) for the categories. Without them, the permissions you give a moderator apply to the whole board.
- To check the result, you need the **Manage users and moderators** admin permission.

## Steps

1. [Add a permission interface group](../options-and-permissions/add-a-permission-interface-group.md) with **This interface group contains moderator permissions** selected. Then [add your moderator permissions](../options-and-permissions/add-a-permission.md) to it as flags, such as `editAny` and `deleteAny`. Only flags in a group like this appear on the form for adding a moderator.

2. Create the handler:

   ```php
   <?php

   namespace Demo\Example\Moderator;

   use Demo\Example\Entity\Category;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Moderator\AbstractModerator;

   class CategoryModerator extends AbstractModerator
   {
       public function getAddModeratorOption($selectedContentId, $contentType)
       {
           $repo = \XF::repository(CategoryRepository::class);

           return [
               'label' => \XF::phrase('demo_example_category_moderator') . ':',
               'name' => "type_id[$contentType]",
               'value' => $selectedContentId,
               'choices' => $repo->getCategoryOptionsData(false),
           ];
       }

       public function getContentTitles(array $ids)
       {
           $categories = \XF::em()->findByIds(Category::class, array_unique($ids));

           $titles = [];
           foreach ($ids AS $key => $id)
           {
               if (isset($categories[$id]))
               {
                   $titles[$key] = \XF::phrase('demo_example_category')
                       . ' - ' . $categories[$id]->title;
               }
           }

           return $titles;
       }
   }
   ```

   The first method describes the option on the form for adding a moderator. The second gives the title of each category in the list of moderators, with the same keys as `$ids`.

3. [Add the phrases](../templates/add-a-phrase.md) `demo_example_category_moderator`, such as "Example category moderator", and `demo_example_category`, such as "Example category".

4. Register the handler for the category's content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     moderator_handler_class 'Demo\Example\Moderator\CategoryModerator'
   ```

5. Wherever your code checks a moderator permission, check it for the category:

   ```php
   \XF::visitor()->hasContentPermission('demo_category', $this->category_id, 'editAny');
   ```

6. Remove a category's moderators when the category is deleted. Otherwise they stay in the list without a title, and keep their moderator status. In the category entity, add this to `_postDelete()`:

   ```php
   $moderators = $this->finder(\XF\Finder\ModeratorContentFinder::class)
       ->where([
           'content_type' => 'demo_category',
           'content_id' => $this->category_id,
       ])
       ->fetch();

   foreach ($moderators AS $moderator)
   {
       $moderator->delete();
   }
   ```

## Check that it worked

1. Go to **Groups & permissions > Staff > Moderators**, then select **Add moderator**.
2. Enter a member's name, select your type of moderator, choose a category and select **Add moderator...**. Your permissions are listed under your interface group's heading.
3. Select a permission, such as `editAny`, and select **Save**. The member is listed under **Content moderators** with the category's title.
4. As that member, open an item in the category, then one in an unrelated category. You can edit only the first. Permissions also apply to the category's child categories.

## Undo the change

Delete your content moderators first, at **Groups & permissions > Staff > Moderators**. Without the handler, the **Moderators** page doesn't list them, but they keep their moderator status. Then delete the `moderator_handler_class` field at **Development > Execution manipulation > Content types**, the phrases and the class.

The same applies when your add-on is uninstalled. In the uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), delete the moderators as step 6 does, without the `content_id` condition and with `\XF::finder()` in place of `$this->finder()`. Do it before you drop the category table, because XenForo reads your categories again as it updates each moderator's permissions. [`uninstallContentTypeData()`](./index.md#data-left-after-an-uninstall) isn't enough by itself: it deletes the records that link moderators to categories, but not their moderator status.

## Related

- [Add per-content permissions](../options-and-permissions/add-content-permissions.md)
- [Permissions from code](../../concepts/systems/permissions.md): how permissions pass from a category to its children
- [Edit or remove a moderator](../../../manual/running/members/staff/edit-or-remove-a-moderator.md): how administrators manage the moderators they add
