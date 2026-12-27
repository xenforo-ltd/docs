---
title: Code events
description: Every code event XenForo fires, with its arguments and event hint.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo fires a [code event](../../concepts/architecture/code-events.md) at set points while it runs, so that an add-on can run its own code there. These pages list every event, with its arguments and its event hint. In the admin control panel, developers find them at **Development > Execution manipulation > Code events** when development mode is on.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

- [Application and request code events](./application-and-requests.md): Code events fired as the app starts and handles a request: setup, routing, dispatching, rendering, sessions and HTTP.
- [Add-on, entity and user code events](./add-ons-entities-and-users.md): Code events fired when add-ons are installed or rebuilt, entities are saved or deleted, and users change or merge.
- [Template, BB code and content code events](./templates-and-content.md): Code events for templates, BB code, the editor, criteria, email, search, spam checks and other content services.

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Code events and event hints](../../concepts/architecture/code-events.md)
- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Developer reference](../index.md)
