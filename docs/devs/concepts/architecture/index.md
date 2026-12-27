---
title: How XenForo runs
description: "How a request flows through XenForo: the app, container, routing, controllers, views and class extensions."
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages explain the PHP framework that every XenForo page and [add-on](../../../manual/concepts/board/add-ons.md) runs on. They're for add-on developers who want to know what happens between a URL and the page it shows, and where their own code fits in.

In short: a script such as `index.php` starts an app. The app's router matches the URL to a controller, a class that handles requests through methods called actions. The action does the work and returns a reply, and a renderer turns the reply into HTML or JSON. Add-ons change these stages without editing XenForo's files, using [class extensions](./class-extensions.md), which put your methods in place of XenForo's, and [code events](./code-events.md), which run your code at named points.

If you're new to XenForo, read [The request lifecycle](./request-lifecycle.md) first. It follows one request from start to finish, and links to the other pages as it reaches them.

## The app and its objects

- [The \XF class](./xf-class.md): the shortcuts you use to reach everything else
- [The app and the service container](./app-and-container.md): where XenForo's shared objects come from
- [Application types](./app-types.md): how the public site, the admin control panel, the REST API and the command line differ
- [The visitor and acting as another user](./visitor.md): the member or guest your code runs for

## From a URL to a page

- [The request lifecycle](./request-lifecycle.md): each stage of a request, and the code events it fires
- [Routing and link building](./routing.md): how URLs find controllers, and how to create links
- [Request input and filtering](./input-filtering.md): read what a form or URL sends
- [Controller replies](./controller-replies.md): what an action returns
- [Response renderers and view classes](./renderers-and-views.md): how a reply becomes HTML, JSON or RSS

## Change what XenForo does

- [Class names, short names and aliases](./class-names.md): how XenForo refers to classes
- [The class extension system](./class-extensions.md): add to a class, or replace its methods
- [Code events and event hints](./code-events.md): run code at a named point
- [Security in add-ons](./security.md): what XenForo checks for you, and what you must check yourself

## Related

- [Data and storage](../data/index.md): entities, the database and files
- [Built-in systems](../systems/index.md): permissions, phrases, templates and search
- [Pages, controllers and navigation](../../guides/controllers-and-routes/index.md): steps for adding your own pages
