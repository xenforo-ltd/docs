---
title: Payments, CAPTCHA, spam and cookies
description: Add payment providers, purchasable items, CAPTCHA providers, spam checkers and cookies from an add-on.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo works with outside services for payments, CAPTCHAs (tests that keep bots out) and spam checking, and can ask visitors to agree to the cookies that some of them set. Each of these systems is built to be extended. This section is for [add-on](../../../manual/concepts/board/add-ons.md) developers who want to connect another service, sell something of their own, or set cookies.

## Payments

Two parts work together, and you can add either one:

- A **payment provider** is a gateway that takes the money, such as Stripe. An administrator enters their account details for it in a [payment profile](../../../manual/running/members/user-upgrades/configure-a-payment-profile.md).
- A **purchasable** is a type of thing that's for sale. XenForo has one, the [user upgrade](../../../manual/concepts/members/user-upgrades-and-payments.md), which sells membership of user groups.

Neither knows how the other works. When a member buys something, the purchasable describes it: the price, the title and where to go afterward. XenForo saves that as a purchase request with a unique key, and hands it to the provider. Later, the gateway confirms the payment by calling an address on the board. The provider checks the message and finds the purchase request by its key. Then XenForo tells the purchasable to deliver what was bought.

So a new provider can sell user upgrades and anything other add-ons sell, and a new purchasable can be paid for with every provider on the board.

- [Add a payment provider](./add-a-payment-provider.md)
- [Add a purchasable item type](./add-a-purchasable.md)

## CAPTCHA and spam checks

A CAPTCHA tests the visitor, and the administrator chooses one for the whole board. Spam checkers look at what the visitor sent. There are two kinds, one for registrations and one for messages. Every checker that's turned on runs, and the strictest result wins: allow, hold for approval or refuse.

- [Add a CAPTCHA provider](./add-a-captcha-provider.md)
- [Add a spam checker](./add-a-spam-checker.md): use another spam service
- [Check your content for spam](./check-content-for-spam.md): run the checks on what members post in your add-on

A spam checker works as content is posted. To remove what a spammer has already posted in your add-on, [add a spam cleaner handler](../moderation/add-a-spam-cleaner-handler.md).

## Cookies

An administrator can let visitors [choose which cookies to allow](../../../manual/running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md). If your add-on sets a cookie, stores something in the browser or loads a service that does, declare it, and check the visitor's choice before you use it.

- [Register cookies with cookie consent](./register-cookies.md)

## Related

- [Make outbound HTTP requests](../files-and-http/make-http-requests.md): how to call a service's API
- [Write a Setup class](../add-ons/write-a-setup-class.md): register providers and purchasables when your add-on is installed
- [Add a connected account provider](../users/add-a-connected-account-provider.md): log in with another service
