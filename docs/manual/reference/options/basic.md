---
title: Basic options
description: The options under Setup > Options > Basic options, with what each one controls.
type: reference
covers:
  - option:XF:boardDescription
  - option:XF:boardShortTitle
  - option:XF:boardTitle
  - option:XF:boardUrl
  - option:XF:boardUrlCanonical
  - option:XF:captcha
  - option:XF:contactEmailAddress
  - option:XF:contactUrl
  - option:XF:cookieConsent
  - option:XF:defaultEmailAddress
  - option:XF:forumsDefaultPage
  - option:XF:guestTimeZone
  - option:XF:homePageUrl
  - option:XF:includeEmojiInTitles
  - option:XF:includeTitleInUrls
  - option:XF:indexRoute
  - option:XF:logoLink
  - option:XF:privacyPolicyForceWhitelist
  - option:XF:privacyPolicyUrl
  - option:XF:romanizeUrls
  - option:XF:rootBreadcrumb
  - option:XF:tosForceWhitelist
  - option:XF:tosUrl
  - option:XF:upgradeCheckStableOnly
  - option:XF:useFriendlyUrls
replaces: []
verified: ""
sidebar_position: 5
---

These [options](../../concepts/board/options.md) are in the **Basic options** group. Administrators change them in the admin control panel at **Setup > Options > Basic options**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Board title {#boardTitle}

The title of your board. This will be displayed at the top of pages and used in emails.

- **Option ID:** `boardTitle`
- **Type:** Text
- **Default:** `XenForo`
- **Also in:** **Setup > Options > PWA options**
- **Read more:** [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Board short title {#boardShortTitle}

The short title of your board. This should ideally be no more than 12 characters. This may be displayed when the full title is too long, such as when a user adds your app to their mobile home screen.

- **Option ID:** `boardShortTitle`
- **Type:** Text
- **Default:** Empty
- **Also in:** **Setup > Options > PWA options**
- **Read more:** [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Board meta description {#boardDescription}

Enter a description for your board. This will be placed inside the meta description tag for the "Forums default page", so avoid using HTML.

- **Option ID:** `boardDescription`
- **Type:** Text
- **Default:** `Community platform by XenForo®`
- **Also in:** **Setup > Options > PWA options**
- **Read more:** [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Board URL {#boardUrl}

The primary URL to your board should not include a trailing "/", a query string, hash fragment or a filename such as "`index.php`".

- **Option ID:** `boardUrl`
- **Type:** Web address
- **Default:** Empty
- **Read more:** [Connect your own domain to a Cloud site](../../xenforo-cloud/subscription/connect-your-own-domain.md), [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md), [The upgrade check fails](../../troubleshooting/installing-and-upgrading/upgrade-check-fails.md)

## Enable board URL canonicalization {#boardUrlCanonical}

If enabled, the board URL setting will be treated as the canonical installation URL. If visitors access your site through a different URL, they will be redirected to the appropriate canonical URL. When enabled, you must ensure that your board URL setting is correct. If it is not correct, areas outside the admin control panel will not be accessible!

- **Option ID:** `boardUrlCanonical`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [You can't log in or stay logged in](../../troubleshooting/access/cannot-stay-logged-in.md), [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md), [The board redirects to the wrong address](../../troubleshooting/access/wrong-board-url.md)

## Default email address {#defaultEmailAddress}

This is the default email address that emails will be sent from.

- **Option ID:** `defaultEmailAddress`
- **Type:** Email address
- **Default:** Empty
- **Also in:** **Setup > Options > Email options**
- **Read more:** [How XenForo sends email](../../concepts/system/email.md), [Set up outgoing email](../../installing/email/set-up-outgoing-email.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Contact email address {#contactEmailAddress}

Email address where board-related messages will be sent.

- **Option ID:** `contactEmailAddress`
- **Type:** Email address
- **Default:** Empty
- **Also in:** **Setup > Options > Email options**
- **Read more:** [Contact the board](../../using/getting-around/contact-the-board.md), [Set up outgoing email](../../installing/email/set-up-outgoing-email.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Index page route {#indexRoute}

If you wish to change the default index page of the forums, you may enter the route path here. The route path is the section of the URL to a page after your main forum directory URL, such as forums/ or pages/page-name/. Do not reference a route filter here.

- **Option ID:** `indexRoute`
- **Type:** Text
- **Default:** `forums/`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Get around the board](../../using/getting-around/get-around-the-board.md), [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md)

## Forums default page {#forumsDefaultPage}

When entering the forums section, this will be the default page users will be taken to. They will be able to access the alternative page via sub-navigation options.

- **Option ID:** `forumsDefaultPage`
- **Type:** One of: Forums; New posts
- **Default:** Forums
- **Also in:** **Setup > Options > Node & forum list**
- **Read more:** [Read the forum list](../../using/forums/read-the-forum-list.md), [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md)

## Root breadcrumb {#rootBreadcrumb}

Specify the navigation item that will serve as the 'root' of your breadcrumb list.

- **Option ID:** `rootBreadcrumb`
- **Type:** One of the top-level entries in your public navigation
- **Default:** Home
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md)

## Home page URL {#homePageUrl}

This is the URL to your home page, outside of the board. If this is left blank, 'Home' will not appear in the navigation.

- **Option ID:** `homePageUrl`
- **Type:** Text
- **Default:** Empty
- **Read more:** [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Link logo to home page URL {#logoLink}

If a home URL is provided, select this option to link the main page logo to that URL. If this option is not selected, the logo will always link to the Index page route.

- **Option ID:** `logoLink`
- **Type:** On or off
- **Default:** On
- **Read more:** [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md)

## Privacy policy URL {#privacyPolicyUrl}

This link will be shown in the footer and users will have to agree to the policy during registration.

- **Option ID:** `privacyPolicyUrl`
- **Type:** One of: No privacy policy; Default URL; Custom URL
- **Default:** Default URL
- **Read more:** [Read the help pages](../../using/getting-around/help-pages.md), [Set the terms and privacy policy](../../running/spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md), [Privacy and GDPR tools](../../concepts/members/privacy-tools.md)

## Force privacy policy agreement route whitelist {#privacyPolicyForceWhitelist}

If you decide to Force privacy policy agreement (**Communication > Help > Force privacy policy agreement**) then the routes listed here will bypass being redirected to the force agreement page. The route path is the section of the URL to a page after your main forum directory URL, such as forums/ or pages/page-name/. Do not reference a route filter here.

- **Option ID:** `privacyPolicyForceWhitelist`
- **Type:** Text, on several lines
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Require acceptance of a privacy policy](../../running/spam-and-safety/terms-and-privacy/make-members-accept-an-updated-privacy-policy.md)

## Terms and rules URL {#tosUrl}

This link will be shown in the footer and users will have to agree to the terms and rules during registration.

- **Option ID:** `tosUrl`
- **Type:** One of: No terms and rules; Default URL; Custom URL
- **Default:** Default URL
- **Read more:** [Read the help pages](../../using/getting-around/help-pages.md), [Set the terms and privacy policy](../../running/spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md)

## Force terms and rules agreement route whitelist {#tosForceWhitelist}

If you decide to Force terms and rules agreement (**Communication > Help > Force terms and rules agreement**) then the routes listed here will bypass being redirected to the force agreement page. The route path is the section of the URL to a page after your main forum directory URL, such as forums/ or pages/page-name/. Do not reference a route filter here.

- **Option ID:** `tosForceWhitelist`
- **Type:** Text, on several lines
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Require acceptance of new terms](../../running/spam-and-safety/terms-and-privacy/make-members-accept-updated-terms.md)

## Contact URL {#contactUrl}

This is the URL to the page where users will be able to contact you. Please note that the overlay option will only work with XenForo URLs, so if you specify an external URL, it most likely will not work with an overlay.

- **Option ID:** `contactUrl`
- **Type:** One of: No contact URL; Default URL; Custom URL
- **Default:** Default URL
- **Read more:** [Contact the board](../../using/getting-around/contact-the-board.md), [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)

## Cookie consent {#cookieConsent}

When disabled, no cookie consent panel will be displayed.

When simple is selected, guests will see a panel stating that cookies are used by this site and continued use consents to the cookies. This panel will continue to display until it is accepted.

When advanced is selected, all visitors will see a panel providing the ability to give or withdraw consent to cookies on a group-by-group basis. This panel will continue to display until choices are saved. Visitors may re-open the panel at any time to modify their choices. Consent to certain cookie groups may be required in order for visitors to use certain functionality, including but not limited to registration, analytics, and media embeds.

- **Option ID:** `cookieConsent`
- **Type:** One of: Disabled; Simple; Advanced (Beta)
- **Default:** Disabled
- **Read more:** [Manage cookie consent](../../using/settings/manage-cookie-consent.md), [Register cookies with cookie consent](../../../devs/guides/payments-captcha-and-spam/register-cookies.md), [Set up cookie consent](../../running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md)

## Guests' time zone {#guestTimeZone}

All dates and times will be displayed to guests in this time zone.

- **Option ID:** `guestTimeZone`
- **Type:** One of the time zones
- **Default:** (UTC) Dublin, Edinburgh, Lisbon, London
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Change your preferences](../../using/settings/change-your-preferences.md)

## Enable CAPTCHA for guests {#captcha}

CAPTCHAs help prevent spammers from registering or posting.

- **Option ID:** `captcha`
- **Type:** One of: None; Use hCaptcha; Use Cloudflare Turnstile; Use reCAPTCHA v2; Use question & answer CAPTCHA; Use textCAPTCHA; Use KeyCAPTCHA
- **Default:** Use hCaptcha
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Spam management**, **Setup > Options > User registration**
- **Read more:** [Add a CAPTCHA provider](../../../devs/guides/payments-captcha-and-spam/add-a-captcha-provider.md), [Add a Q\&A CAPTCHA question](../../running/spam-and-safety/spam/add-a-qa-captcha-question.md), [Set up CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md)

## Use full friendly URLs {#useFriendlyUrls}

If you enable this option, the links generated by the system will not include "`index.php?`". However, to enable this, `mod_rewrite` must be available and an appropriate `.htaccess` file (or the equivalent for your web server) must be in place.

- **Option ID:** `useFriendlyUrls`
- **Type:** On or off
- **Default:** Off
- **Also in:** **Setup > Options > Search engine optimization (SEO)**
- **Read more:** [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md), [Customize robots.txt](../../xenforo-cloud/files/customize-robots-txt.md), [Friendly URLs return "not found"](../../troubleshooting/access/friendly-urls-not-found.md)

## Romanize titles in URLs {#romanizeUrls}

If selected, accented and non-Latin characters in a URL will be converted to Latin equivalents if possible.

- **Option ID:** `romanizeUrls`
- **Type:** On or off
- **Default:** On

## Include content title in URLs {#includeTitleInUrls}

With this disabled, a URL such as `/threads/my-thread.128/` would exclude the title and be output as `/threads/128/`

- **Option ID:** `includeTitleInUrls`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > Search engine optimization (SEO)**

## Include emoji in content title in URLs {#includeEmojiInTitles}

If 'Romanize titles in URLs' and 'Include content title in URLs' options are both enabled, you can control the behaviour of emoji used in titles with this option.

- **Option ID:** `includeEmojiInTitles`
- **Type:** One of: Convert emoji to text; Keep emoji in title; Remove emoji from title
- **Default:** Convert emoji to text
- **Also in:** **Setup > Options > Search engine optimization (SEO)**

## Only check for stable upgrades {#upgradeCheckStableOnly}

When checking for upgrades, by default, we will only look for stable upgrades. Uncheck this box to include "Unsupported" upgrades too.

- **Option ID:** `upgradeCheckStableOnly`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > System and performance**
- **Read more:** [Check for upgrades](../../installing/upgrade/check-for-upgrades.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)
- [Choose the board's index page](../../running/system/board-settings/choose-the-index-page.md)
- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md)
- [Set up outgoing email](../../installing/email/set-up-outgoing-email.md)
- [Set the terms and privacy policy](../../running/spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
