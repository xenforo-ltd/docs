---
title: Add a payment provider
description: Add a payment gateway that payment profiles can use, by writing a payment provider class and its callback handling.
type: how-to
covers:
  - extension-point:XF:payment-provider
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A payment provider connects XenForo to a payment gateway, a service that takes the money. Once your [add-on](../../../manual/concepts/board/add-ons.md) has registered one, administrators can choose it when they add a [payment profile](../../../manual/running/members/user-upgrades/configure-a-payment-profile.md), which holds their account details for the gateway. Members can then pay with it for [user upgrades](../../../manual/concepts/members/user-upgrades-and-payments.md) and anything else the board sells. As an add-on developer, write one when XenForo doesn't support the gateway you need.

A provider does two jobs: it sends the buyer to the gateway, and it handles the callback, the message in which the gateway confirms the payment to the board.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- Get a test account with the gateway, and its API documentation. The examples use a made-up gateway that hosts its own payment page and signs its callbacks. Replace the addresses, field names and signature check with your gateway's.
- Use a development board that the gateway can reach from the internet. Otherwise, callbacks don't arrive.
- Set `$config['enableLivePayments'] = false;` in `src/config.php`, so that the board uses [test payments](../../../manual/installing/config/admin-api-and-payments.md).
- To check the result in the admin control panel, you need the **Manage payment providers** and **View logs** [admin permissions](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Register the provider

1. Choose a provider ID, up to 25 letters, numbers and underscores. The examples use `demo_pay`.

2. In your Setup class, add the provider to XenForo's table, and remove it on uninstall. If you already have steps with these numbers, use the next free ones:

   ```php
   public function installStep1()
   {
       $this->db()->insert('xf_payment_provider', [
           'provider_id' => 'demo_pay',
           'provider_class' => 'Demo\Example:DemoPay',
           'addon_id' => 'Demo/Example',
       ]);
   }

   public function uninstallStep1()
   {
       $this->db()->delete('xf_payment_provider', 'provider_id = ?', 'demo_pay');
   }
   ```

   `Demo\Example:DemoPay` is [short for](../../concepts/architecture/class-names.md) the class `Demo\Example\Payment\DemoPay`.

3. Run the install step in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   ```

   The output is `Running Setup class method installStep1()... done.`

### Ask for the account details

[Add an admin template](../templates/add-a-template.md) named `payment_profile_` followed by your provider ID, here `payment_profile_demo_pay`. XenForo shows it in the payment profile form. Name each field `options[...]`:

```html
<xf:textboxrow name="options[api_key]" value="{$profile.options.api_key}"
    label="{{ phrase('demo_example_api_key') }}" />

<xf:textboxrow name="options[signing_secret]" value="{$profile.options.signing_secret}"
    label="{{ phrase('demo_example_signing_secret') }}" />
```

[Add the phrases](../templates/add-a-phrase.md) that your template and class use.

### Send the buyer to the gateway

Create the class in `Payment/DemoPay.php` in your add-on's directory. The callback methods come in the next task:

```php
<?php

namespace Demo\Example\Payment;

use GuzzleHttp\Exception\TransferException;
use XF\Entity\PaymentProfile;
use XF\Entity\PurchaseRequest;
use XF\Http\Request;
use XF\Mvc\Controller;
use XF\Payment\AbstractProvider;
use XF\Payment\CallbackState;
use XF\Purchasable\Purchase;
use XF\Util\Json;

class DemoPay extends AbstractProvider
{
    public function getTitle()
    {
        return 'Demo Pay';
    }

    public function getApiEndpoint()
    {
        return \XF::config('enableLivePayments')
            ? 'https://api.pay.example.com'
            : 'https://sandbox.pay.example.com';
    }

    public function verifyConfig(array &$options, &$errors = [])
    {
        if (empty($options['api_key']) || empty($options['signing_secret']))
        {
            $errors[] = \XF::phrase('demo_example_enter_key_and_secret');
            return false;
        }

        return true;
    }

    protected function getPaymentParams(PurchaseRequest $purchaseRequest, Purchase $purchase)
    {
        return [
            'amount' => $purchase->cost,
            'currency' => $purchase->currency,
            'description' => $purchase->title,
            'reference' => $purchaseRequest->request_key,
            'success_url' => $purchase->returnUrl,
            'cancel_url' => $purchase->cancelUrl,
            'callback_url' => $this->getCallbackUrl(),
        ];
    }

    public function initiatePayment(Controller $controller, PurchaseRequest $purchaseRequest, Purchase $purchase)
    {
        try
        {
            $response = \XF::app()->http()->client()->post($this->getApiEndpoint() . '/checkouts', [
                'headers' => ['Authorization' => 'Bearer ' . $purchase->paymentProfile->options['api_key']],
                'json' => $this->getPaymentParams($purchaseRequest, $purchase),
            ]);
            $checkout = Json::decode($response->getBody()->getContents(), true);
        }
        catch (TransferException|\JsonException $e)
        {
            \XF::logException($e, false, 'Demo Pay error: ');
            return $controller->error(\XF::phrase('something_went_wrong_please_try_again'));
        }

        return $controller->redirect($checkout['url'], '');
    }

    public function supportsRecurring(PaymentProfile $paymentProfile, $unit, $amount, &$result = self::ERR_NO_RECURRING)
    {
        $result = self::ERR_NO_RECURRING;
        return false;
    }

    // Add the callback methods here
}
```

- `verifyConfig()` runs when an administrator saves a payment profile. Each message in `$errors` is shown to them.
- `request_key` identifies the purchase. The gateway must send it back in its callback.
- `getCallbackUrl()` returns the board's callback address, `payment_callback.php?_xfProvider=demo_pay`. If your gateway doesn't accept one with each payment, show it in your admin template, so that the administrator can enter it in their account.
- `supportsRecurring()` says that this provider takes only one-off payments. Without it, XenForo assumes that the gateway can repeat a payment every 1 to 365 days, 1 to 52 weeks, 1 to 12 months or 1 year.

To limit the currencies, override `verifyCurrency()` as well.

If the buyer pays in a form on your board instead, return a view from `initiatePayment()`. Point its form at `purchase/process` with the `request_key`, and take the payment in `processPayment()`. `src/XF/Payment/Braintree.php` is an example.

### Handle the callback

Add these methods to the class:

```php
public function setupCallback(Request $request)
{
    $state = new CallbackState();
    $state->inputRaw = $request->getInputRaw();
    $state->signature = (string) $request->getServer('HTTP_X_DEMO_SIGNATURE', '');

    $event = \XF::app()->inputFilterer()->filterArray(
        Json::decodeUntrustedArray($state->inputRaw) ?: [],
        [
            'event_id' => 'str',
            'type' => 'str',
            'reference' => 'str',
            'amount' => 'unum',
            'currency' => 'str',
        ]
    );

    $state->event = $event;
    $state->transactionId = $event['event_id'];
    $state->requestKey = $event['reference'];

    return $state;
}

public function validateCallback(CallbackState $state)
{
    $profile = $state->getPaymentProfile();
    $secret = $profile ? ($profile->options['signing_secret'] ?? '') : '';

    if (!$secret || !hash_equals(hash_hmac('sha256', $state->inputRaw, $secret), $state->signature))
    {
        $state->logType = 'error';
        $state->logMessage = 'The callback signature is not valid.';
        return false;
    }

    return true;
}

public function validateCost(CallbackState $state)
{
    $purchaseRequest = $state->getPurchaseRequest();

    if ($state->event['type'] == 'payment.completed'
        && (round($state->event['amount'], 2) != round($purchaseRequest->cost_amount, 2)
            || $state->event['currency'] !== $purchaseRequest->cost_currency)
    )
    {
        $state->logType = 'error';
        $state->logMessage = 'Invalid cost amount';
        return false;
    }

    return true;
}

public function getPaymentResult(CallbackState $state)
{
    switch ($state->event['type'])
    {
        case 'payment.completed':
            $state->paymentResult = CallbackState::PAYMENT_RECEIVED;
            break;

        case 'payment.refunded':
            $state->paymentResult = CallbackState::PAYMENT_REVERSED;
            break;
    }
}

public function prepareLogData(CallbackState $state)
{
    $state->logDetails = $state->event;
}
```

:::warning
Anyone can send a request to the callback address. XenForo's own `validateCallback()` and `validateCost()` accept everything, so if you leave either one out, a forged or altered message can deliver a purchase that nobody paid for.
:::

- Setting `requestKey` on the state also loads the purchase request, and with it the payment profile and the buyer.
- `transactionId` must be different for each event, including a refund of an earlier payment. XenForo ignores an ID that it has already logged as a payment or cancellation for this provider.
- For any type that `getPaymentResult()` doesn't recognize, XenForo logs "OK, no action". To skip those without a log entry, set `$state->httpCode = 200` in `validateCallback()` and return `false`.
- A failed check returns an HTTP error code (403 or 404), so the gateway may send the message again. Set `$state->httpCode` to change the code.

### Support cancellation and consent

- **Recurring payments:** if the gateway supports them, remove `supportsRecurring()` or change the lengths in `getSupportedRecurrenceRanges()`. Then return `$this->renderCancellationDefault($purchaseRequest)` from `renderCancellationTemplate()`, which gives members a **Cancel** button, and stop the subscription at the gateway in `processCancellation()`. `src/XF/Payment/Stripe.php` is an example.
- **Cookies:** if the gateway sets cookies through your board's pages, return an identifier for it from `getCookieThirdParties()`, and [add its label and description](./register-cookies.md).

## Check that it worked

1. Go to **Setup > Service providers > Payment profiles** and select **Add payment profile**. Choose **Demo Pay** in **Provider**, then select **Proceed...**. Your fields are on the form.
2. Save a profile, and [create a user upgrade](../../../manual/running/members/user-upgrades/create-a-user-upgrade.md) that uses it.
3. As a test member, buy the upgrade and pay in the gateway's test mode.
4. Go to **Logs > Miscellaneous > Payment provider log**. The newest entry is "Payment received, upgraded/extended.", and the member has the upgrade. If there's no entry, the callback didn't reach the board.
5. Refund the payment at the gateway. The log shows "Payment refunded/reversed, downgraded."
6. Send a copy of the callback with a wrong signature. It's logged as an error, and nothing is delivered.

## Undo the change

1. Move anything for sale to another payment profile (for user upgrades, [edit each upgrade](../../../manual/running/members/user-upgrades/create-a-user-upgrade.md) and change **Payment profile**), and cancel any subscriptions at the gateway.

2. Delete the payment profiles that use the provider.

3. Run your uninstall step. Afterward, the gateway's later messages, such as refunds, get the answer "Unknown payment provider." and do nothing, and the provider's past entries no longer show in the payment provider log.

   ```bash
   php cmd.php xf-addon:uninstall-step Demo/Example 1
   ```

## Related

- [Add a purchasable item type](./add-a-purchasable.md): sell something other than user upgrades
- [Look up a payment](../../../manual/running/members/user-upgrades/look-up-a-payment.md): the payment provider log
- [Make outbound HTTP requests](../files-and-http/make-http-requests.md)
- [Security in add-ons](../../concepts/architecture/security.md)
