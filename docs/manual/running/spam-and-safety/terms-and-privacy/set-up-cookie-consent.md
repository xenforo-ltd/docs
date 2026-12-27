---
title: Set up cookie consent
description: Choose whether and how visitors are asked to accept cookies, and what waits until they agree.
type: how-to
covers:
  - acp-task:XF:set-up-cookie-consent
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Cookies are small pieces of data that a site stores in a visitor's browser. Your [board](../../../concepts/board/index.md) uses them, for example to keep members logged in, and so do some outside services you can turn on, such as Google Analytics. An administrator can show visitors a message about cookies, or let them choose which ones to allow. A new board does neither.

Privacy laws differ on what you must ask. If you're not sure which choice your board needs, get legal advice.

## Before you start

You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Setup > Options > Basic options**.
2. For **Cookie consent**, choose one:
   - **Disabled**: visitors aren't asked. This is the default.
   - **Simple**: guests see a message saying that by using the board they agree to cookies, until they select **Accept**. It doesn't block any cookies, and members don't see it.
   - **Advanced (Beta)**: everyone, including members, sees a panel where they can accept all cookies, reject the optional ones, or choose by type. It holds some features back until they agree: see [What Advanced (Beta) holds back](#what-advanced-beta-holds-back).
3. Select **Save**.

## Check that it worked

Open your board in a private browser window, where you're not logged in. With **Simple**, the message at the bottom of the page starts "This site uses cookies". With **Advanced (Beta)**, a panel headed "We value your privacy" has the buttons **Accept all cookies** and **Reject optional cookies**, and a link to choose by type. Once you've chosen, **Cookies** at the bottom of any page opens the panel again.

The board's **Cookie usage** page, under **Help**, lists the cookies your board can set. Its introduction says that using the board means agreeing to cookies, whichever choice you make here. If that's not true for your board, change the [phrase](../../appearance/languages/customize-a-phrase.md) `help_cookies_description`.

## Undo the change

Set **Cookie consent** back to **Disabled**. Visitors are no longer asked, and nothing is held back.

## What Advanced (Beta) holds back

Essential cookies, such as the one that keeps members logged in, are always on. Visitors choose whether to allow the other two types:

- **Optional cookies**: for XenForo's own extras, such as remembering which emoji someone used recently.
- **Third-party cookies**: for other companies' services. One choice covers all of them.

Until a visitor allows third-party cookies:

- [Google Analytics](../../communication-and-seo/integrations/add-google-analytics.md) doesn't record their visit.
- [Embedded media](../../../concepts/content/media-embeds.md) that sets cookies, such as a YouTube video, is replaced by a request for consent.
- Forms with a CAPTCHA (a test that tells people from bots) from reCAPTCHA, hCaptcha or KeyCaptcha ask for consent before they open. That includes registration. [Other CAPTCHA types](../spam/set-up-captcha.md) don't.
- The page where members buy [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) asks first if a payment provider sets cookies, as Stripe and Braintree do.

:::warning
XenForo doesn't hold back code you've added yourself, such as advertising or tracking scripts in a [template](../../../concepts/styles-and-languages/templates.md) or an [advertisement](../../appearance/navigation-and-widgets/create-an-advertisement.md). Those can set cookies before the visitor agrees.
:::

## Related

- [View the cookie consent log](./view-the-cookie-consent-log.md): what visitors chose with **Advanced (Beta)**
- [Manage cookie consent](../../../using/settings/manage-cookie-consent.md): what visitors see
- [Set the terms and privacy policy](./set-terms-and-privacy-policy.md)
