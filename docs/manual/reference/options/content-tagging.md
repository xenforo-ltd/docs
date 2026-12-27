---
title: Content tagging options
description: The options under Setup > Options > Content tagging, with what each one controls.
type: reference
covers:
  - option:XF:enableTagging
  - option:XF:maxContentTags
  - option:XF:maxContentTagsPerUser
  - option:XF:tagCloud
  - option:XF:tagCloudMinUses
  - option:XF:tagLength
  - option:XF:tagValidation
replaces: []
verified: ""
sidebar_position: 8
---

These [options](../../concepts/board/options.md) are in the **Content tagging** group. Administrators change them in the admin control panel at **Setup > Options > Content tagging**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable content tagging {#enableTagging}

Tagging is a system that allows keywords to be applied to content to aid searching and content browsing.

- **Option ID:** `enableTagging`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Add a tag handler](../../../devs/guides/content/add-tags.md), [Browse and search tags](../../using/finding-content/browse-tags.md), [Add, edit or delete tags](../../running/forums-and-content/threads/manage-tags.md)

## Max content tags {#maxContentTags}

This controls the maximum number of tags that can be applied to a piece of content. Use 0 to disable this limit.

- **Option ID:** `maxContentTags`
- **Type:** A whole number, 0 or more
- **Default:** 20
- **Read more:** [Tag a thread](../../using/posting/tag-a-thread.md), [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

## Max content tags per user {#maxContentTagsPerUser}

Beyond controlling the maximum number of tags on a piece of content, you can limit the number of tags each user may apply to prevent a single user from abusing the system. Use 0 to disable this limit.

- **Option ID:** `maxContentTagsPerUser`
- **Type:** A whole number, 0 or more
- **Default:** 10
- **Read more:** [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

## Tag length limit {#tagLength}

This controls the minimum and maximum length of tags. Use 0 to disable a limit. Tags may never be longer than 100 characters. These limits only apply when a tag is created. Existing tags may always be used.

- **Option ID:** `tagLength`
- **Type:** Its own control, saved as several values
- **Default:** `min`: `3`; `max`: `50`
- **Read more:** [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

## Tag validation {#tagValidation}

- **Option ID:** `tagValidation`
- **Type:** Its own control, saved as several values
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

## Enable tag cloud with up to X tags: {#tagCloud}

If enabled, a tag cloud showing the most popular tags will be shown on the tag search page.

- **Option ID:** `tagCloud`
- **Type:** On or off, with a whole number, 1 or more
- **Default:** On; 100
- **Read more:** [Browse and search tags](../../using/finding-content/browse-tags.md), [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

## Minimum tag cloud uses {#tagCloudMinUses}

Tags will not be shown in the tag cloud unless they have been used at least this many times.

- **Option ID:** `tagCloudMinUses`
- **Type:** A whole number, 1 or more
- **Default:** 1
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)
- [Tag a thread](../../using/posting/tag-a-thread.md)
- [Browse and search tags](../../using/finding-content/browse-tags.md)
- [Add, edit or delete tags](../../running/forums-and-content/threads/manage-tags.md)
- [Tag a media item](../../official-add-ons/media-gallery/posting/tag-media.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
