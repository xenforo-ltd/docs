---
title: Alerts and email
description: Choose how an add-on tells members that something happened, and find the guide for each part.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo tells members about activity in two ways. An [alert](../../../manual/using/notifications/read-your-alerts.md) is a short message under the bell at the top of the board, and an [email](../../../manual/concepts/system/email.md) reaches members who aren't on the board. This section is for add-on developers who want to send either about their own content.

## Alerts

An alert doesn't store its message. It stores a [content type](../../concepts/data/content-types.md), a content ID and an action, such as `demo_item`, `12` and `insert`. When a member opens their alerts, XenForo loads the content and renders the [template](../../../manual/concepts/styles-and-languages/templates.md) for that content type and action. An alert handler, a class you register for the content type, controls this.

Members can turn off the kinds of alert that your handler lists. If the board offers [push notifications](../../../manual/using/notifications/push-notifications.md), XenForo sends each alert as one too, without extra code.

- [Add an alert handler](./add-an-alert-handler.md): do this first, once for each content type
- [Send an alert from code](./send-an-alert.md)

## Emails

An email is a template of the type `email`, sent through XenForo's mailer with the administrator's email settings. There's no general switch that lets members turn off your emails. If you send email that members haven't asked for one by one, such as news about content they watch, give them a way to stop it.

- [Send an email](./send-an-email.md)
- [Add an email stop handler](./add-an-email-stop-handler.md): links in the email that stop more like it

## Many members at once

A notifier [service](../data/create-a-service.md) sends alerts and emails to everyone who watches something. It checks that each member can view the content, sends each member at most one alert and one email, and moves the work to the background when there are many to notify.

- [Let users watch your content](./let-users-watch-content.md): do this first, to add the Watch button and the record of who watches
- [Notify users watching your content](./notify-watchers.md)

The [activity summary](../../../manual/running/communication-and-seo/communication/set-up-the-activity-summary-email.md) is a regular email to members who haven't visited for a while. Add a section to it, rather than send an email of your own, to show those members what they've missed.

- [Ship an activity summary section](./add-an-activity-summary-section.md)

## Related

- [Register a content type](../content/register-a-content-type.md)
- [Ship a template](../templates/add-a-template.md)
- [Send notices, alerts and email](../../../manual/running/communication-and-seo/communication/index.md): what administrators can send without code
