---
title: Save drafts in your editor
description: Save editor drafts automatically for an add-on's content forms with the draft system.
type: how-to
covers:
  - extension-point:XF:drafts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo saves what a member types as a draft, so that it's still there if they close the page before posting. As an add-on developer, you can turn this on for the forms in your own pages: you give the draft a key, add an action that saves it, and fill in the form from it.

Each member has one draft for each key. Guests don't have drafts. [Save drafts](../../../manual/using/posting/save-drafts.md) shows what members see.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Save a form that members use](../controllers-and-routes/save-a-form.md#save-a-form-that-members-use), with an editor in it. The examples use the form from that guide, which posts an item in a category at `demo-categories/add-item`.
- Check that the option [**Save drafts as messages are being composed**](../../../manual/reference/options/message.md) is on. Without it, no drafts are saved anywhere on the board.

## Steps

### Connect the draft to an entity

Attach the draft to whatever the member is posting in, here the category. In that [entity](../../concepts/data/entities-finders-repositories.md)'s structure, add a relation and a getter:

```php
$structure->relations['DraftItems'] = [
    'entity' => 'XF:Draft',
    'type' => self::TO_MANY,
    'conditions' => [
        ['draft_key', '=', 'demo-category-', '$category_id'],
    ],
    'key' => 'user_id',
];
$structure->getters['draft_item'] = true;
```

```php
public function getDraftItem()
{
    return \XF\Draft::createFromEntity($this, 'DraftItems');
}
```

This makes keys such as `demo-category-5`. A key can have up to 75 characters, and must not be one that XenForo or another add-on uses.

If there's no entity to attach the draft to, choose a fixed key and use `\XF\Draft::createFromKey('demo-item-new')` wherever this guide uses `$category->draft_item`.

### Save the draft

Add an action to the controller for the form's route, here `CategoryController`. The [controller plugin](../controllers-and-routes/use-a-controller-plugin.md) saves the draft, or deletes it if the member asks to or the message is empty:

```php
use XF\ControllerPlugin\DraftPlugin;

public function actionDraft(ParameterBag $params)
{
    $this->assertDraftsEnabled();

    $category = $this->assertViewableRecord(Category::class, $params->category_id);
    if (!$category->canAddItem($error))
    {
        return $this->noPermission($error);
    }

    $extraData = $this->filter([
        'title' => 'str',
        'attachment_hash' => 'str',
    ]);

    $draftPlugin = $this->plugin(DraftPlugin::class);
    $reply = $draftPlugin->actionDraftMessage($category->draft_item, $extraData, 'message', $draftAction);

    if ($draftAction == 'save')
    {
        $draftPlugin->refreshTempAttachments($extraData['attachment_hash']);
    }

    return $reply;
}
```

- The permission checks are the same as in the action that posts the item.
- `$extraData` holds every input you want to keep besides the message. `message` is the name of the editor's input.
- `refreshTempAttachments()` stops XenForo from cleaning up files that were uploaded but not posted yet. Leave it and `attachment_hash` out if your form has no [attachments](./allow-attachments.md).

If your form has no message, call `actionDraftMessageless($category->draft_item, $extraData)` instead.

### Turn on drafts for the form

In the [template](../../../manual/concepts/styles-and-languages/template-syntax.md), add the action's URL to the form as `draft`, and fill in the inputs from the draft:

```html
<xf:form action="{{ link('demo-categories/add-item', $category) }}"
    draft="{{ link('demo-categories/draft', $category) }}"
    ajax="true" class="block">

    <div class="block-container">
        <div class="block-body">
            <xf:textboxrow name="title" value="{$category.draft_item.title}" maxlength="100" label="{{ phrase('title') }}" />
            <xf:editorrow name="message" value="{$category.draft_item.message}"
                attachments="{{ $attachmentData ? $attachmentData.attachments : [] }}"
                label="{{ phrase('message') }}" />
        </div>
        <xf:submitrow icon="save" />
    </div>
</xf:form>
```

With `draft` set, the browser saves the form as the member types, and the editor's toolbar has a **Drafts** button.

A value that the draft doesn't have is `null`, so these lines work whether or not there's a draft.

### Restore the attachments

Pass the draft's hash when you load the attachment data for the form, so that the files uploaded earlier are listed again. `demo_item` here is the content type that your [attachment handler](./allow-attachments.md) is registered for:

```php
$attachmentData = $this->repository(\XF\Repository\AttachmentRepository::class)
    ->getEditorData('demo_item', $category, $category->draft_item->attachment_hash);
```

### Delete the draft after posting

When the item has been saved, after `$creator->save()`, delete the draft, so that the next form starts empty:

```php
$category->draft_item->delete();
```

## Check that it worked

1. As a member, open the form and type a title and a message. Wait a few seconds after you stop typing.
2. Reload the page. The title and the message are still there.
3. Submit the form, and open it again. It's empty.
4. In the editor's toolbar, open the **Drafts** menu. It has entries to save and delete the draft.

If the text isn't there after you reload the page, look for the request to your `draft` action in the browser's developer tools. An error there usually means that a permission check failed.

## Related

- [Let users quote your content](./support-quotes.md): add quotes to the same editor
- [Add an attachment handler](./allow-attachments.md): allow files in your form
- [Message options](../../../manual/reference/options/message.md): how often drafts are saved, and how long they're kept
