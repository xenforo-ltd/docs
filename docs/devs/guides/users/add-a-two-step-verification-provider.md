---
title: Add a two-step verification provider
description: Add a two-step verification method by writing a TFA provider class.
type: how-to
covers:
  - extension-point:XF:tfa-provider
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

[Two-step verification](../../../manual/concepts/members/two-step-verification.md) asks a member for a second proof of who they are after their password. XenForo comes with app codes, email codes and passkeys. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, add a provider to offer another method. This example sends a code by text message.

XenForo's code calls this TFA, for two-factor authentication. Your class creates and checks the proof. XenForo provides the pages, creates backup codes, and limits wrong attempts at login to four in a minute or eight in five minutes.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- [Add an option](../options-and-permissions/add-an-option.md) for your service's API key. The example uses `demoExampleSmsKey`.
- [Add a custom user field](../../../manual/running/members/profiles-and-trophies/add-a-custom-user-field.md) with the ID `phone`, where members enter their number.

## Steps

1. Create the class in your add-on's `Tfa` folder, here `src/addons/Demo/Example/Tfa/Sms.php`:

   ```php
   <?php

   namespace Demo\Example\Tfa;

   use GuzzleHttp\Exception\TransferException;
   use XF\Entity\User;
   use XF\Http\Request;
   use XF\PrintableException;
   use XF\Tfa\AbstractProvider;

   class Sms extends AbstractProvider
   {
       public function isUsable()
       {
           return !empty(\XF::options()->demoExampleSmsKey);
       }

       public function meetsRequirements(User $user, &$error)
       {
           if (!$user->Profile->custom_fields->getFieldValue('phone'))
           {
               $error = \XF::phrase('demo_example_enter_phone_number_first');
               return false;
           }

           return true;
       }

       public function generateInitialData(User $user, array $config = [])
       {
           return ['phone' => $user->Profile->custom_fields->getFieldValue('phone')];
       }

       public function trigger($context, User $user, array &$config, Request $request)
       {
           if (!empty($config['codeGenerated']) && time() - $config['codeGenerated'] < 60)
           {
               return [];
           }

           $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
           $this->sendCode($config['phone'], $code);

           $config['code'] = $code;
           $config['codeGenerated'] = time();

           return [];
       }

       public function render($context, User $user, array $config, array $triggerData)
       {
           return \XF::app()->templater()->renderTemplate('public:demo_example_two_step_sms', [
               'context' => $context,
           ]);
       }

       public function verify($context, User $user, array &$config, Request $request)
       {
           if (empty($config['code']) || time() - $config['codeGenerated'] > 900)
           {
               return false;
           }

           if (!hash_equals($config['code'], $request->filter('code', 'str')))
           {
               return false;
           }

           unset($config['code'], $config['codeGenerated']);

           return true;
       }

       protected function sendCode(string $phone, string $code): void
       {
           try
           {
               \XF::app()->http()->client()->post('https://sms.example.com/messages', [
                   'headers' => ['Authorization' => 'Bearer ' . \XF::options()->demoExampleSmsKey],
                   'json' => ['to' => $phone, 'text' => $code],
               ]);
           }
           catch (TransferException $e)
           {
               \XF::logException($e, false, 'Text message error: ');
               throw new PrintableException(\XF::phrase('something_went_wrong_please_try_again'));
           }
       }
   }
   ```

   [How XenForo calls the class](#how-xenforo-calls-the-class) explains the methods.

2. [Add the public template](../templates/add-a-template.md) `demo_example_two_step_sms`. XenForo supplies the form and the button around it:

   ```html
   <xf:inforow>{{ phrase('demo_example_text_message_sent') }}</xf:inforow>

   <xf:textboxrow name="code" autofocus="autofocus" inputmode="numeric" pattern="[0-9]*"
       autocomplete="one-time-code" label="{{ phrase('verification_code') }}" />
   ```

3. [Add the phrases](../templates/add-a-phrase.md) `demo_example_enter_phone_number_first` and `demo_example_text_message_sent`, and two that name the method on XenForo's pages. The titles of those two are `tfa.` and `tfa_desc.` followed by the provider ID:

   ```bash
   php cmd.php xf-make:phrase Demo/Example:tfa.demo_sms --text="Text message"
   php cmd.php xf-make:phrase Demo/Example:tfa_desc.demo_sms \
     --text="This sends a code to your phone when you log in."
   ```

4. Register the provider in your Setup class, with `use XF\Finder\UserTfaFinder;` at the top. If the class already has an `installStep1()` or `uninstallStep1()`, use the next free number. The provider ID can have up to 25 letters, numbers and underscores:

   ```php
   public function installStep1()
   {
       $this->db()->insert('xf_tfa_provider', [
           'provider_id' => 'demo_sms',
           'provider_class' => 'Demo\Example:Sms',
           'priority' => 20,
           'active' => 1,
       ]);
   }

   public function uninstallStep1()
   {
       $this->db()->delete('xf_tfa_provider', "provider_id = 'demo_sms'");

       $userEntries = $this->app->finder(UserTfaFinder::class)
           ->where('provider_id', 'demo_sms')
           ->fetch(500);

       foreach ($userEntries AS $userEntry)
       {
           $userEntry->delete();
       }

       return $userEntries->count() ? [] : null;
   }
   ```

   `Demo\Example:Sms` is short for `Demo\Example\Tfa\Sms`. `priority` is the method's **Display order** in the admin control panel: methods with lower numbers are offered first. The uninstall step uses a [finder](../../concepts/data/entities-finders-repositories.md) to remove the method from members, in batches of 500.

5. Run the install step in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   ```

   The output is `Running Setup class method installStep1()... done.`

If your add-on is already on other boards, register the provider in an upgrade step too.

### How XenForo calls the class

`$context` is `setup` when a member turns the method on, and `login` when they log in. `$config` is the data stored for that member and method.

| Method | When it runs |
| --- | --- |
| `meetsRequirements()` | Before setup. Return `false` and set `$error` to refuse |
| `generateInitialData()` | At the start of setup. Returns the first `$config` |
| `trigger()` | Each time the setup or login page opens. Its return value goes to `render()` as `$triggerData` |
| `render()` | After `trigger()`. Returns the HTML of the fields |
| `verify()` | When the member submits the form. Return `true` to accept |

XenForo saves changes to `$config` after `trigger()`, and after `verify()` only if it returns `true`. The example removes a used code, so that it can't be used twice, and sends at most one text a minute at login, because reloading the page runs `trigger()` again.

At login, `verify()` runs while the member's rows in the database are locked. If it has to ask another service for the answer, override `isVerificationRemote()` to return `true`. XenForo then calls it before taking the lock, and that service must make sure that a code works only once.

If setup needs more than one page, override `requiresConfig()` and `handleConfig()`. For settings of your own on the provider's page in the admin control panel, override `renderOptions()` and `verifyOptions()`.

## Check that it worked

1. In the admin control panel, go to **Setup > Service providers > Two-step verification**. Your method is under **Active providers**. If it's under **Inactive providers**, `isUsable()` returned `false`. If there's a row with no name there instead, XenForo can't find the class.
2. On the board, [turn the method on](../../../manual/using/account/two-step-verification.md) for a test member who has a confirmed email address and a number in the `phone` field.
3. Log out, then log in as that member. XenForo asks for the code after the password.

## Undo the change

:::danger
The uninstall step removes the method from every member who uses it. Members with no other method then log in with their password alone. This can't be undone.
:::

```bash
php cmd.php xf-addon:uninstall-step Demo/Example 1
```

Then delete the class, the template, the phrases and the Setup steps.

## Related

- [Configure two-step verification methods](../../../manual/running/members/registration-and-login/configure-two-step-verification-methods.md): what administrators can change
- [Make outbound HTTP requests](../files-and-http/make-http-requests.md)
- [Add a connected account provider](./add-a-connected-account-provider.md): log in with an account on another site
