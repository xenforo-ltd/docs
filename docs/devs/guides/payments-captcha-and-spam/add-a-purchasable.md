---
title: Add a purchasable item type
description: Sell something other than user upgrades through XenForo's payment system by adding a purchasable type.
type: how-to
covers:
  - extension-point:XF:purchasable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

XenForo's payment system can sell anything, but the only thing it sells by itself is [user upgrades](../../../manual/concepts/members/user-upgrades-and-payments.md). To sell something else, such as an item in your add-on, add a purchasable type: a class that says what's for sale and what happens when it's paid for. As an add-on developer, you write no payment code. Buyers can pay with every [payment provider](./add-a-payment-provider.md) the board has, such as Stripe or PayPal.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the thing you sell. An [entity](../../concepts/data/entities-finders-repositories.md) is the class for a database record. The examples use `Demo\Example:Item`, and need three more columns than that guide adds: `price` (a `FLOAT`), `currency` (a string, for a code such as `USD`) and `payment_profile_ids` (a `LIST_COMMA`). [Entity column types](../../reference/entity-column-types.md) explains each type.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows an item. The examples use the route `demo-items`.
- [Configure a payment profile](../../../manual/running/members/user-upgrades/configure-a-payment-profile.md) that uses the provider's test mode, and put its ID in an item's `payment_profile_ids`. This needs the **Manage payment providers** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md), and checking the logs needs **View logs**.
- Use a development board that the provider can reach from the internet. Otherwise, payment confirmations don't arrive.

## Steps

### Register the type

1. In your Setup class, create a table that records who bought what, and add the type to XenForo's table. The type ID can have up to 50 characters. The examples use `demo_item`. If your class already has steps with these numbers, use the next free ones:

   ```php
   public function installStep1()
   {
       $this->schemaManager()->createTable('demo_item_purchase', function (\XF\Db\Schema\Create $table)
       {
           $table->addColumn('item_id', 'int');
           $table->addColumn('user_id', 'int');
           $table->addColumn('purchase_date', 'int');
           $table->addPrimaryKey(['item_id', 'user_id']);
       });
   }

   public function installStep2()
   {
       $this->db()->insert('xf_purchasable', [
           'purchasable_type_id' => 'demo_item',
           'purchasable_class' => 'Demo\Example:Item',
           'addon_id' => 'Demo/Example',
       ]);
   }

   public function uninstallStep1()
   {
       $this->db()->delete('xf_purchasable', 'purchasable_type_id = ?', 'demo_item');
       $this->schemaManager()->dropTable('demo_item_purchase');
   }
   ```

   `Demo\Example:Item` here is [short for](../../concepts/architecture/class-names.md) the class `Demo\Example\Purchasable\Item`. Don't leave out `addon_id`: without it, XenForo says "Items of this type cannot be purchased at the moment."

2. Run both install steps in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   php cmd.php xf-addon:install-step Demo/Example 2
   ```

   Each command reports `done.` after the name of the method it ran.

### Describe the purchase

Create `Purchasable/Item.php` in your add-on's directory. The delivery methods come in the next task:

```php
<?php

namespace Demo\Example\Purchasable;

use XF\Entity\PaymentProfile;
use XF\Entity\User;
use XF\Http\Request;
use XF\Payment\CallbackState;
use XF\Purchasable\AbstractPurchasable;
use XF\Purchasable\Purchase;

class Item extends AbstractPurchasable
{
    public function getTitle()
    {
        return \XF::phrase('demo_example_items');
    }

    public function getPurchaseFromRequest(Request $request, User $purchaser, &$error = null)
    {
        $profileId = $request->filter('payment_profile_id', 'uint');
        $profile = \XF::em()->find(PaymentProfile::class, $profileId);
        if (!$profile || !$profile->active)
        {
            $error = \XF::phrase('please_choose_valid_payment_profile_to_continue_with_your_purchase');
            return false;
        }

        $extraData = ['item_id' => $request->filter('item_id', 'uint')];

        return $this->getPurchaseFromExtraData($extraData, $profile, $purchaser, $error);
    }

    public function getPurchaseFromExtraData(array $extraData, PaymentProfile $paymentProfile, User $purchaser, &$error = null)
    {
        if (!$purchaser->user_id)
        {
            $error = \XF::phrase('login_required');
            return false;
        }

        $item = $this->getPurchasableFromExtraData($extraData)['purchasable'];
        if (!$item || !$item->canPurchase())
        {
            $error = \XF::phrase('this_item_cannot_be_purchased_at_moment');
            return false;
        }

        if (!in_array($paymentProfile->payment_profile_id, $item->payment_profile_ids))
        {
            $error = \XF::phrase('selected_payment_profile_is_not_valid_for_this_purchase');
            return false;
        }

        return $this->getPurchaseObject($paymentProfile, $item, $purchaser);
    }

    public function getPurchasableFromExtraData(array $extraData)
    {
        $item = \XF::em()->find('Demo\Example:Item', $extraData['item_id']);

        return [
            'link' => $item ? $this->getItemLink($item) : '',
            'title' => $item ? $item->title : '',
            'purchasable' => $item,
        ];
    }

    public function getPurchaseObject(PaymentProfile $paymentProfile, $purchasable, User $purchaser)
    {
        $purchase = new Purchase();

        $purchase->title = $purchasable->title . ' (' . $purchaser->username . ')';
        $purchase->cost = $purchasable->price;
        $purchase->currency = $purchasable->currency;
        $purchase->purchaser = $purchaser;
        $purchase->paymentProfile = $paymentProfile;
        $purchase->purchasableTypeId = $this->purchasableTypeId;
        $purchase->purchasableId = $purchasable->item_id;
        $purchase->purchasableTitle = $purchasable->title;
        $purchase->extraData = ['item_id' => $purchasable->item_id];
        $purchase->returnUrl = $this->getItemLink($purchasable);
        $purchase->cancelUrl = $this->getItemLink($purchasable);

        return $purchase;
    }

    protected function getItemLink($item)
    {
        return \XF::app()->router('public')->buildLink('canonical:demo-items', $item);
    }

    // Add the delivery methods here
}
```

`canPurchase()` is a method you add to your entity. Return `false` when the item isn't for sale, or the visitor already has it.

XenForo saves `extraData` with the purchase, and passes it back when it needs to find the item again. The array that `getPurchasableFromExtraData()` returns must have all three keys, even when the item has been deleted, because XenForo reads them, for example in the payment log.

### Deliver what was bought

Add these methods to the class:

```php
public function validatePurchasable(CallbackState $state, &$error = null): bool
{
    $extraData = $state->getPurchaseRequest()->extra_data;
    if (!$this->getPurchasableFromExtraData($extraData)['purchasable'])
    {
        $error = "Item $extraData[item_id] no longer exists.";
        return false;
    }

    return true;
}

public function completePurchase(CallbackState $state)
{
    $purchaseRequest = $state->getPurchaseRequest();

    \XF::db()->insert('demo_item_purchase', [
        'item_id' => $purchaseRequest->extra_data['item_id'],
        'user_id' => $purchaseRequest->user_id,
        'purchase_date' => \XF::$time,
    ], false, 'purchase_date = VALUES(purchase_date)');

    $state->logType = 'payment';
    $state->logMessage = 'Payment received, item delivered.';
}

public function reversePurchase(CallbackState $state)
{
    $purchaseRequest = $state->getPurchaseRequest();

    \XF::db()->delete('demo_item_purchase', 'item_id = ? AND user_id = ?', [
        $purchaseRequest->extra_data['item_id'],
        $purchaseRequest->user_id,
    ]);

    $state->logType = 'cancel';
    $state->logMessage = 'Payment refunded or reversed, item removed.';
}

public function getPurchasablesByProfileId($profileId)
{
    $finder = \XF::finder('Demo\Example:Item');
    $column = $finder->columnSqlName('payment_profile_ids');
    $items = $finder->whereSql("FIND_IN_SET({$finder->quote($profileId)}, $column)")->fetch();

    $output = [];
    foreach ($items AS $item)
    {
        $output['demo_item_' . $item->item_id] = [
            'title' => $item->title,
            'link' => $this->getItemLink($item),
        ];
    }

    return $output;
}
```

- `completePurchase()` runs when a payment arrives, and again if a refund or dispute is later canceled. Make sure that running it twice does no harm.
- Always set `logType` to `payment` or `cancel` when you've acted. XenForo finds a repeated callback by its log entry, so without one, the same payment can be delivered twice.
- `getPurchasablesByProfileId()` stops administrators from deleting a payment profile that your items use.

### Write the receipt

After a payment, XenForo emails the buyer a receipt from an email template named `payment_received_receipt_` followed by your type ID. [Add the template](../templates/add-a-template.md) `payment_received_receipt_demo_item` with the type `email`, and its [phrases](../templates/add-a-phrase.md):

```html
<mail:subject>{{ phrase('demo_example_receipt_for_x', {'title': $purchasable.title}) }}</mail:subject>

<p>{{ phrase('demo_example_thank_you_for_buying_x', {'title': $purchasable.title}) }}</p>

<p>
    <a href="{$purchasable.link}">{$purchasable.title}</a>:
    {{ $purchaseRequest.cost_amount|currency($purchaseRequest.cost_currency) }}
</p>
```

### Add the purchase form

1. In the controller action that shows the item, get the payment profiles that it accepts, and pass them to the template as `profiles`:

   ```php
   $paymentRepo = $this->repository(\XF\Repository\PaymentRepository::class);
   $profiles = array_intersect_key(
       $paymentRepo->getPaymentProfileTitlePairs(),
       array_flip($item->payment_profile_ids)
   );
   ```

2. In the item's template, add the form:

   ```html
   <xf:if is="$item.canPurchase()">
       <xf:js src="xf/payment.js" min="1" />

       <xf:form action="{{ link('purchase', {'purchasable_type_id': 'demo_item'}, {'item_id': $item.item_id}) }}"
           ajax="true" data-xf-init="payment-provider-container">
           <xf:select name="payment_profile_id">
               <xf:options source="$profiles" />
           </xf:select>
           <xf:button type="submit" icon="purchase" />

           <div class="js-paymentProviderReply-demo_item{$item.item_id}"></div>
       </xf:form>
   </xf:if>
   ```

   Some providers put their own form in the empty `<div>`. Its class must end with your type ID followed by the `purchasableId` you set in `getPurchaseObject()`.

### Sell for a length of time

To charge the buyer repeatedly, set three more properties of the purchase: `recurring` to `true`, `lengthAmount` to a number, and `lengthUnit` to `day`, `week`, `month` or `year`. Not every provider can do it, so when an administrator prices an item, check each profile with `$profile->supportsRecurring($unit, $amount)`.

XenForo then calls `completePurchase()` for every payment. It doesn't track when a purchase runs out: store an end date, extend it with each payment, and remove access with a [cron entry](../jobs-and-commands/add-a-cron-entry.md). To let members cancel, show the output of `$handler->renderCancellationTemplate($purchaseRequest)`, where `$handler` comes from the payment profile's `getPaymentHandler()`. Also override `isCancelled()` and `processCancellation()` in your class. `src/XF/Purchasable/UserUpgrade.php` is an example.

## Check that it worked

1. As a test member, open the item, select **Purchase** and pay in the provider's test mode.
2. Go to **Logs > Miscellaneous > Payment provider log**. The newest entry is "Payment received, item delivered.", and the member has a row in `demo_item_purchase`. If there's no entry, see [Payments aren't upgrading accounts](../../../manual/troubleshooting/features/payments-not-processing.md): the causes are the same.
3. Check that the receipt arrived. If it didn't, look in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md) for "Error when sending payment receipt".
4. Refund the payment at the provider, and check that the row is gone.

## Undo the change

1. Take the form off your page.

2. If you sold anything with repeat payments, cancel the subscriptions at the provider, because after the next step XenForo no longer acts on their payments or on refunds.

   :::danger
   The uninstall step deletes the record of who bought what. This can't be undone.
   :::

3. Run the uninstall step:

   ```bash
   php cmd.php xf-addon:uninstall-step Demo/Example 1
   ```

Entries for past purchases stay in the payment provider log, but opening one causes an error, because the type no longer exists.

## Related

- [Add a payment provider](./add-a-payment-provider.md)
- [Register cookies with cookie consent](./register-cookies.md): some providers set cookies on the page with the form
- [Look up a payment](../../../manual/running/members/user-upgrades/look-up-a-payment.md)
- [Send an alert](../alerts-and-email/send-an-alert.md): tell the buyer that the item is ready
