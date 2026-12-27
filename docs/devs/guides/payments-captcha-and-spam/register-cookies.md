---
title: Register cookies with cookie consent
description: Declare the cookies or third-party services an add-on uses so they follow the cookie consent settings.
type: how-to
covers:
  - extension-point:XF:cookie-consent
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Administrators can let visitors [choose which cookies to allow](../../../manual/running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md), and XenForo lists the board's cookies on its **Cookie usage** help page. As an add-on developer, declare every cookie and browser storage item that your add-on sets, and every outside service it loads that sets its own.

Declaring a cookie doesn't block it. XenForo doesn't check consent when your code sets one, so you check the visitor's choice yourself.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- List the cookies and local storage items you set, and decide which are essential. A visitor can't refuse those.
- To turn on consent for the check, you need the **Manage options** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

These parts of XenForo have their own way to declare a service, so you don't need a listener for them:

- [payment providers](./add-a-payment-provider.md) and [CAPTCHA providers](./add-a-captcha-provider.md): the `getCookieThirdParties()` method
- [BB code media sites](../bb-code/add-a-media-site.md): the **Cookie third parties** field

They still need the phrases below.

## Steps

### Declare the cookies

1. Add a [code event](../../concepts/architecture/code-events.md) [listener](../extending/listen-to-a-code-event.md) for `cookie_consent_setup`. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:listener Demo/Example:cookie_consent_setup
   ```

2. Fill in the method it creates in `Listener.php`:

   ```php
   public static function cookieConsentSetup(\XF\CookieConsent $cookieConsent)
   {
       $cookieConsent->addCookies([
           'demo_recent' => $cookieConsent::GROUP_OPTIONAL,
           'demo_draft' => [
               'group' => $cookieConsent::GROUP_REQUIRED,
               'localStorage' => true,
           ],
       ]);

       $cookieConsent->addThirdParty('demo_maps');
   }
   ```

   This declares an optional cookie, an essential local storage item and an outside service. Leave out the board's cookie prefix, such as `xf_`, because XenForo adds it. If you set a cookie without the prefix, add `'prefix' => false`. For names that vary, end the name with an asterisk: `demo_recent_*`.

Use only these two groups:

- `GROUP_REQUIRED`, shown as **Essential cookies**: what your add-on can't work without. Always allowed.
- `GROUP_OPTIONAL`, shown as **Optional cookies**: extras that a visitor can refuse.

:::warning
Don't invent a group of your own. XenForo reads the visitor's saved choices before it calls your listener, and drops any group it doesn't know yet, so consent to your group is forgotten on the next page.
:::

### Describe them

[Add a phrase](../templates/add-a-phrase.md) for each one. Without it, visitors see the phrase's name on the **Cookie usage** page. For the example:

| Phrase | Example text |
| --- | --- |
| `cookie_consent.cookie_description_demo_recent` | This cookie is used to store the items a user viewed recently. |
| `cookie_consent.cookie_description_demo_draft` | This local storage item is used to store an unfinished item. |
| `cookie_consent.third_party_label_demo_maps` | Demo Maps |
| `cookie_consent.third_party_description_demo_maps` | These cookies are set by Demo Maps, and may be used for displaying maps. |

For a name that ends in an asterisk, replace the asterisk with `_wildcard`: `demo_recent_*` becomes `cookie_consent.cookie_description_demo_recent__wildcard`, with two underscores. Replace any other character that isn't a letter, number or underscore with an underscore.

### Check consent before you use them

Unless the administrator chose **Advanced (Beta)** for the **Cookie consent** option, all of these checks pass.

In PHP, before you set an optional cookie:

```php
if (\XF::app()->cookieConsent()->isCookieConsented('demo_recent'))
{
    \XF::app()->response()->setCookie('demo_recent', $value, 30 * 86400);
}
```

In JavaScript, check the group:

```js
if (XF.Cookie.isGroupConsented("optional")) {
  XF.Cookie.set("demo_recent", value);
}
```

In a template, before you load the outside service:

```html
<xf:if is="$xf.cookieConsent.isThirdPartyConsented('demo_maps')">
    <script async src="https://maps.example.com/embed.js"></script>
</xf:if>
```

In a public controller, when the whole page depends on the service, ask for consent first. Visitors who haven't agreed see a form with **Accept third party cookies**, then the page:

```php
$this->assertCookieConsent([], ['demo_maps']);
```

Visitors give one answer for all outside services, so someone who has allowed embedded videos has allowed yours too.

When a visitor saves their choices, XenForo deletes the declared cookies and local storage items that they don't allow. It can't delete those you declared with an asterisk or without the prefix, nor an outside service's cookies. Delete those yourself if you need to.

## Check that it worked

1. Go to **Setup > Options > Basic options**, set **Cookie consent** to **Advanced (Beta)** and save.
2. In a private browser window, open the board, select **Help** at the bottom of the page, then **Cookie usage**. Your cookies and service are listed with their descriptions.
3. Select **Reject optional cookies** in the cookie panel, then use your feature. In the browser's developer tools, check that the optional cookie isn't set and that the outside service isn't loaded.
4. Select **Cookies** at the bottom of the page and accept all cookies. Both now work.

## Undo the change

Delete the listener at **Development > Execution manipulation > Code event listeners**, then its method and the phrases. Remove the code that sets the cookies too, or they're set without being declared.

## Related

- [Manage cookie consent](../../../manual/using/settings/manage-cookie-consent.md): what visitors see
- [Application, request and routing code events](../../reference/code-events/application-and-requests.md)
- [Add a JavaScript file to your add-on](../javascript/add-javascript.md)
