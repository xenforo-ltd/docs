---
title: Configure a connected account provider
description: Let members register and log in with an account from another site, then test that the provider works.
type: how-to
covers:
  - acp-task:XF:configure-a-connected-account-provider
  - acp-navigation:XF:connectedAccountProviders
  - route:XF:admin:connected-accounts
replaces:
  - /manual/configuration/connected-accounts
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A [connected account](../../../concepts/members/connected-accounts.md) lets people register and log in to your board with an account from another service, called a provider, such as Google or Facebook. To offer one, you register your board with the provider as an application (often shortened to "app"), then enter the details it gives you in XenForo. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- You need an account with the provider. Some charge for it, or review your application before other people can use it.

- Check that **Board URL** in **Setup > Options > Basic options** is the address visitors use. XenForo builds the redirect URL from it: the address the provider sends people back to. For every provider, that's your Board URL followed by `/connected_account.php`:

  ```text
  https://example.com/community/connected_account.php
  ```

## Steps

1. Create an application with the provider, and give it your redirect URL. The guide for each provider links to its instructions and lists the values to bring back:

   - [Apple](./log-in-with-apple.md)
   - [Facebook](./log-in-with-facebook.md)
   - [GitHub](./log-in-with-github.md)
   - [Google](./log-in-with-google.md)
   - [LinkedIn](./log-in-with-linkedin.md)
   - [Microsoft](./log-in-with-microsoft.md)
   - [X (Twitter)](./log-in-with-x.md)
   - [Yahoo](./log-in-with-yahoo.md)
   - [Another XenForo board](./log-in-with-xenforo.md)

2. In the admin control panel, go to **Setup > Service providers > Connected accounts**.

3. Select the provider, enter the values and select **Save**. The provider moves to **Active providers**, and its button appears on your board straight away.

## Check that it worked

Test the provider with your own account there:

1. In the **Connected accounts** list, select **Test provider** next to it.
2. Check that the redirect URL shown is one you gave the provider, then select **Test**.
3. Log in to the provider if it asks, and approve the request.

You should return to the admin control panel and see "Test passed!" with the details the provider shared. The test doesn't link the account to yours.

If you see an error instead, compare the values and the redirect URL with those at the provider. The redirect URL must match exactly, including `https://` and any `www`.

Then open your board's login page in a private browser window. The provider's button is next to **Log in using**.

## Undo the change

1. In the **Connected accounts** list, select the delete icon (**Deactivate**) next to the provider.

   :::danger
   Deactivating removes the provider's button and erases the values you entered, so keep a copy if you may want them again. Members can no longer log in with that provider. Those who never set a password have to [reset their password](../../../using/account/reset-your-password.md) before they can log in, so warn them first.
   :::

2. Select **Deactivate** to confirm.

Members' links to the provider are kept, and work again if you enter the details of the same application.

## Related

- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): what members do
- [Configure registration](./configure-registration.md): the rules that also apply to people who register this way
- [Create an OAuth2 client](../../communication-and-seo/integrations/create-an-oauth2-client.md): the opposite, letting another application use accounts on your board
