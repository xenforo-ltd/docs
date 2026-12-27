---
title: Call the REST API with OAuth2
description: Register an OAuth2 client and use the authorization code and refresh token flows to call the REST API on behalf of a user.
type: how-to
covers:
  - extension-point:XF:oauth2
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

OAuth2 is a standard way for a person to let an application use their account without giving it their password. Use it when your website or app acts for each member of a board, or lets them log in with their board account. The member agrees on the board, and your application gets an access token to call the [REST API](./index.md) as them. If your software only acts for the board itself, [an API key](./make-your-first-api-request.md) is simpler.

XenForo supports the authorization code flow, with PKCE (a one-time proof that the application finishing the flow is the one that started it), and refresh tokens.

## Before you start

An administrator has to [create an OAuth2 client](../../manual/running/communication-and-seo/integrations/create-an-oauth2-client.md), the board's record of your application. Tell them:

- **Whether it's confidential or public.** It's confidential if it runs on your server, where it can keep a secret. It's public if it runs on the member's device or in their browser.
- **Your redirect URIs**, the `http://` or `https://` addresses where members come back to your application. Schemes of your own, such as `example-app://`, aren't accepted. For an app on the member's own computer, register `http://127.0.0.1/callback`: XenForo then accepts any port on that address.
- **The [scopes](./index.md#scopes-and-permissions) you need**, such as `user:read` for the member's profile and email address.

They give you the client ID, the client secret if it's confidential, and the three endpoint addresses. The examples use `https://example.com` for the board and `https://app.example.net/callback` for the redirect URI. Replace them with your own addresses, and use the endpoint addresses you were given.

## Steps

### Get the member's agreement

1. Create two random values for this attempt, and keep them in the member's session. In PHP:

   ```php
   $state = bin2hex(random_bytes(16));
   $verifier = bin2hex(random_bytes(32));

   // Send this one with the member. Keep the verifier to yourself.
   $challenge = rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '=');
   ```

2. Send the member's browser to the authorization endpoint with these parameters, URL-encoded:

   | Parameter | Value |
   | --- | --- |
   | `response_type` | `code` |
   | `client_id` | Your client ID |
   | `redirect_uri` | A registered redirect URI, character for character |
   | `scope` | Scopes, separated by spaces |
   | `state` | `$state` |
   | `code_challenge` | `$challenge`. Required for public clients, and recommended for all. |
   | `code_challenge_method` | `S256` |

   ```text
   https://example.com/oauth2/authorize?response_type=code&client_id=<client-id>&redirect_uri=https%3A%2F%2Fapp.example.net%2Fcallback&scope=user%3Aread%20thread%3Aread&state=<state>&code_challenge=<challenge>&code_challenge_method=S256
   ```

   The member logs in if they need to, then sees your application's name and the scopes. XenForo leaves out scopes that your client isn't allowed.

3. When the member comes back to your redirect URI, check that `state` is the one you kept. If it isn't, stop. If there's an `error` parameter, there's no code: `access_denied` means that they selected **Deny**. Otherwise, read `code`.

### Exchange the code for tokens

4. From your application, send the code to the token endpoint with the same `redirect_uri`. The code works once, and only for 5 minutes. `<verifier>` is the value of `$verifier`:

   ```bash
   curl https://example.com/api/oauth2/token \
       -d grant_type=authorization_code \
       -d client_id=<client-id> \
       -d client_secret=<client-secret> \
       --data-urlencode redirect_uri=https://app.example.net/callback \
       -d code=<code> \
       -d code_verifier=<verifier>
   ```

   A public client leaves out `client_secret`. If you use an OAuth2 library, set it to send the client ID and secret in the request body: XenForo needs them there, even if they're also in an `Authorization: Basic` header.

   ```json
   {
       "access_token": "<access-token>",
       "refresh_token": "<refresh-token>",
       "token_type": "bearer",
       "expires_in": 7200,
       "scope": "user:read thread:read",
       "issue_date": 1798372800
   }
   ```

   Store both tokens as carefully as passwords. Check `scope`, because it can be less than you asked for.

### Call the API

5. Send the access token in the `Authorization` header. The request acts as the member, with their [permissions](../../manual/concepts/groups-and-permissions/permissions.md):

   ```bash
   curl -H 'Authorization: Bearer <access-token>' https://example.com/api/me/
   ```

   To let people log in to your application with their board account, use the `user_id` in this answer to recognize them. Usernames and email addresses can change.

### Get a new access token

6. When the access token expires, exchange the refresh token for a new pair. An access token lasts 2 hours, and after that, requests fail with the status 401 and the code `unauthorized`. A refresh token lasts 90 days.

   ```bash
   curl https://example.com/api/oauth2/token \
       -d grant_type=refresh_token \
       -d client_id=<client-id> \
       -d client_secret=<client-secret> \
       -d refresh_token=<refresh-token>
   ```

   Save both new tokens at once. The old pair stops working, even if the access token had time left, so don't let two processes refresh the same token. If the answer is `invalid_grant`, the refresh token has expired, been used or been revoked: ask the member to agree again.

## Check that it worked

The request to `/api/me/` returns the member who agreed. On the board, your application is in their [list of authorized applications](../../manual/using/account/authorized-applications.md).

If something fails, the token endpoint answers in the API's [own error format](./make-your-first-api-request.md#when-a-request-fails), not the one in the OAuth2 standard. The code is in `errors[0].code`:

| What you see | Cause |
| --- | --- |
| "The provided redirect URI is not valid or does not match a registered redirect URI." on the board | `redirect_uri` differs from the registered one, even by a `/` at the end |
| "No valid scopes were requested." on the board | `scope` is empty, or the client isn't allowed any of the scopes |
| `invalid_client` | The client ID or secret is wrong, or the client is turned off |
| `invalid_grant` | The code or refresh token has expired or was used, or `redirect_uri` or `code_verifier` doesn't match |
| `no_api_key_in_request`, though you sent a token | The web server removed the `Authorization` header before it reached XenForo. Apache can do this when it runs PHP as CGI. The board's `.htaccess` file has a line for it, turned off by default: remove the `#` in front of `RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]`. |

## Undo the change

When a member disconnects your application, revoke both tokens at the token revocation endpoint. This needs the client secret:

```bash
curl https://example.com/api/oauth2/revoke \
    -d client_id=<client-id> \
    -d client_secret=<client-secret> \
    -d token=<refresh-token> \
    -d token_type_hint=refresh_token
```

Then send the access token in the same way, with `token_type_hint=access_token`. Revoke both because an access token that has already expired doesn't take its refresh token with it. The answer is `"success": true` even if the token didn't exist.

Members can also [revoke your application](../../manual/using/account/authorized-applications.md) themselves, on the board.

## Related

- [API reference](/api): every endpoint and the scope it needs
- [Set up login with another XenForo board](../../manual/running/members/registration-and-login/log-in-with-xenforo.md): when the application is a XenForo board, no code is needed
- [OAuth 2.0 (RFC 6749)](https://www.rfc-editor.org/rfc/rfc6749) and [PKCE (RFC 7636)](https://www.rfc-editor.org/rfc/rfc7636): the standards
