---
title: Built-in systems
description: How XenForo's permissions, phrases, templates, JavaScript, BB code, search, widgets, nodes and imports work in code.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo already has a system for most of what an add-on shows, checks or finds: permissions, translated text, page markup, search and more. The pages here explain how each one works in code, so that your add-on can join it instead of building its own. They're for add-on developers. Each page covers the ideas and links to the [guides](../../guides/index.md), which have the steps.

Almost every add-on uses phrases and templates, so start with those two. Read the others when you need them.

## What members see

- [The template system](./templates.md): the markup of pages and emails, and how it becomes PHP
- [The phrase system](./phrases.md): every piece of interface text, in every language
- [The JavaScript framework](./javascript-framework.md): how markup gets its behavior in the browser
- [The widget system](./widgets.md): blocks that administrators place on pages

## Who can do what

- [Permissions from code](./permissions.md): what a member is allowed to do, on the whole board or in one place
- [The criteria system](./criteria.md): rules that decide which members or pages something applies to, such as a notice

## Content

- [The BB code parser and renderers](./bb-code-parser.md): how a message is stored, and turned into HTML
- [The search system](./search.md): how content is indexed and found
- [Nodes, forum types and thread types](./nodes-and-types.md): the tree of forums, and how forums and threads differ in behavior
- [The import system](./import-system.md): how data arrives from another platform

## Related

- [How XenForo runs](../architecture/index.md): requests, controllers, class extensions and code events
- [Data and storage](../data/index.md): entities, the database, caches and jobs
- [Templates, phrases and styling](../../guides/templates/index.md)
- [Options and permissions](../../guides/options-and-permissions/index.md)
