---
title: Authorize and revoke applications
description: Allow an outside application to access your account through OAuth, review what you have allowed and revoke it.
type: how-to
covers:
  - feature:XF:authorized-applications
  - route:XF:public:account/applications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 19
---

An application is another website, a mobile app or a program that can use your account on the board, with your agreement. For example, another site might let you log in with your account here, or an app might show you your threads. This works through OAuth2, a standard way to give access without sharing your password. Any member can authorize an application, see what they've allowed, and take the access back.

An administrator has to [register the application](../../running/communication-and-seo/integrations/create-an-oauth2-client.md) with the board first. To do the opposite, and log in here with an account from another service such as Google, see [Log in with a connected account](./log-in-with-a-connected-account.md).

## Steps

You authorize an application from the application itself, and revoke it from your account on the board.

### Authorize an application

1. In the application, choose to connect to the board or to log in with it. The application sends you to a page on the board. If you aren't logged in, log in.
2. Check the page before you agree:
   - **The name and description** should be those of the application you came from.
   - **Requested scopes** lists what it wants to do, such as "Covers reading user profile information." It may be able to do some of these things as you, such as posting threads.
   - **Redirect** shows where you go next.
   - **Logged in as** shows which account it will use. If it's the wrong one, select **Not you?** to log out.
3. Select **Authorize**, or **Deny** to refuse. Either way, you go back to the application.

You accept or refuse the whole list: you can't choose between the scopes.

### Revoke an application

Do this when you stop using an application, or no longer trust it.

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Account details**.
2. In the list of account pages beside your details, select **Applications**. On a narrow screen, select the **Your account** button above your details to open that list. If **Applications** isn't there, the board has no applications in use.
3. To see what an application is allowed to do, select its name.
4. Select **Revoke**, then **Revoke access**.

The application can't use your account from that moment. Anything it has already copied stays with it, so ask the people who run it if you want that deleted.

## Check that it worked

The **Applications** page lists the applications you've authorized. One you've revoked is gone from it.

## Undo the change

To restore an application you've revoked, connect from it again. Revoking doesn't block an application: it can ask again, but it gets access only if you select **Authorize**.

## Related

- [Log in with a connected account](./log-in-with-a-connected-account.md)
- [Change your password](./change-your-password.md)
- [Connect other systems to the board](../../running/communication-and-seo/integrations/index.md): how OAuth2 works, for administrators
