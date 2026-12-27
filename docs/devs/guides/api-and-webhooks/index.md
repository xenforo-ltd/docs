---
title: REST API endpoints and webhooks
description: Add REST API endpoints, scopes and webhook events for an add-on's content.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Other software can work with a XenForo board in two ways. It can send requests to the [REST API](../../../manual/running/communication-and-seo/integrations/index.md#the-rest-api-and-api-keys) to read and change content, or a [webhook](../../../manual/running/communication-and-seo/integrations/index.md#webhooks) can tell it when something happens. This section is for add-on developers who want both to work with their [add-on's](../../../manual/concepts/board/add-ons.md) own content. If you're writing the software that calls the API or receives the webhooks, start with [the REST API](../../rest-api/index.md) instead.

## How the parts fit together

An API endpoint is made like any other page: a [route](../../concepts/architecture/routing.md) connects a URL to a controller, a class whose methods answer requests. Two things are different. The method's name includes the HTTP method, so `GET` and `POST` requests to one URL run different code. And it returns data, which XenForo sends as JSON, in place of a template.

Two checks protect an endpoint:

- A **scope** limits what an API key or [OAuth2 client](../../../manual/running/communication-and-seo/integrations/index.md#oauth2) can be used for, such as reading items but not changing them. XenForo's own scopes cover only its own content, so your add-on needs scopes too.
- **[Permissions](../../../manual/concepts/groups-and-permissions/permissions.md)** limit what the member that the request acts as can do. They're the same permissions as on the board, and your code has to check them.

The fields that describe an item come from one method of its [entity](../../concepts/data/entities-finders-repositories.md), `setupApiResultData()`. The API and webhooks both use it, so write it first if you plan to add either.

Webhooks don't need endpoints or scopes. They need a [content type](../../concepts/data/content-types.md), a handler class that lists the events, and a [behavior](../../concepts/data/entity-behaviors.md) that sends them when an item is saved or deleted.

## Add an API

Work through these guides in order:

- [Add an API scope](./add-an-api-scope.md)
- [Return entities from the REST API](./return-api-results.md): choose the fields that are sent
- [Add a REST API endpoint](./add-an-api-endpoint.md): the route and the controller
- [Document REST API endpoints](./document-api-endpoints.md): generate a reference for the people who will use them

## Send webhooks

- [Add webhook events for your content](./add-webhook-events.md)
- [Add webhook criteria](./add-webhook-criteria.md): let administrators choose which items to send

## Related

- [Make your first API request](../../rest-api/make-your-first-api-request.md): to test an endpoint
- [Receive webhooks](../../rest-api/receive-webhooks.md): what arrives at the other end
- [Application types](../../concepts/architecture/app-types.md): how API requests differ from page requests inside XenForo
