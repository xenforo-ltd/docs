---
title: Pages, controllers and navigation
description: How routes, controllers and navigation entries fit together, and which guide to follow to add or change each one.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These guides are for add-on developers who want to give an add-on its own pages, or change what an existing page does. A page needs three things: a [route](../../concepts/architecture/routing.md), which connects a URL to a controller, a controller action, which does the work, and usually a [template](../../concepts/systems/templates.md) to show. A navigation entry is separate, and lets people find the page.

The public site and the admin control panel work the same way, but have separate routes, controllers, templates and navigation.

## Add pages

- [Add a public page](./add-a-public-page.md): for members and guests
- [Build pages for your content](./build-content-pages.md): a list, a page for each item, and forms to post and edit
- [Add a control panel page](./add-a-control-panel-page.md): for administrators, with its entry in the admin control panel's navigation
- [Add a help page to your add-on](./add-a-help-page.md): under **Help**, without a route or a controller of your own
- [Add an API endpoint](../api-and-webhooks/add-an-api-endpoint.md): for other programs, through the REST API

## Handle what visitors do

- [Save a form from a controller](./save-a-form.md): check the input, save it and show any errors
- [Describe pages in Current visitors](./describe-visitor-activity.md): say what someone on your page is doing

## Change and share what controllers do

- [Change an existing controller action](./change-a-controller-action.md): add to a page that belongs to XenForo or another add-on
- [Create or use a controller plugin](./use-a-controller-plugin.md): use XenForo's code for deleting, reactions and other common actions, or share your own

## Link to your pages

- [Add a navigation entry to your add-on](./add-a-navigation-entry.md): a tab or a link in the public navigation
- [Add a navigation type](./add-a-navigation-type.md): a new kind of entry that administrators can add themselves

## Related

- [What happens during a request](../../concepts/architecture/request-lifecycle.md)
- [Controller replies](../../concepts/architecture/controller-replies.md)
- [Security in add-ons](../../concepts/architecture/security.md)
- [Templates and phrases](../templates/index.md)
