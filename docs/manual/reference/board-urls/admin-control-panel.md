---
title: Admin control panel URLs
description: The URLs of admin control panel pages.
type: reference
covers:
  - route:XF:admin:appearance
  - route:XF:admin:assets
  - route:XF:admin:button-manager/dropdown
  - route:XF:admin:communication
  - route:XF:admin:content
  - route:XF:admin:force-agreement
  - route:XF:admin:groups-permissions
  - route:XF:admin:misc
  - route:XF:admin:setup
  - route:XF:admin:tools/file-check
  - route:XF:admin:warnings/actions
  - route:XFMG:admin:media-gallery
  - route:XFMG:admin:media-gallery/batch-update
  - route:XFRM:admin:resource-manager
  - route:XFRM:admin:resource-manager/prefixes/group
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

This list has every route of the admin control panel, by menu, for administrators who link to one of its pages. It includes the routes the official add-ons add, and a few that only answer requests from XenForo's own pages. [Development routes](../../../devs/reference/routes.md) lists those of the **Development** menu. The URLs start from the folder XenForo is installed in. Replace each part in angle brackets with the value it names, such as the ID of an item. To open the form for one item, add an action after it, such as `admin.php?cron/<entry_id>/edit`. Without one, most of these URLs lead to the list of items.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Add-ons

| Route | URL | Read more |
| --- | --- | --- |
| `add-ons` | `admin.php?add-ons/<addon_id_url>/` | [Install an add-on](../../running/system/add-ons/install-an-add-on.md) |

## Appearance

| Route | URL | Read more |
| --- | --- | --- |
| `appearance` | `admin.php?appearance/` | |
| `languages` | `admin.php?languages/<title>.<language_id>/` | [Create a language](../../running/appearance/languages/create-a-language.md) |
| `phrases` | `admin.php?phrases/<title>.<phrase_id>/` | [Customize a phrase](../../running/appearance/languages/customize-a-phrase.md) |
| `style-properties` | `admin.php?style-properties/<property_name>.<property_id>/` | [Customize style properties](../../running/appearance/styles/customize-style-properties.md) |
| `style-properties/groups` | `admin.php?style-properties/groups/<group_name>.<property_group_id>/` | |
| `styles` | `admin.php?styles/<title>.<style_id>/` | [Create a style](../../running/appearance/styles/create-a-style.md) |
| `template-modifications` | `admin.php?template-modifications/<modification_id>/` | [Create a template modification](../../running/appearance/styles/templates/create-a-template-modification.md) |
| `templates` | `admin.php?templates/<title>.<template_id>/` | [Edit a template](../../running/appearance/styles/templates/edit-a-template.md) |
| `widgets` | `admin.php?widgets/<title>.<widget_id>/` | [Set up a widget](../../running/appearance/navigation-and-widgets/set-up-a-widget.md) |

## Communication

| Route | URL | Read more |
| --- | --- | --- |
| `activity-summary` | `admin.php?activity-summary/<title>.<section_id>/` | [Set up the activity summary email](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) |
| `communication` | `admin.php?communication/` | |
| `force-agreement` | `admin.php?force-agreement/` | |
| `help-pages` | `admin.php?help-pages/<page_id>/` | [Create a help page](../../running/system/board-settings/create-a-help-page.md) |
| `notices` | `admin.php?notices/<title>.<notice_id>/` | [Create a notice](../../running/communication-and-seo/communication/create-a-notice.md) |

## Content

| Route | URL | Read more |
| --- | --- | --- |
| `attachments` | `admin.php?attachments/<filename>.<attachment_id>/` | [Find and delete attachments](../../running/forums-and-content/attachments/find-and-delete-attachments.md) |
| `bb-code-media-sites` | `admin.php?bb-code-media-sites/<media_site_id>/` | [Add a BB code media site](../../running/forums-and-content/posting/add-a-media-site.md) |
| `bb-codes` | `admin.php?bb-codes/<bb_code_id>/` | [Create a custom BB code](../../running/forums-and-content/posting/create-a-custom-bb-code.md) |
| `button-manager` | `admin.php?button-manager/` | [Customize the editor toolbar](../../running/forums-and-content/posting/customize-the-editor-toolbar.md) |
| `button-manager/dropdown` | `admin.php?button-manager/dropdown/<cmd>/` | |
| `content` | `admin.php?content/` | |
| `reactions` | `admin.php?reactions/<title>.<reaction_id>/` | [Create a reaction](../../running/forums-and-content/posting/create-a-reaction.md) |
| `smilie-categories` | `admin.php?smilie-categories/<smilie_category_id>/` | [Create a smilie category](../../running/forums-and-content/posting/create-a-smilie-category.md) |
| `smilies` | `admin.php?smilies/<title>.<smilie_id>/` | [Add a smilie](../../running/forums-and-content/posting/add-a-smilie.md) |
| `tags` | `admin.php?tags/<tag>.<tag_id>/` | [Add, edit or delete tags](../../running/forums-and-content/threads/manage-tags.md) |

## Forums

| Route | URL | Read more |
| --- | --- | --- |
| `categories` | `admin.php?categories/<title>.<node_id>/` | [Create a category](../../running/forums-and-content/nodes/create-a-category.md) |
| `custom-thread-fields` | `admin.php?custom-thread-fields/<field_id>/` | [Add a custom thread field](../../running/forums-and-content/threads/add-a-custom-thread-field.md) |
| `feeds` | `admin.php?feeds/<title>.<feed_id>/` | [Import an RSS feed into a forum](../../running/forums-and-content/nodes/import-an-rss-feed.md) |
| `forums` | `admin.php?forums/<title>.<node_id>/` | [Create a forum](../../running/forums-and-content/nodes/create-a-forum.md) |
| `link-forums` | `admin.php?link-forums/<title>.<node_id>/` | [Create a link forum](../../running/forums-and-content/nodes/create-a-link-forum.md) |
| `nodes` | `admin.php?nodes/<title>.<node_id>/` | [Create a category](../../running/forums-and-content/nodes/create-a-category.md) |
| `pages` | `admin.php?pages/<title>.<node_id>/` | [Create a page](../../running/forums-and-content/nodes/create-a-page.md) |
| `permissions/nodes` | `admin.php?permissions/nodes/<title>.<node_id>/` | [Set node permissions](../../running/members/groups-and-permissions/set-node-permissions.md) |
| `search-forums` | `admin.php?search-forums/<title>.<node_id>/` | [Create a search forum](../../running/forums-and-content/nodes/create-a-search-forum.md) |
| `thread-prefixes` | `admin.php?thread-prefixes/<title>.<prefix_id>/` | [Create a thread prefix](../../running/forums-and-content/threads/create-a-thread-prefix.md) |
| `thread-prefixes/group` | `admin.php?thread-prefixes/group/<title>.<prefix_group_id>/` | [Create a thread prefix](../../running/forums-and-content/threads/create-a-thread-prefix.md) |
| `thread-prompts` | `admin.php?thread-prompts/<title>.<prompt_id>/` | [Create a thread prompt](../../running/forums-and-content/threads/create-a-thread-prompt.md) |
| `thread-prompts/group` | `admin.php?thread-prompts/group/<title>.<prompt_group_id>/` | [Create a thread prompt](../../running/forums-and-content/threads/create-a-thread-prompt.md) |
| `threads` | `admin.php?threads/` | [Batch update threads](../../running/forums-and-content/threads/batch-update-threads.md) |
| `threads/reply-bans` | `admin.php?threads/reply-bans/<thread_reply_ban_id>/` | [Review and remove thread reply bans](../../moderating/threads/manage-reply-bans.md) |

## Groups & permissions

| Route | URL | Read more |
| --- | --- | --- |
| `admins` | `admin.php?admins/<username>.<user_id>/` | [Add an administrator](../../running/members/staff/add-an-administrator.md) |
| `groups-permissions` | `admin.php?groups-permissions/` | |
| `moderators` | `admin.php?moderators/` | [Add a super moderator](../../running/members/staff/add-a-super-moderator.md) |
| `moderators/content` | `admin.php?moderators/content/<username>.<moderator_id>/` | [Add a forum moderator](../../running/members/staff/add-a-forum-moderator.md) |
| `moderators/super` | `admin.php?moderators/super/<username>.<user_id>/` | [Add a super moderator](../../running/members/staff/add-a-super-moderator.md) |
| `permissions` | `admin.php?permissions/` | [Analyze a member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md) |
| `permissions/user-groups` | `admin.php?permissions/user-groups/<title>.<user_group_id>/` | [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md) |
| `permissions/users` | `admin.php?permissions/users/<username>.<user_id>/` | [Set permissions for one member](../../running/members/groups-and-permissions/set-permissions-for-one-member.md) |
| `user-group-promotions` | `admin.php?user-group-promotions/<title>.<promotion_id>/` | [Promote members automatically](../../running/members/groups-and-permissions/promote-members-automatically.md) |
| `user-groups` | `admin.php?user-groups/<title>.<user_group_id>/` | [Create a user group](../../running/members/groups-and-permissions/create-a-user-group.md) |
| `permissions/media-categories` | `admin.php?permissions/media-categories/<title>.<category_id>/` | [Set media category permissions](../../official-add-ons/media-gallery/running/set-category-permissions.md) |
| `permissions/resource-categories` | `admin.php?permissions/resource-categories/<title>.<resource_category_id>/` | [Set resource category permissions](../../official-add-ons/resource-manager/running/set-category-permissions.md) |

## Logs

| Route | URL | Read more |
| --- | --- | --- |
| `logs` | `admin.php?logs/` | [Search the logs](../../running/system/logs-and-maintenance/search-the-logs.md) |
| `logs/admin` | `admin.php?logs/admin/<admin_log_id>/` | [View the admin log](../../running/system/logs-and-maintenance/view-the-admin-log.md) |
| `logs/cookie-consent` | `admin.php?logs/cookie-consent/<cookie_consent_log_id>/` | [View the cookie consent log](../../running/spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md) |
| `logs/image-proxy` | `admin.php?logs/image-proxy/<image_id>/` | [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md) |
| `logs/link-proxy` | `admin.php?logs/link-proxy/<link_id>/` | [View the image and link proxy logs](../../running/system/board-settings/view-the-image-and-link-proxy-logs.md) |
| `logs/moderator` | `admin.php?logs/moderator/<moderator_log_id>/` | [View the moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md) |
| `logs/oembed` | `admin.php?logs/oembed/<oembed_id>` | [View the oEmbed log](../../running/system/logs-and-maintenance/view-the-oembed-log.md) |
| `logs/payment-provider` | `admin.php?logs/payment-provider/<provider_log_id>/` | [Look up a payment](../../running/members/user-upgrades/look-up-a-payment.md) |
| `logs/rejected-users` | `admin.php?logs/rejected-users/<username>.<user_id>/` | [View the rejected user log](../../running/spam-and-safety/spam/view-the-rejected-user-log.md) |
| `logs/server-errors` | `admin.php?logs/server-errors/<error_id>/` | [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) |
| `logs/sitemap` | `admin.php?logs/sitemap/<sitemap_id>/` | [View the sitemap log](../../running/communication-and-seo/search-engines/view-the-sitemap-log.md) |
| `logs/spam-cleaner` | `admin.php?logs/spam-cleaner/<spam_cleaner_log_id>/` | [Undo a spam cleaner action](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md) |
| `logs/spam-trigger` | `admin.php?logs/spam-trigger/<trigger_log_id>/` | [View the spam trigger log](../../running/spam-and-safety/spam/view-the-spam-trigger-log.md) |
| `logs/username-change` | `admin.php?logs/username-change/<change_id>/` | [View the username change log](../../running/system/logs-and-maintenance/view-the-username-change-log.md) |
| `stats` | `admin.php?stats/` | [View board statistics](../../running/system/logs-and-maintenance/view-board-statistics.md) |

## Media

| Route | URL | Read more |
| --- | --- | --- |
| `media-gallery` | `admin.php?media-gallery/` | [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md) |
| `media-gallery/batch-update` | `admin.php?media-gallery/batch-update/` | |
| `media-gallery/batch-update/albums` | `admin.php?media-gallery/batch-update/albums` | [Batch update media and albums](../../official-add-ons/media-gallery/running/batch-update-media.md) |
| `media-gallery/batch-update/media` | `admin.php?media-gallery/batch-update/media` | [Batch update media and albums](../../official-add-ons/media-gallery/running/batch-update-media.md) |
| `media-gallery/categories` | `admin.php?media-gallery/categories/<title>.<category_id>/` | [Create a media category](../../official-add-ons/media-gallery/running/create-a-category.md) |
| `media-gallery/fields` | `admin.php?media-gallery/fields/<field_id>/` | [Create custom media fields](../../official-add-ons/media-gallery/running/create-media-fields.md) |

## Resources

| Route | URL | Read more |
| --- | --- | --- |
| `resource-manager` | `admin.php?resource-manager/` | [XenForo Resource Manager](../../official-add-ons/resource-manager/index.md) |
| `resource-manager/categories` | `admin.php?resource-manager/categories/<title>.<resource_category_id>/` | [Create a resource category](../../official-add-ons/resource-manager/running/create-a-category.md) |
| `resource-manager/fields` | `admin.php?resource-manager/fields/<field_id>/` | [Create custom resource fields](../../official-add-ons/resource-manager/running/create-resource-fields.md) |
| `resource-manager/prefixes` | `admin.php?resource-manager/prefixes/<title>.<prefix_id>/` | [Create resource prefixes](../../official-add-ons/resource-manager/running/create-resource-prefixes.md) |
| `resource-manager/prefixes/group` | `admin.php?resource-manager/prefixes/group/<title>.<prefix_group_id>/` | |
| `resource-manager/review-fields` | `admin.php?resource-manager/review-fields/<field_id>/` | [Create resource review fields](../../official-add-ons/resource-manager/running/create-review-fields.md) |

## Setup

| Route | URL | Read more |
| --- | --- | --- |
| `advertising` | `admin.php?advertising/<title>.<ad_id>/` | [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md) |
| `api-keys` | `admin.php?api-keys/<api_key_id>/` | [Create an API key](../../running/communication-and-seo/integrations/create-an-api-key.md) |
| `captcha-questions` | `admin.php?captcha-questions/<question>.<captcha_question_id>/` | [Add a Q\&A CAPTCHA question](../../running/spam-and-safety/spam/add-a-qa-captcha-question.md) |
| `connected-accounts` | `admin.php?connected-accounts/<provider_id>/` | [Configure a connected account provider](../../running/members/registration-and-login/configure-a-connected-account-provider.md) |
| `navigation` | `admin.php?navigation/<navigation_id>/` | [Add or edit a navigation entry](../../running/appearance/navigation-and-widgets/add-a-navigation-entry.md) |
| `oauth2/clients` | `admin.php?oauth2/clients/<client_id>/` | [Create an OAuth2 client](../../running/communication-and-seo/integrations/create-an-oauth2-client.md) |
| `options` | `admin.php?options/<option_id>/` | [Change an option](../../running/system/admin-control-panel/change-an-option.md) |
| `options/groups` | `admin.php?options/groups/<group_id>/` | |
| `payment-profiles` | `admin.php?payment-profiles/<title>.<payment_profile_id>/` | [Configure a payment profile](../../running/members/user-upgrades/configure-a-payment-profile.md) |
| `pwa` | `admin.php?pwa/` | [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md) |
| `route-filters` | `admin.php?route-filters/<route_filter_id>/` | [Create a route filter](../../running/communication-and-seo/search-engines/create-a-route-filter.md) |
| `setup` | `admin.php?setup/` | |
| `two-step` | `admin.php?two-step/<provider_id>/` | [Configure two-step verification methods](../../running/members/registration-and-login/configure-two-step-verification-methods.md) |
| `webhooks` | `admin.php?webhooks/<title>.<webhook_id>/` | [Create a webhook](../../running/communication-and-seo/integrations/create-a-webhook.md) |
| `enhanced-search` | `admin.php?enhanced-search/` | [Connect XenForo to Elasticsearch](../../official-add-ons/enhanced-search/setup/connect-to-elasticsearch.md) |

## Tools

| Route | URL | Read more |
| --- | --- | --- |
| `cron` | `admin.php?cron/<entry_id>/` | [Manage cron entries](../../running/system/logs-and-maintenance/manage-cron-entries.md) |
| `import` | `admin.php?import/` | [Imports from other forum software](../../official-add-ons/importers/index.md) |
| `tools` | `admin.php?tools/` | [View PHP information](../../running/system/logs-and-maintenance/view-php-information.md) |
| `tools/file-check` | `admin.php?tools/file-check/<check_id>/` | [Run a file health check](../../installing/maintenance/check-file-health.md) |

## Users

| Route | URL | Read more |
| --- | --- | --- |
| `banning` | `admin.php?banning/` | [Ban an email address](../../running/spam-and-safety/bans-and-warnings/ban-an-email-address.md) |
| `banning/users` | `admin.php?banning/users/<username>.<user_id>/` | [Ban a member in the control panel](../../running/spam-and-safety/bans-and-warnings/ban-a-member.md) |
| `custom-user-fields` | `admin.php?custom-user-fields/<field_id>/` | [Add a custom user field](../../running/members/profiles-and-trophies/add-a-custom-user-field.md) |
| `data-portability` | `admin.php?data-portability/` | [Export a member's data](../../running/spam-and-safety/terms-and-privacy/export-a-members-data.md) |
| `member-stats` | `admin.php?member-stats/<title>.<member_stat_id>/` | [Create a member statistic](../../running/members/profiles-and-trophies/create-a-member-statistic.md) |
| `trophies` | `admin.php?trophies/<trophy_id>/` | [Create a trophy](../../running/members/profiles-and-trophies/create-a-trophy.md) |
| `user-title-ladder` | `admin.php?user-title-ladder/` | [Edit the user title ladder](../../running/members/profiles-and-trophies/edit-the-user-title-ladder.md) |
| `user-upgrades` | `admin.php?user-upgrades/<title>.<user_upgrade_id>/` | [Create a user upgrade](../../running/members/user-upgrades/create-a-user-upgrade.md) |
| `users` | `admin.php?users/<username>.<user_id>/` | [Find a member](../../running/members/users/find-a-member.md) |
| `warnings` | `admin.php?warnings/<warning_definition_id>/` | [Create a warning type](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md) |
| `warnings/actions` | `admin.php?warnings/actions/<warning_action_id>/` | |

## Other pages

| Route | URL | Read more |
| --- | --- | --- |
| `account` | `admin.php?account/` | [Show advanced options](../../running/system/admin-control-panel/show-advanced-options.md) |
| `assets` | `admin.php?assets/` | |
| `index` | `admin.php?index/` | [Read the admin control panel dashboard](../../running/system/admin-control-panel/read-the-dashboard.md) |
| `login` | `admin.php?login/` | [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md) |
| `misc` | `admin.php?misc/` | |
| `search` | `admin.php?search/` | [Search the admin control panel](../../running/system/admin-control-panel/search-the-admin-control-panel.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md)
- [Board URLs](./index.md)
