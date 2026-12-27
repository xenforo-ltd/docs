---
title: Development routes
description: The admin control panel routes of the development pages.
type: reference
covers:
  - route:XF:admin:development
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

This list has every route of the development pages in the admin control panel, for add-on developers. XenForo shows their menu only when [development mode](../concepts/add-ons/development-mode.md) is on. The URLs start from the folder XenForo is installed in. Replace each part in angle brackets with the value it names, such as the ID of an item. To open the form for one item, add an action after it, such as `admin.php?code-events/<event_id>/edit`. Without one, most of these URLs lead to the list of items.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Route | URL | Read more |
| --- | --- | --- |
| `activity-summary/definitions` | `admin.php?activity-summary/definitions/<definition_id>/` | [Ship an activity summary section](../guides/alerts-and-email/add-an-activity-summary-section.md) |
| `admin-navigation` | `admin.php?admin-navigation/<navigation_id>/` | [Add a control panel page](../guides/controllers-and-routes/add-a-control-panel-page.md) |
| `admin-permissions` | `admin.php?admin-permissions/<admin_permission_id>/` | [Add an admin permission](../guides/options-and-permissions/add-an-admin-permission.md) |
| `advertising/positions` | `admin.php?advertising/positions/<position_id>/` | [Add an advertising position](../guides/widgets/add-an-advertising-position.md) |
| `api-scopes` | `admin.php?api-scopes/<api_scope_id_url>/` | [Add an API scope](../guides/api-and-webhooks/add-an-api-scope.md) |
| `class-extensions` | `admin.php?class-extensions/<to_class>.<extension_id>/` | [Extend a class](../guides/extending/extend-a-class.md) |
| `code-events` | `admin.php?code-events/<event_id>/` | [Define and fire a custom code event](../guides/extending/define-a-code-event.md) |
| `code-events/listeners` | `admin.php?code-events/listeners/<event_id>.<event_listener_id>/` | [Listen to a code event](../guides/extending/listen-to-a-code-event.md) |
| `content-types` | `admin.php?content-types/<content_type>/<field_name>/` | [Register a content type](../guides/content/register-a-content-type.md) |
| `development` | `admin.php?development/` | [Turn on development mode](../get-started/turn-on-development-mode.md) |
| `permission-definitions` | `admin.php?permission-definitions/` | [Add a permission](../guides/options-and-permissions/add-a-permission.md) |
| `permission-definitions/interface-groups` | `admin.php?permission-definitions/interface-groups/<interface_group_id>/` | [Add a permission interface group](../guides/options-and-permissions/add-a-permission-interface-group.md) |
| `permission-definitions/permissions` | `admin.php?permission-definitions/permissions/<permission_group_id>/<permission_id>/` | [Add a permission](../guides/options-and-permissions/add-a-permission.md) |
| `routes` | `admin.php?routes/<route_id>/` | [Add a public page](../guides/controllers-and-routes/add-a-public-page.md) |
| `widgets/definitions` | `admin.php?widgets/definitions/<definition_id>/` | [Create a widget definition](../guides/widgets/create-a-widget.md) |
| `widgets/positions` | `admin.php?widgets/positions/<position_id>/` | [Add a widget position](../guides/widgets/add-a-widget-position.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Development mode](../concepts/add-ons/development-mode.md)
- [Set up friendly URLs](../../manual/installing/server/set-up-friendly-urls.md)
- [Developer reference](./index.md)
