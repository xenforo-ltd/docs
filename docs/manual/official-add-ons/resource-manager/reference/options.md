---
title: Resource Manager options
description: The Resource Manager add-on's options, with what each one controls.
type: reference
covers:
  - option:XFRM:xfrmAllowAnonReview
  - option:XFRM:xfrmAllowIcons
  - option:XFRM:xfrmAuthorOtherResourcesCount
  - option:XFRM:xfrmEnableTeams
  - option:XFRM:xfrmFilelessViewFull
  - option:XFRM:xfrmListDefaultOrder
  - option:XFRM:xfrmMinimumReviewLength
  - option:XFRM:xfrmPaidResourceThreadTitleTemplate
  - option:XFRM:xfrmRecentReviewsCount
  - option:XFRM:xfrmRecentUpdatesCount
  - option:XFRM:xfrmRequireDownloadToRate
  - option:XFRM:xfrmResourceCurrencies
  - option:XFRM:xfrmResourceDeleteThreadAction
  - option:XFRM:xfrmResourceExtensions
  - option:XFRM:xfrmResourceMaxFileSize
  - option:XFRM:xfrmResourceMaxFiles
  - option:XFRM:xfrmResourcesPerPage
  - option:XFRM:xfrmReviewRequired
  - option:XFRM:xfrmReviewVoting
  - option:XFRM:xfrmReviewsPerPage
  - option:XFRM:xfrmUpdateMaxLength
  - option:XFRM:xfrmUpdatesPerPage
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The XenForo Resource Manager add-on adds these [options](../../../concepts/board/options.md). Administrators change them in the admin control panel at **Setup > Options > XenForo Resource Manager**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Paid resource thread title template {#xfrmPaidResourceThreadTitleTemplate}

Normally, when threads are automatically created for resources, the thread title is just the resource's name. This option lets you specify a format for paid Resources. Use `{title}` where the resource title should appear.

- **Option ID:** `xfrmPaidResourceThreadTitleTemplate`
- **Type:** Text
- **Default:** `{title} [Paid]`
- **Read more:** [Resource discussion threads](../concepts/discussion-threads.md)

## Require download to rate resources {#xfrmRequireDownloadToRate}

If selected, users may only rate a resource once they have downloaded it.

- **Option ID:** `xfrmRequireDownloadToRate`
- **Type:** On or off
- **Default:** On
- **Read more:** [Rate and review a resource](../using/review-a-resource.md), [Ratings and reviews](../concepts/reviews-and-ratings.md), [Configure how reviews work](../running/configure-reviews.md)

## Require a review when rating resources {#xfrmReviewRequired}

If enabled, users must submit a review when rating a resource.

- **Option ID:** `xfrmReviewRequired`
- **Type:** On or off
- **Default:** On
- **Read more:** [Ratings and reviews](../concepts/reviews-and-ratings.md), [Configure how reviews work](../running/configure-reviews.md)

## Minimum resource review length {#xfrmMinimumReviewLength}

If a review is entered, it will not be accepted unless it is at least this long. If a review is not required, this setting will be ignored if no review is entered.

- **Option ID:** `xfrmMinimumReviewLength`
- **Type:** A whole number, 0 or more, in characters
- **Default:** 0 characters
- **Read more:** [Rate and review a resource](../using/review-a-resource.md), [Configure how reviews work](../running/configure-reviews.md)

## Allow anonymous resource reviews {#xfrmAllowAnonReview}

If enabled, users can choose to make their reviews anonymous. Staff will still be able to see who made the review, but end users will not.

- **Option ID:** `xfrmAllowAnonReview`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Ratings and reviews](../concepts/reviews-and-ratings.md), [Configure how reviews work](../running/configure-reviews.md)

## Allow review voting {#xfrmReviewVoting}

This controls whether visitors can vote on whether a resource review is helpful. This can allow more helpful reviews to become more visible. If enabled, you may choose to limit voting to positive responses only (upvotes). Resource authors will not be able to vote on reviews for their own resources.

- **Option ID:** `xfrmReviewVoting`
- **Type:** One of: Yes, upvoting and downvoting; Yes, upvoting only; No
- **Default:** Yes, upvoting and downvoting
- **Read more:** [Vote a review helpful or unhelpful](../using/vote-on-reviews.md), [Ratings and reviews](../concepts/reviews-and-ratings.md), [Configure how reviews work](../running/configure-reviews.md)

## Allow resource icons {#xfrmAllowIcons}

If enabled, resource authors will have the option of specifying a small (96x96) icon. This icon will be displayed in resource lists and when viewing a resource.

- **Option ID:** `xfrmAllowIcons`
- **Type:** On or off
- **Default:** On
- **Read more:** [Set a resource icon](../publishing/set-a-resource-icon.md)

## Limit viewing of fileless resources without download permissions {#xfrmFilelessViewFull}

If selected, users that cannot download resources will only see this number of characters from the descriptions of resources without a file.

- **Option ID:** `xfrmFilelessViewFull`
- **Type:** On or off, with a whole number, 1 or more, in characters
- **Default:** On; 250 characters
- **Read more:** [View a resource page](../using/view-a-resource.md)

## Resource deletion thread action {#xfrmResourceDeleteThreadAction}

When a resource is deleted, take this action with any automatically created thread.

- **Option ID:** `xfrmResourceDeleteThreadAction`
- **Type:** Several settings
- **Default:** see below
- **Read more:** [Delete your resource](../publishing/delete-a-resource.md), [Create discussion threads automatically](../running/create-discussion-threads-automatically.md), [Resource discussion threads](../concepts/discussion-threads.md)

The default is:

- Close thread
- Update thread title on resource deletion: On
- Update thread title on resource deletion: `{title} [Deleted]`
- Automatically post in the resource thread on resource deletion: On

## Default resource list order {#xfrmListDefaultOrder}

When viewing the resource index or category overview pages, this will be the default order for resources.

- **Option ID:** `xfrmListDefaultOrder`
- **Type:** One of: Last update; Submission date; Rating; Downloads; Title
- **Default:** Last update
- **Read more:** [Filter and sort the resource list](../using/filter-and-sort-resources.md)

## Maximum resource file size (KB) {#xfrmResourceMaxFileSize}

Provide the maximum resource file size in kilobytes (KB). Resources over this size will be rejected.

- **Option ID:** `xfrmResourceMaxFileSize`
- **Type:** A whole number, 0 or more, in KB
- **Default:** 2048 KB
- **Read more:** [Control which files can be uploaded](../running/control-file-uploads.md), [Add a resource](../publishing/add-a-resource.md)

## Maximum number of resource files {#xfrmResourceMaxFiles}

This is the maximum number of files that can be attached per resource version.

- **Option ID:** `xfrmResourceMaxFiles`
- **Type:** A whole number, 1 or more
- **Default:** 5
- **Read more:** [Control which files can be uploaded](../running/control-file-uploads.md), [Add a resource](../publishing/add-a-resource.md)

## Allowed resource file extensions {#xfrmResourceExtensions}

List the file extensions that are allowed to be uploaded. Use spaces or line break between extensions.

- **Option ID:** `xfrmResourceExtensions`
- **Type:** Text, on several lines
- **Default:** `zip`, `txt`, `pdf`, `png`, `jpg`, `jpeg`, `jpe`, `gif`, `psd`, `tif`, `webp`
- **Read more:** [Resource types](../concepts/resource-types.md), [Control which files can be uploaded](../running/control-file-uploads.md)

## Maximum resource update/description length {#xfrmUpdateMaxLength}

The maximum number of characters that can be in a resource update or description. This includes BB code. Setting this value too large or disabling it entirely may cause performance issues and is not recommended.

- **Option ID:** `xfrmUpdateMaxLength`
- **Type:** A whole number, 0 or more, in characters
- **Default:** 50000 characters
- **Read more:** [Post a resource update](../publishing/post-an-update.md)

## Resources per page {#xfrmResourcesPerPage}

The number of resources that will be listed per page, including on the resource and category overview pages.

- **Option ID:** `xfrmResourcesPerPage`
- **Type:** A whole number, 1 or more
- **Default:** 20
- **Read more:** [Browse resources](../using/browse-resources.md)

## Reviews per page {#xfrmReviewsPerPage}

- **Option ID:** `xfrmReviewsPerPage`
- **Type:** A whole number, 1 or more
- **Default:** 20
- **Read more:** [Read, sort and filter reviews](../using/read-reviews.md)

## Resource updates per page {#xfrmUpdatesPerPage}

- **Option ID:** `xfrmUpdatesPerPage`
- **Type:** A whole number, 1 or more
- **Default:** 10
- **Read more:** [Read updates and version history](../using/read-updates-and-versions.md)

## Author's other resources count {#xfrmAuthorOtherResourcesCount}

The maximum number of other resources to display from a resource's author. Use 0 to disable this block.

- **Option ID:** `xfrmAuthorOtherResourcesCount`
- **Type:** A whole number, 0 or more
- **Default:** 5
- **Read more:** [View your resources or another author's](../using/view-an-authors-resources.md)

## Recent resource updates count {#xfrmRecentUpdatesCount}

The maximum number of recent updates to display on the main resource view page. Use 0 to disable this block.

- **Option ID:** `xfrmRecentUpdatesCount`
- **Type:** A whole number, 0 or more
- **Default:** 3

## Recent resource reviews count {#xfrmRecentReviewsCount}

The maximum number of recent reviews to display on the main resource view page. Use 0 to disable this block.

- **Option ID:** `xfrmRecentReviewsCount`
- **Type:** A whole number, 0 or more
- **Default:** 10

## Available resource currencies {#xfrmResourceCurrencies}

Controls the currencies that users can select to apply to their resources. Add one currency per line. Each currency can only be 3 characters (USD, GBP, etc). A symbol will be used to display the currency if possible.

- **Option ID:** `xfrmResourceCurrencies`
- **Type:** Text, on several lines
- **Default:** `usd`, `cad`, `aud`, `gbp`, `eur`
- **Read more:** [Paid resources](../concepts/paid-resources.md), [Sell a resource through another site](../publishing/sell-a-resource.md)

## Enable resource teams {#xfrmEnableTeams}

If enabled, resource owners will be able to add up to 10 other users as team members for each resource. Team members will be able to take actions against a resource as if it were their own, with the exception of deletions which may only be performed by the owner.

- **Option ID:** `xfrmEnableTeams`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Leave a resource team](../publishing/leave-a-resource-team.md), [Add or remove resource team members](../publishing/manage-a-resource-team.md), [Resource teams](../concepts/resource-teams.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Configure how reviews work](../running/configure-reviews.md)
- [Ratings and reviews](../concepts/reviews-and-ratings.md)
- [Control which files can be uploaded](../running/control-file-uploads.md)
- [Rate and review a resource](../using/review-a-resource.md)
- [Add a resource](../publishing/add-a-resource.md)
- [Options](../../../concepts/board/options.md)
- [Change an option](../../../running/system/admin-control-panel/change-an-option.md)
- [Resource Manager reference](./index.md)
