---
title: Save a resource draft
description: Keep unfinished resource text and check how it looks before posting.
type: how-to
covers:
  - feature:XFRM:save-resource-draft
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When you [add a resource](./add-a-resource.md) or [post an update](./post-an-update.md) to one in [XenForo Resource Manager](../index.md), XenForo keeps a draft of what you've written. You can close the page and finish later, on any device where you're logged in. You can also preview the text before you post it. You need nothing beyond the [permission](../../../concepts/groups-and-permissions/permissions.md) to add the resource or post the update, unless an administrator has turned drafts off for the board.

## Before you start

By default, XenForo keeps a draft for at least 24 hours after its last change, then deletes it. If you need longer, keep a copy of your text elsewhere.

## Steps

### Save a draft

XenForo saves a draft a few seconds after you stop typing in the description or update message, and checks the rest of the form every 60 seconds by default. It saves nothing until the description or update message has some text.

To save one yourself:

1. In the toolbar above your text, select **Drafts** (the floppy disk icon). If you can't see it, select **More options...** (the three vertical dots) at the right end of the toolbar first.
2. Select **Save draft**. If anything has changed since the last save, a green dot appears briefly on the **Drafts** icon.

What the draft keeps depends on the form:

| Form | In the draft | Not in the draft |
| --- | --- | --- |
| **Add resource** | Everything, including files you've uploaded | The icon |
| **Update resource** | The update's title, message and images | The version number, files, links and price of a new version |

There are no drafts when you [edit a resource](./edit-a-resource.md) that you've already added, so select **Save** before you leave that page.

### Carry on with a draft

- **A new resource:** go to the same [category](../concepts/categories.md) and select **Add resource**. The form is filled in for you. You have one draft in each category.
- **An update:** open the resource and select **Post an update**. You have one draft for each resource.

### Preview your text

1. Fill in the required fields. For a new resource, that includes the title, the tag line and the file, link or price. For an update, it's the title and message. If anything is missing, you see an error instead of the preview.
2. Select **Preview**, the icon at the right end of the editor's toolbar. The description or message appears as others will see it.
3. Select **Preview** again to go back to writing.

### Delete a draft

Posting the resource or update deletes its draft. To delete one without posting, select **Drafts**, then **Delete draft**, and leave the page without typing anything else. You can't get a deleted draft back.

## Check that it worked

Reload the page, then open the form again, as in [Carry on with a draft](#carry-on-with-a-draft). A saved draft fills in the form, and a deleted one doesn't.

## Related

- [Save and restore drafts](../../../using/posting/save-drafts.md): drafts of threads, replies and direct messages
- [Release a new version](./release-a-new-version.md)
- [Message options](../../../reference/options/message.md): for administrators, the setting that controls drafts
