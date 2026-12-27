---
title: Add an attachment handler
description: Let members attach files to your add-on's content, and decide who can upload them, who can see them, and the limits.
type: how-to
covers:
  - extension-point:XF:attachment-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An [attachment](../../../manual/concepts/system/attachments-and-file-storage.md) is a file that a member uploads with their content. As an add-on developer, add an attachment handler so that members can attach files to your content as they do to posts. XenForo uploads, stores and serves the files. The handler decides who can upload and see them, and which limits apply. For a single file that isn't part of a message, such as a cover image, [handle the upload yourself](../files-and-http/handle-file-uploads.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the primary key `item_id`, the text in `message` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The [entity](../../concepts/data/entities-finders-repositories.md) has `canView()` and `canEdit()` methods and a `User` relation to the author.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the forms that post and edit an item, with the message in an `<xf:editorrow>`.
- [Add a permission](../options-and-permissions/add-a-permission.md) for uploading, here `uploadAttachment` in the permission group `demoExample`.

## Steps

An upload happens before the form is saved. XenForo keeps each file under a temporary hash, and your code links the files to the item when it saves the item.

### Prepare the entity

1. Add a column that counts attachments, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('attach_count', 'smallint', 5)->setDefault(0);
   });
   ```

2. Add the column and a relation to the entity's `getStructure()` method:

   ```php
   $structure->columns['attach_count'] = [
       'type' => self::UINT,
       'max' => 65535,
       'forced' => true,
       'default' => 0,
   ];
   $structure->relations['Attachments'] = [
       'entity' => 'XF:Attachment',
       'type' => self::TO_MANY,
       'conditions' => [
           ['content_type', '=', 'demo_item'],
           ['content_id', '=', '$item_id'],
       ],
       'with' => 'Data',
       'order' => 'attach_date',
   ];
   ```

3. Add a permission check to the entity, and code that deletes the files when an item is deleted. If the entity already has a `_postDelete()` method, add the code to it:

   ```php
   public function canUploadAttachments()
   {
       $visitor = \XF::visitor();

       return $visitor->user_id && $visitor->hasPermission('demoExample', 'uploadAttachment');
   }

   protected function _postDelete()
   {
       $this->repository(\XF\Repository\AttachmentRepository::class)
           ->fastDeleteContentAttachments('demo_item', $this->item_id);
   }
   ```

### Create the handler

1. Create a class that extends `XF\Attachment\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Attachment;

   use Demo\Example\Entity\Item;
   use XF\Attachment\AbstractHandler;
   use XF\Entity\Attachment;
   use XF\Mvc\Entity\Entity;
   use XF\Repository\AttachmentRepository;

   class ItemHandler extends AbstractHandler
   {
       public function canView(Attachment $attachment, Entity $container, &$error = null)
       {
           return $container->canView($error);
       }

       public function canManageAttachments(array $context, &$error = null)
       {
           $itemId = $this->getContainerIdFromContext($context);

           $item = $itemId
               ? \XF::em()->find(Item::class, $itemId)
               : \XF::em()->create(Item::class);

           if (!$item || !$item->canUploadAttachments())
           {
               return false;
           }

           return $itemId ? ($item->canView() && $item->canEdit()) : true;
       }

       public function onAttachmentDelete(Attachment $attachment, ?Entity $container = null)
       {
           if ($container)
           {
               $container->attach_count--;
               $container->save();
           }
       }

       public function getConstraints(array $context)
       {
           return \XF::repository(AttachmentRepository::class)->getDefaultAttachmentConstraints();
       }

       public function getContainerIdFromContext(array $context)
       {
           return isset($context['item_id']) ? intval($context['item_id']) : null;
       }

       public function getContext(?Entity $entity = null, array $extraContext = [])
       {
           if ($entity instanceof Item)
           {
               $extraContext['item_id'] = $entity->item_id;
           }

           return $extraContext;
       }
   }
   ```

   The context is a short list of IDs that travels with each upload, and says what the file is for. It's empty for an item that doesn't exist yet. It comes from the browser, so `canManageAttachments()` must load the item and check it. If who can add an item depends on a category, put the category's ID in the context and check that too.

   `getConstraints()` here returns the board's own [attachment limits](../../../manual/running/forums-and-content/attachments/set-attachment-limits.md). To use others, change the `extensions`, `size` (in bytes), `width`, `height` or `count` in the array it returns.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     attachment_handler_class 'Demo\Example\Attachment\ItemHandler'
   ```

### Add uploads to the form

1. In the controller action that shows the form, get the data the uploader needs and pass it to the [template](../../concepts/systems/templates.md) as `attachmentData`. This is for `ItemController::actionEdit()`:

   ```php
   $attachmentData = null;

   if ($item->canUploadAttachments())
   {
       $attachmentData = $this->repository(\XF\Repository\AttachmentRepository::class)
           ->getEditorData('demo_item', $item);
   }
   ```

   In the action that posts a new item, start with `$item = $this->em()->create(Item::class);` and pass `null` to `getEditorData()` in place of `$item`.

2. In the templates of both forms, add the `attachment-manager` handler to the form, give the editor the attachments, and add the upload button. This is the form that edits an item:

   ```html
   <xf:form action="{{ link('demo-items/edit', $item) }}" class="block"
       ajax="true" data-xf-init="attachment-manager">

       <xf:textboxrow name="title" value="{$item}" label="{{ phrase('title') }}" />
       <xf:editorrow name="message" value="{$item.message}"
           attachments="{{ $attachmentData ? $attachmentData.attachments : [] }}"
           label="{{ phrase('message') }}" />

       <xf:if is="$attachmentData">
           <xf:formrow>
               <xf:macro id="helper_attach_upload::upload_block" arg-attachmentData="{$attachmentData}" />
           </xf:formrow>
       </xf:if>

       <xf:submitrow icon="save" />
   </xf:form>
   ```

3. In both actions, link the uploaded files to the item once it's saved, before the redirect:

   ```php
   $hash = $this->filter('attachment_hash', 'str');

   if ($hash && $item->canUploadAttachments())
   {
       $associated = $this->service(\XF\Service\Attachment\PreparerService::class)
           ->associateAttachmentsWithContent($hash, 'demo_item', $item->item_id);

       if ($associated)
       {
           $item->fastUpdate('attach_count', $item->attach_count + $associated);
       }
   }
   ```

   XenForo deletes uploads that are never linked to an item.

### Show the attachments

1. In the template that shows the item, list the files:

   ```html
   <xf:if is="$item.attach_count">
       <xf:css src="attachments.less" />
       <ul class="attachmentList">
           <xf:foreach loop="$item.Attachments" value="$attachment">
               <xf:macro id="attachment_macros::attachment_list_item"
                   arg-attachment="{$attachment}"
                   arg-canView="{{ true }}" />
           </xf:foreach>
       </ul>
   </xf:if>
   ```

2. Members can also insert an attachment into the text. To show it there, implement `XF\BbCode\RenderableContentInterface` on the entity:

   ```php
   public function getBbCodeRenderOptions($context, $type)
   {
       return [
           'entity' => $this,
           'user' => $this->User,
           'attachments' => $this->attach_count ? $this->Attachments : [],
           'viewAttachments' => true,
       ];
   }
   ```

   Then pass the item when you render the message:

   ```html
   {{ bb_code($item.message, 'demo_item', $item) }}
   ```

When a page shows several items, call `addAttachmentsToContent($items, 'demo_item')` on the attachment repository in the controller. It loads all their attachments in one query.

## Check that it worked

1. As a member with the permission, open your form, select **Attach files** and choose an image. It appears under the editor.
2. Save the form. The image is listed on the item's page, and opens when you select it.
3. Edit the item and delete the image. It's gone from the item's page.

## Undo the change

Remove the upload and attachment list code from your templates, controller and entity. Then delete the `attachment_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the `attach_count` column. The uploaded files stay attached to your content type until you [remove your content type's data](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled).

## Related

- [Let users quote your content](./support-quotes.md) and [Save drafts in your editor](./save-drafts.md): other features for the same form
- [Set attachment limits](../../../manual/running/forums-and-content/attachments/set-attachment-limits.md): what administrators can change
- [Create a service](../data/create-a-service.md): keep the code that saves an item in one place
