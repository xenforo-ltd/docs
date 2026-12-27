---
title: Set the terms and privacy policy
description: Change the text of the built-in terms and rules and privacy policy pages, or point them at your own URLs.
type: how-to
covers:
  - acp-task:XF:set-terms-and-privacy-policy
replaces:
  - /manual/configuration/terms
  - /manual/terms-rules
  - /manual/terms-rules/terms
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Every [board](../../../concepts/board/index.md) comes with a **Terms and rules** page and a **Privacy policy** page. Both are linked at the bottom of every page, and people must agree to them when they register. An administrator can change their wording, or replace either one with a page of your own, such as a policy on your company's website.

## Before you start

- To change the wording, you need the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To use your own pages, you need **Manage options**.
- To use your own pages, publish them first and have their full addresses ready.

## Steps

### Change the wording

The text belongs to a [language](../../../concepts/styles-and-languages/languages.md), so that each language on your board can have its own translation.

1. In the admin control panel, go to **Appearance > Languages & phrases > Languages**, then select your language.
2. Select the **Commonly edited phrases** tab.
3. Copy the current text somewhere safe if you've changed it before and may want it back.
4. Edit the **Privacy policy** and **Terms and rules** boxes. Both accept HTML. XenForo replaces the words in braces, so keep them where you want these values:
   - `{contactUrl}`: the address of your contact page
   - `{age}` (terms only): the [minimum age for registration](../../members/registration-and-login/configure-registration.md), or 13 if you haven't set one
   - `{board_title}` (privacy policy only): your board's title
   - `{cookieHelp}` (privacy policy only): the address of the board's **Cookie usage** page
5. Select **Save**.
6. If your board has other languages, repeat these steps for each one.

If you use reCAPTCHA or hCaptcha to tell people from bots, XenForo adds that service's privacy notice to the end of the built-in privacy policy. To leave it out, go to **Setup > Options > Spam management** and turn off **Include CAPTCHA privacy policy**.

### Use pages of your own

1. Go to **Setup > Options > Basic options**.
2. Find **Privacy policy URL** or **Terms and rules URL**, and select **Custom URL**.
3. Enter the page's full address, starting with `https://`.
4. Select **Save**.

XenForo now uses your address in place of its own page everywhere, including on the registration form.

The same options have a choice to go without: **No privacy policy** or **No terms and rules**. It removes the link, and people who register no longer have to agree to that document.

## Check that it worked

Open your board and select **Terms and rules** and **Privacy policy** at the bottom of the page. Each opens your new text or your own page.

Members aren't told about the change. To make them agree to the new version, see [Require acceptance of new terms](./make-members-accept-updated-terms.md) and [Require acceptance of a privacy policy](./make-members-accept-an-updated-privacy-policy.md).

## Undo the change

- **Wording**: paste your saved text back in. To return to the text supplied with XenForo, [revert](../../appearance/languages/customize-a-phrase.md) the [phrase](../../../concepts/styles-and-languages/phrases.md) `terms_rules_text` or `privacy_policy_text`.
- **Your own page**: select the option that starts **Default URL:**, then select **Save**.

## Related

- [Create a help page](../../system/board-settings/create-a-help-page.md): publish other rules or guidance next to these pages
- [Set up cookie consent](./set-up-cookie-consent.md)
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md)
