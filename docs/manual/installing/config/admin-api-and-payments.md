---
title: Admin, API and payment settings in config.php
description: Recolor the admin control panel, choose how long the admin log is kept, turn off the REST API, and use test payments.
type: reference
covers:
  - config:XF:admincolorhueshift
  - config:XF:adminloglength
  - config:XF:enableapi
  - config:XF:enablelivepayments
  - acp-navigation:XF:adminLog
  - acp-navigation:XF:apiKeys
  - acp-navigation:XF:paymentProfiles
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Admin, API and payments
sidebar_position: 12
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings affect the admin control panel, the REST API (the way other programs exchange data with your board) and payments. They go in `src/config.php`, a file on your server. To change one, add a line for it, such as `$config['enableApi'] = false;`. See [Edit config.php](./edit-config-php.md). Several of them are useful on a [test copy of your board](../back-up-and-move/create-a-test-copy.md).

## Admin control panel

The color setting helps you tell two boards apart, such as a live board and its test copy. The other one decides how long XenForo keeps the admin log, a record of what administrators do in the admin control panel.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['adminColorHueShift']` | `0` | Changes the admin control panel's colors. The value is a number of degrees around the color wheel, from `0` (no change) to `359`. For example, `180` gives the opposite color. The board itself doesn't change. |
| `$config['adminLogLength']` | `60` | How many days XenForo keeps admin log entries. `0` keeps them forever. |

If the colors look the same after you change `adminColorHueShift`, clear your browser's cache and reload the page.

To [read the admin log](../../running/system/logs-and-maintenance/view-the-admin-log.md), go to **Logs > Users > Admin log**. XenForo deletes old entries once a day, so if you lower `adminLogLength`, the entries beyond the new limit are gone for good within a day.

## REST API

Most requests to the REST API need an [API key](../../running/communication-and-seo/integrations/create-an-api-key.md) or an [OAuth2 client](../../running/communication-and-seo/integrations/create-an-oauth2-client.md) that you've created. This setting turns the whole API off, whatever keys and clients exist.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableApi']` | `true` | `false` refuses every request to the REST API with the message "The API has been disabled by an administrator." |

Your keys and clients are kept, and work again when you remove the line. [Embed code](../../using/editor/embed-board-content.md) copied from your board still works on other websites, but services that look up your posts through the API's [oEmbed](../../concepts/content/media-embeds.md) address can't. To turn off one key instead, go to **Setup > Service providers > API keys**, which only [super administrators](../../concepts/groups-and-permissions/administrators.md) can open.

## Payments

XenForo takes payments, such as for [user upgrades](../../concepts/members/user-upgrades-and-payments.md), through payment providers. A [payment profile](../../concepts/members/user-upgrades-and-payments.md) connects your board to your account with one. Each provider has a test system, often called a sandbox, where no real money moves.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableLivePayments']` | `true` | `false` sends purchases to the providers' test systems instead of their real ones. |

With `false`:

- **Stripe** uses the **Test publishable key** and **Test secret key** from your payment profile.
- **PayPal, PayPal (Legacy), Braintree and 2Checkout** use their sandbox addresses. The payment profile needs the details of a sandbox account, because your real account's details don't work there.
- A payment provider added by an add-on may ignore the setting. Check with its author before you test.

:::warning
Don't turn off live payments on a board that sells to members. They could get a paid upgrade without paying.
:::

To see your payment profiles, go to **Setup > Service providers > Payment profiles**. A message at the top of that page tells you when live payments are off.

## Related

- [Configure a payment profile](../../running/members/user-upgrades/configure-a-payment-profile.md)
- [Payments aren't upgrading accounts](../../troubleshooting/features/payments-not-processing.md)
- [Logs](../../concepts/system/logs.md): what XenForo records, and for how long
- [The config.php file](./index.md): the other groups of settings
