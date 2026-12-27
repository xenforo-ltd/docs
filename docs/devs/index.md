---
title: Developer docs
description: Build add-ons for XenForo 2.3, or connect other software to a board with the REST API and webhooks.
type: explanation
covers: []
replaces:
  - /devs
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These docs are for PHP developers who extend XenForo, and for anyone who connects other software to a XenForo [board](../manual/concepts/board/index.md). They cover XenForo 2.3.

## Build an add-on

An [add-on](../manual/concepts/board/add-ons.md) changes what XenForo does without editing its files. If you haven't made one before, [get started](./get-started/index.md) with these:

1. [Set up a development environment](./get-started/set-up-a-development-environment.md)
2. [Turn on development mode](./get-started/turn-on-development-mode.md)
3. [Build your first add-on](./get-started/build-your-first-add-on.md)

If you have, go to the part you need:

- [The XenForo CLI](./xenforo-cli/index.md): a tool that creates and runs boards on your own computer
- [Guides](./guides/index.md): steps for one task, such as adding a page, an option or a widget
- [Add-on development concepts](./concepts/index.md): how XenForo's code works, and why
- [Developer reference](./reference/index.md): code events, commands, column types and other lists to look things up in
- [Update an add-on for XenForo 2.3](./guides/add-ons/update-an-add-on-for-xenforo-2-3.md): what to change in an add-on written for an older version

## Connect other software

You don't need an add-on to read or change a board's data from outside it:

- [The REST API](./rest-api/index.md): how requests, keys, scopes and results work
- [Make your first API request](./rest-api/make-your-first-api-request.md): create a key and call the REST API
- [Call the API with OAuth2](./rest-api/call-the-api-with-oauth2.md): act for members who give your app access
- [Receive webhooks](./rest-api/receive-webhooks.md): have the board tell your software when something happens
- [REST API reference](/api): every endpoint

## Change how a board looks

You can do this without an add-on, so it's covered in the manual:

- [Templates](../manual/concepts/styles-and-languages/templates.md): the HTML of each page
- [Template syntax](../manual/concepts/styles-and-languages/template-syntax.md): the tags, functions and filters that templates use

To include templates in an add-on, see [Templates, phrases and styling](./guides/templates/index.md).

## Related

- [The XenForo manual](../manual/index.md): install, run and use a board
- [Make an add-on work on XenForo Cloud](./guides/add-ons/support-xenforo-cloud.md): what your add-on needs to work on boards that XenForo hosts
