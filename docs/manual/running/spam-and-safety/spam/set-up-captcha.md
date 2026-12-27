---
title: Set up CAPTCHA
description: Choose the test guests must pass to register, such as hCaptcha, Turnstile, reCAPTCHA or your own questions, and enter its keys.
type: how-to
covers:
  - acp-task:XF:set-up-captcha
replaces:
  - /manual/configuration/captcha
  - /manual/configuration/options-list/captcha
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A CAPTCHA is a short test that's hard for automated programs (bots) to pass. XenForo shows one to guests, mainly when they register, to keep spam accounts out. A new [board](../../../concepts/board/index.md) uses hCaptcha, which works without setup. Change it if spam accounts get through or you prefer another service. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Show advanced options](../../system/admin-control-panel/show-advanced-options.md). The CAPTCHA option is hidden until you do.

- Choose one type. You can use only one at a time:

  | Option | What you need |
  | --- | --- |
  | **Use hCaptcha** | Nothing. Your own keys from [hCaptcha](https://www.hcaptcha.com/) add difficulty settings and statistics. |
  | **Use Cloudflare Turnstile** | A site key and secret key from [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/). |
  | **Use reCAPTCHA v2** | A site key and secret key from [Google reCAPTCHA](https://www.google.com/recaptcha). Choose "reCAPTCHA v2" when you create them. |
  | **Use question & answer CAPTCHA** | At least one [question you've written](./add-a-qa-captcha-question.md). |
  | **Use textCAPTCHA** | An API key from [textCAPTCHA](https://textcaptcha.com/). |
  | **Use KeyCAPTCHA** | A user ID and private key from [KeyCAPTCHA](https://www.keycaptcha.com/). |

- If the **Cookie consent** option is set to **Advanced**, guests must accept third-party cookies before they can register with hCaptcha, reCAPTCHA or KeyCAPTCHA. See [Set up cookie consent](../terms-and-privacy/set-up-cookie-consent.md).

## Steps

:::warning
Two mistakes are easy to miss. With Turnstile, reCAPTCHA or KeyCAPTCHA and no keys, XenForo shows no CAPTCHA and lets everyone through. With the question & answer CAPTCHA and no active question, nobody can pass, so nobody can register.
:::

1. In the admin control panel, go to **Setup > Options > Spam management**.
2. Under **Enable CAPTCHA for guests**, select a type.
3. Enter its keys in the boxes that open.
4. For hCaptcha or reCAPTCHA, you can select **Use invisible hCaptcha** or **Use invisible reCAPTCHA**. The test then runs when the guest submits the form. For reCAPTCHA, also choose the "Invisible reCAPTCHA badge" option when you create the keys.
5. If your own privacy policy already covers hCaptcha or reCAPTCHA, clear **Include CAPTCHA privacy policy**. Otherwise, XenForo adds a link to the service's policy to its built-in privacy policy page.
6. Select **Save**.

## Choose where the CAPTCHA appears

Guests always have to pass it to register, to post where they have [permission](../../../concepts/groups-and-permissions/permissions.md) to, and to send a message with the contact form. You can change two other places, both at **Setup > Options > User options**:

- **Use CAPTCHA for lost password form** is on by default.
- **Login limit method** decides what happens after several failed logins in 15 minutes. The default, **Lock out**, makes the person wait. **CAPTCHA** lets them keep trying if they pass the test, so choose it only while a CAPTCHA is set up and working.

## Check that it worked

Open your board in a private browser window and select **Register** at the top of the page. The CAPTCHA is on the form, unless you chose an invisible one. hCaptcha also doesn't load on a board at a local address, such as `localhost`, where everyone passes it. Complete the form to make sure a genuine person can get through, then [delete the test account](../../members/users/delete-a-member.md).

If XenForo can't reach the CAPTCHA service, it lets people through and records the problem in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md). Look there if spam accounts suddenly increase.

## Undo the change

Select the previous type under **Enable CAPTCHA for guests** and save. **None** turns CAPTCHAs off.

## Related

- [Add a Q&A CAPTCHA question](./add-a-qa-captcha-question.md)
- [Set up spam checks](./set-up-spam-checks.md): catch the spammers who pass the CAPTCHA
- [Stop spam](./index.md)
- [Register an account](../../../using/account/register.md): what a new member sees
