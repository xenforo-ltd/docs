---
title: Add a connected account provider
description: Let users log in with another service by adding a connected account provider and its provider data class.
type: how-to
covers:
  - extension-point:XF:connected-account-provider
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [connected account](../../../manual/concepts/members/connected-accounts.md) lets people register and log in with an account on another site, called the provider. XenForo supports Google, Apple and several others. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, add a provider for any other site that offers login through OAuth 2, such as your organization's own login service.

You write three classes: the provider, with its settings; the service, which talks to the site; and the provider data, which reads the person's details. XenForo provides the buttons, the registration form and the account pages.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example` and the provider ID `demo_id`.
- From the site's documentation, find its authorization URL, its token URL, the URL that returns the person's details, and the scopes (the kinds of access) to ask for.
- Register an application with the site. Its redirect URL is your **Board URL**, set in **Setup > Options > Basic options**, followed by `/connected_account.php`. Keep the client ID and client secret that the site gives you.

## Steps

### Write the classes

1. In `src/addons/Demo/Example`, create the service, `ConnectedAccount/Service/DemoIdService.php`:

   ```php
   <?php

   namespace Demo\Example\ConnectedAccount\Service;

   use OAuth\Common\Http\Exception\TokenResponseException;
   use OAuth\Common\Http\Uri\Uri;
   use OAuth\OAuth2\Service\AbstractService;
   use OAuth\OAuth2\Token\StdOAuth2Token;

   class DemoIdService extends AbstractService
   {
       public const SCOPE_PROFILE = 'profile';
       public const SCOPE_EMAIL = 'email';

       public function getAuthorizationEndpoint()
       {
           return new Uri('https://id.example.com/oauth2/authorize');
       }

       public function getAccessTokenEndpoint()
       {
           return new Uri('https://id.example.com/oauth2/token');
       }

       protected function getAuthorizationMethod()
       {
           return static::AUTHORIZATION_METHOD_HEADER_BEARER;
       }

       protected function parseAccessTokenResponse($responseBody)
       {
           $data = json_decode($responseBody, true);
           if (!is_array($data) || empty($data['access_token']))
           {
               throw new TokenResponseException('Unable to retrieve a token');
           }

           $token = new StdOAuth2Token();
           $token->setAccessToken($data['access_token']);
           $token->setLifetime($data['expires_in'] ?? null);

           return $token;
       }
   }
   ```

   The parent class comes from the OAuth library that XenForo includes. It accepts only scopes that are constants of the class. The library already has services for some sites, in `src/vendor/lusitanian/oauth/src/OAuth/OAuth2/Service`. If yours is there, use that class instead of writing one.

2. Create the provider data class, `ConnectedAccount/ProviderData/DemoIdProviderData.php`. Each method returns one detail from the site's response:

   ```php
   <?php

   namespace Demo\Example\ConnectedAccount\ProviderData;

   use XF\ConnectedAccount\ProviderData\AbstractProviderData;

   class DemoIdProviderData extends AbstractProviderData
   {
       public function getDefaultEndpoint()
       {
           return 'https://id.example.com/api/me';
       }

       public function getProviderKey()
       {
           return $this->requestFromEndpoint('id');
       }

       public function getUsername()
       {
           return $this->requestFromEndpoint('name');
       }

       public function getEmail()
       {
           return $this->requestFromEndpoint('email');
       }

       public function isEmailVerified(): bool
       {
           return $this->requestFromEndpoint('email_verified') === true;
       }

       public function getAvatarUrl()
       {
           return $this->requestFromEndpoint('picture');
       }
   }
   ```

   `getProviderKey()` identifies the account at every login, so return an ID that never changes and is never given to someone else, not a name or an email address. You can also add `getLocation()`, and `getDob()` for a date of birth.

   :::warning
   Return `true` from `isEmailVerified()` only if the site says that it has checked the address. A new member then skips your board's email confirmation, so a wrong answer lets someone register with an address that isn't theirs. Without this method, that confirmation still applies.
   :::

3. Create the provider, `ConnectedAccount/Provider/DemoIdProvider.php`:

   ```php
   <?php

   namespace Demo\Example\ConnectedAccount\Provider;

   use Demo\Example\ConnectedAccount\ProviderData\DemoIdProviderData;
   use Demo\Example\ConnectedAccount\Service\DemoIdService;
   use XF\ConnectedAccount\Provider\AbstractProvider;
   use XF\Entity\ConnectedAccountProvider;

   class DemoIdProvider extends AbstractProvider
   {
       public function getOAuthServiceName()
       {
           return DemoIdService::class;
       }

       public function getProviderDataClass()
       {
           return DemoIdProviderData::class;
       }

       public function getDefaultOptions()
       {
           return ['client_id' => '', 'client_secret' => ''];
       }

       public function getOAuthConfig(ConnectedAccountProvider $provider, $redirectUri = null)
       {
           return [
               'key' => $provider->options['client_id'],
               'secret' => $provider->options['client_secret'],
               'scopes' => ['profile', 'email'],
               'redirect' => $redirectUri ?: $this->getRedirectUri($provider),
           ];
       }

       public function getIconClass(): ?string
       {
           return 'fas fa-id-card';
       }
   }
   ```

   Every option in `getDefaultOptions()` is required. The provider is off until an administrator has filled them all in. To allow an empty one, override `verifyConfig()` and `isConfigured()`.

### Add the templates and phrases

1. [Add three templates](../templates/add-a-template.md). Their names must end in your provider ID.

   The admin template `connected_account_provider_demo_id` is the settings form:

   ```html
   <xf:textboxrow name="options[client_id]" value="{$options.client_id}"
       label="{{ phrase('client_id') }}" hint="{{ phrase('required') }}" />

   <xf:textboxrow name="options[client_secret]" value="{$options.client_secret}"
       label="{{ phrase('client_secret') }}" hint="{{ phrase('required') }}" />
   ```

   The admin template `connected_account_provider_test_demo_id` is shown before and after a test:

   ```html
   <xf:if is="!$providerData">
       <xf:macro id="connected_account_provider_test_macros::explain"
           arg-providerTitle="{$provider.title}"
           arg-keyName="{{ phrase('client_id') }}"
           arg-keyValue="{$provider.options.client_id}" />
   <xf:else />
       <xf:macro id="connected_account_provider_test_macros::success" />
       <xf:macro id="connected_account_provider_test_macros::display_name"
           arg-name="{$providerData.username}" />
       <xf:macro id="connected_account_provider_test_macros::email"
           arg-email="{$providerData.email}" />
   </xf:if>
   ```

   The public template `connected_account_associated_demo_id` shows a linked account to the member. The details are empty once the access token has expired, so give it something else to show:

   ```html
   <div>{{ $providerData.username ?: phrase('account_associated') }}</div>
   ```

2. [Add two phrases](../templates/add-a-phrase.md): `con_acc.demo_id` for the provider's name, and `con_acc_desc.demo_id` for a description at the top of its settings page.

### Register the provider

1. Add the provider to the database in your Setup class:

   ```php
   use XF\Entity\ConnectedAccountProvider;
   use XF\Finder\UserConnectedAccountFinder;
   ```

   ```php
   public function installStep1()
   {
       $provider = $this->app->em()->create(ConnectedAccountProvider::class);
       $provider->provider_id = 'demo_id';
       $provider->provider_class = 'Demo\Example:Provider\DemoIdProvider';
       $provider->display_order = 100;
       $provider->save();
   }

   public function uninstallStep1()
   {
       $provider = $this->app->em()->find(ConnectedAccountProvider::class, 'demo_id');
       if ($provider)
       {
           $provider->delete();
       }

       $accounts = $this->app->finder(UserConnectedAccountFinder::class)
           ->where('provider', 'demo_id')
           ->fetch(500);

       foreach ($accounts AS $account)
       {
           $account->delete();
       }

       return $accounts->count() ? [] : null;
   }
   ```

   `Demo\Example:Provider\DemoIdProvider` is short for `Demo\Example\ConnectedAccount\Provider\DemoIdProvider`. The provider ID can have up to 25 letters, numbers and underscores. The uninstall step uses a [finder](../../concepts/data/entities-finders-repositories.md) to unlink members' accounts, in batches of 500. If your class already has an `installStep1()` or `uninstallStep1()`, use the next free number.

2. Run the install step in the board's root directory, where `cmd.php` is. For boards that already have your add-on, register the provider in an upgrade step too.

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   ```

   The output is `Running Setup class method installStep1()... done.`

## Check that it worked

1. In the admin control panel, go to **Setup > Service providers > Connected accounts** and select your provider. Enter the values from the site, then select **Save**.
2. Select **Test provider** next to it, then **Test**. After you log in to the site, you see "Test passed!" and your details.
3. Log out of the board. Your provider's button is on the login form, next to **Log in using**.

If the test stops with "An error occurred while connecting with", followed by your provider's name, before you reach the site, look at **Logs > Errors > Server error log**. XenForo refuses to start if the service's authorization URL leaves out the `state` value, which protects the login from forged responses. A service that overrides `getAuthorizationUri()` must pass on every parameter it's given.

## Undo the change

:::danger
The uninstall step unlinks the provider from every member who uses it. This can't be undone. Members who never set a password must reset it before they can log in, unless they have a passkey or another connected account.
:::

```bash
php cmd.php xf-addon:uninstall-step Demo/Example 1
```

Then delete the classes, the templates, the phrases and the Setup steps.

## Related

- [Configure a connected account provider](../../../manual/running/members/registration-and-login/configure-a-connected-account-provider.md): what administrators do with your provider
- [Set up login with another XenForo board](../../../manual/running/members/registration-and-login/log-in-with-xenforo.md): needs no code
- [Use icons in an add-on](../templates/use-icons.md)
