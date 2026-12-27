---
title: Add a CAPTCHA provider
description: Add a CAPTCHA service that administrators can choose in the options, by writing a CAPTCHA class.
type: how-to
covers:
  - extension-point:XF:captcha-provider
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A CAPTCHA is a short test that keeps automated programs (bots) out. XenForo shows one to guests, mainly when they register, and the administrator [chooses which service it uses](../../../manual/running/spam-and-safety/spam/set-up-captcha.md). As an add-on developer, add a CAPTCHA provider to offer a service that XenForo doesn't include. You write a class that shows the test and checks the answer, then add it to the list in the options.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- Get a site key and a secret key from the service, and its documentation. The examples use a made-up service. Replace its addresses, field names and JavaScript calls with your service's.
- To select your service in the options, you need the **Manage options** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Create the class

Create `Captcha/DemoCaptcha.php` in your add-on's directory:

```php
<?php

namespace Demo\Example\Captcha;

use GuzzleHttp\Exception\TransferException;
use XF\App;
use XF\Captcha\AbstractCaptcha;
use XF\Template\Templater;
use XF\Util\Json;

class DemoCaptcha extends AbstractCaptcha
{
    protected $siteKey;
    protected $secretKey;

    public function __construct(App $app)
    {
        parent::__construct($app);

        $keys = $app->options()->extraCaptchaKeys;
        $this->siteKey = $keys['demoCaptchaSiteKey'] ?? '';
        $this->secretKey = $keys['demoCaptchaSecretKey'] ?? '';
    }

    public function renderInternal(Templater $templater)
    {
        if (!$this->siteKey)
        {
            return '';
        }

        return $templater->renderTemplate('public:demo_example_captcha', [
            'siteKey' => $this->siteKey,
        ]);
    }

    public function isValid()
    {
        if (!$this->siteKey || !$this->secretKey)
        {
            return true;
        }

        $request = $this->app->request();
        $answer = $request->filter('demo-captcha-response', 'str');
        if (!$answer)
        {
            return false;
        }

        try
        {
            $response = $this->app->http()->client()->post('https://captcha.example.com/verify', [
                'form_params' => [
                    'secret' => $this->secretKey,
                    'response' => $answer,
                    'ip' => $request->getIp(),
                ],
            ]);
            $result = Json::decode($response->getBody()->getContents(), true);
        }
        catch (TransferException|\JsonException $e)
        {
            \XF::logException($e, false, 'Demo CAPTCHA connection error: ');
            return true;
        }

        $this->setResponse($result);

        return !empty($result['success']);
    }
}
```

`extraCaptchaKeys` is an option that holds the keys of every CAPTCHA service, so you don't need an option of your own. Start your key names with something unique.

Two cases let everyone through: when there are no keys, and when the service can't be reached or its answer can't be read. Otherwise, a missing key or an outage would stop everyone from registering.

You can override two more methods:

- `getCookieThirdParties()`: if the service sets cookies, return an identifier for it, such as `['demo_captcha']`, and [add its label and description](./register-cookies.md). If the administrator lets visitors choose their cookies, XenForo then asks for consent before it shows a form with the test.
- `getPrivacyPolicy()`: return a [phrase](../templates/add-a-phrase.md) that links to the service's privacy policy. XenForo adds it to its built-in privacy policy page.

### Show the test

1. [Add a public template](../templates/add-a-template.md) named `demo_example_captcha`:

   ```html
   <xf:js src="demo/example/captcha.js" min="1" addon="Demo/Example" />

   <div data-xf-init="demo-captcha" data-sitekey="{$siteKey}"></div>
   ```

2. [Add the JavaScript file](../javascript/add-javascript.md) `js/demo/example/captcha.js`, with an [element handler](../javascript/write-an-element-handler.md) that loads the service's script and shows the test:

   ```js
   window.DemoExample = window.DemoExample || {};

   ((window, document) => {
     "use strict";

     DemoExample.Captcha = XF.Element.newHandler({
       options: {
         sitekey: null,
       },

       widgetId: null,

       init() {
         const form = this.target.closest("form");
         XF.on(form, "ajax-submit:always", this.reset.bind(this));

         if (window.demoCaptcha) {
           this.create();
         } else {
           XF.loadScript("https://captcha.example.com/api.js", this.create.bind(this));
         }
       },

       create() {
         this.widgetId = window.demoCaptcha.render(this.target, {
           sitekey: this.options.sitekey,
         });
       },

       reset() {
         if (this.widgetId !== null) {
           window.demoCaptcha.reset(this.widgetId);
         }
       },
     });

     XF.Element.register("demo-captcha", "DemoExample.Captcha");
   })(window, document);
   ```

Most services accept each answer only once. Resetting the test after every submission gives the visitor a fresh one if the form comes back with an error.

### Add it to the options

[Create a template modification](../templates/modify-a-template.md) for the admin template `option_template_captcha`, which draws the list of services. Find this text:

```html
<!--[XF:captcha_after_turnstile]-->
```

Replace it with this:

```html
$0
<xf:option value="Demo\Example:DemoCaptcha" data-hide="true">
    <xf:label>{{ phrase('demo_example_use_demo_captcha') }}</xf:label>
    <xf:dependent>
        <div>{{ phrase('site_key:') }}</div>
        <xf:textbox name="{$extraKeysInput}[demoCaptchaSiteKey]"
            value="{$xf.options.extraCaptchaKeys.demoCaptchaSiteKey}" />
    </xf:dependent>
    <xf:dependent>
        <div>{{ phrase('secret_key:') }}</div>
        <xf:textbox name="{$extraKeysInput}[demoCaptchaSecretKey]"
            value="{$xf.options.extraCaptchaKeys.demoCaptchaSecretKey}" />
    </xf:dependent>
</xf:option>
```

The option's value is the [short name](../../concepts/architecture/class-names.md) of your class, `Demo\Example\Captcha\DemoCaptcha`.

### Clean up on uninstall

If your class is gone but still selected, XenForo logs an error each time it needs a CAPTCHA, and uses hCaptcha instead. Switch the option back in your Setup class:

```php
public function uninstallStep1()
{
    if ($this->app->options()->captcha == 'Demo\Example:DemoCaptcha')
    {
        $optionRepo = $this->app->repository(\XF\Repository\OptionRepository::class);
        $optionRepo->updateOption('captcha', 'HCaptcha');
    }
}
```

## Check that it worked

1. [Show advanced options](../../../manual/running/system/admin-control-panel/show-advanced-options.md).
2. In the admin control panel, go to **Setup > Options > Spam management**.
3. Under **Enable CAPTCHA for guests**, select your service, enter its keys and save.
4. In a private browser window, open the registration form. The test is on it.
5. Submit the form without passing the test. You see "You did not complete the CAPTCHA verification properly. Please try again."
6. Pass the test and submit the form again. The account is created.

If the test doesn't appear, check the browser's console for JavaScript errors, and that both keys are saved.

## Undo the change

Select another service under **Enable CAPTCHA for guests** and save. Then delete the template modification, the template, the JavaScript file and the class.

## Related

- [Add a spam checker](./add-a-spam-checker.md): check what people send, rather than who's sending it
- [Make outbound HTTP requests](../files-and-http/make-http-requests.md)
- [Support actions before registration](../users/support-guest-actions.md)
