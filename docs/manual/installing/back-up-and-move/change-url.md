---
title: Change your board's domain or folder
description: Move your board to a new address, update the settings that depend on it, and redirect visitors from the old one.
type: how-to
covers:
  - acp-task:XF:change-url
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it. To use your own domain, see [Connect your own domain to a Cloud site](../../xenforo-cloud/subscription/connect-your-own-domain.md).
:::

Your [board](../../concepts/board/index.md)'s address can change in two ways: a different domain, such as from `old.example.com` to `www.example.com`, or a different folder, such as from `/forum` to `/community`. You then tell XenForo the new address, update the services that know the old one, and redirect old links. You need access to the server and the **Manage options** and **Rebuild caches** [administrator permissions](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](./back-up.md).
- For a new domain, point its DNS records at your server and set up HTTPS for it.
- Make sure you can log in to the [admin control panel](../../running/system/admin-control-panel/index.md) with a password. A [passkey](../../using/account/passkeys.md) belongs to one domain and stops working when the domain changes. If it's your only [second step](../../concepts/members/two-step-verification.md), have your backup codes ready.
- Tell your members. After a change of domain, they usually have to log in again, replace their passkeys and turn [push notifications](../../using/notifications/push-notifications.md) back on. Those who use a passkey as their second step need a backup code or another method.

## Steps

### Move the board to the new address

1. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md).
2. For a new domain, set the web server to serve the board's folder at the new domain. Keep the old domain pointed at the same folder if you can. For a new folder, rename or move the board's folder on the server.
3. If you use Apache and the `.htaccess` file in the board's folder has a `RewriteBase` line without a `#` in front, change it to the new folder.
4. If `src/config.php` contains the old domain or folder, for example in a [cookie setting](../config/security.md) or a [file path](../config/file-storage.md), [edit it](../config/edit-config-php.md).
5. If XenForo has a [server cron job](../server/set-up-cron-job.md), update the path or address in it.

### Tell XenForo the new address

1. Open the admin control panel at the new address: add `/admin.php` to it.
2. Go to **Setup > Options > Basic options**. Set **Board URL** to the new address, without a `/` at the end. The text below the box suggests the address you're using now.
3. On the same page, correct any other field that contains the old address, such as **Home page URL**, then select **Save**.
4. Go to **Tools > Data maintenance > Rebuild caches** and run **Rebuild sitemap**, so that search engines get the new addresses.
5. [Open the board](../../running/system/logs-and-maintenance/close-the-board.md) again.

### Redirect the old address

- **Old domain, same folder on the server:** turn on **Enable board URL canonicalization** in **Setup > Options > Basic options**. It's an [advanced option](../../running/system/admin-control-panel/show-advanced-options.md). XenForo then sends visitors from the old domain to the same page on the new one.

- **Old folder, or a domain on another server:** set up a permanent (301) redirect in the web server. On Apache, this line in the `.htaccess` file above the old folder redirects every page in it:

  ```apacheconf
  Redirect 301 /forum https://www.example.com/community
  ```

  See the instructions for [Apache](https://httpd.apache.org/docs/2.4/mod/mod_alias.html#redirect) or [nginx](https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return).

Keep the redirect for as long as you can. Links that members wrote in posts still contain the old address.

### Update other services

- **License:** [set your license's site URL](../../account/licenses/set-license-site-details.md) to the new address. Until they match, the upgrade check shows a warning.
- **Connected accounts:** change the redirect address at each provider your members [log in with](../../running/members/registration-and-login/configure-a-connected-account-provider.md).
- **Payments:** change the webhook address at each [payment provider](../../running/members/user-upgrades/configure-a-payment-profile.md) where you entered it yourself. If your PayPal payment profile has **Enable webhook verification** turned on, XenForo created that webhook: turn the option off and save the profile, then turn it on and save again. Payments for existing subscriptions may still be reported to the old address, so keep the old domain serving the board while they last.
- **CAPTCHA:** if your [CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md) keys are limited to a domain, add the new one.

## Check that it worked

1. Log out and open the board at the new address. Move between a few pages, and check that the address stays the same and that images appear.
2. Open an old link to a [thread](../../concepts/content/threads-and-posts.md). You should arrive at the same thread at the new address.
3. [Send a test email](../email/test-outbound-email.md), and log in with a connected account if you offer them.

## Undo the change

Turn off your redirects, move the folder or web server settings back, and set **Board URL** to the old address. If visitors are sent to an address that doesn't work, you can still open the admin control panel. See [The board redirects to the wrong address](../../troubleshooting/access/wrong-board-url.md).

## Related

- [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)
- [Set up friendly URLs](../server/set-up-friendly-urls.md)
- [You can't log in or stay logged in](../../troubleshooting/access/cannot-stay-logged-in.md)
