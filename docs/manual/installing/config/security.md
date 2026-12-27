---
title: Security settings in config.php
description: Change how XenForo handles cookies, passwords, framing by other sites and two-step verification, with the default for each setting.
type: reference
covers:
  - config:XF:cookie
  - config:XF:globalsalt
  - config:XF:password-hashing
  - config:XF:enablelogincsrf
  - config:XF:enableclickjackingprotection
  - config:XF:enablereversetabnabbingprotection
  - config:XF:enableclearsitedata
  - config:XF:enabletfa
  - config:XF:superadmins
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Security
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings control how your board handles cookies, passwords and some common attacks. They go in `src/config.php`, a file on your server that holds the settings XenForo needs before it can start. Most boards never need to change them. To change one, add a line for it, such as `$config['enableTfa'] = false;`. See [Edit config.php](./edit-config-php.md).

## Cookies

A cookie is a small piece of data that a visitor's browser stores and sends back with each request. XenForo uses cookies to keep people logged in. The most common reason to change these settings is a second XenForo board on the same domain: give each board its own prefix, so that they don't overwrite each other's cookies.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['cookie']['prefix']` | `'xf_'` | The start of every cookie's name. Use only letters, numbers and underscores. |
| `$config['cookie']['path']` | `'/'` | The part of your website that receives the cookies. `'/'` is all of it. `'/community/'` is only addresses that start with `/community/`. |
| `$config['cookie']['domain']` | `''` | The domain that receives the cookies. Empty means only the exact address your board uses. `'example.com'` also includes its subdomains, such as `shop.example.com`. |

:::warning
If the path or domain doesn't include your board's own address, nobody can log in, including you. To recover, remove the line from `src/config.php`. Changing the prefix logs everyone out once.
:::

## Password storage

XenForo stores a hash of each password: a scrambled form that can be checked but not turned back into the password. These settings decide how much work each hash takes. More work makes stolen hashes harder to crack, but uses more of your server's processor at each login.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['passwordIterations']` | `10` | The cost of the bcrypt method, which XenForo uses by default. Each increase of 1 doubles the work. |
| `$config['auth']` | `null` | Replaces bcrypt and `passwordIterations` with another method. It's an array: `algo` is a PHP password algorithm, and `options` holds that algorithm's options. |

For example, this uses Argon2id with PHP's default options, if your copy of PHP supports it:

```php
$config['auth'] = [
    'algo' => PASSWORD_ARGON2ID,
    'options' => [],
];
```

PHP's manual lists the [algorithms and their options](https://www.php.net/manual/en/function.password-hash.php). Passwords already stored with bcrypt keep working after a change. XenForo updates each member's hash the next time they log in with their password.

## Browser protections

Each of these protects your members and is on by default. Set one to `false` only if it blocks something you need.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableLoginCsrf']` | `true` | Checks that a login came from your board's own login form. This stops other sites from submitting the form for a visitor (cross-site request forgery). If you've built a login form on another part of your website, it fails with a security error unless you turn this off. |
| `$config['enableClickjackingProtection']` | `true` | Tells browsers not to show your board in a frame on another website, where a visitor could be tricked into clicking something hidden. It does this with the `X-Frame-Options: SAMEORIGIN` header. [Embedded posts and threads](../../using/editor/embed-board-content.md) work on other sites either way. |
| `$config['enableReverseTabnabbingProtection']` | `true` | When a link opens another website in a new tab, stops that website from changing the board's page in the original tab. It can interfere with outside scripts that act on link clicks. |
| `$config['enableClearSiteData']` | `true` | When someone logs out, asks their browser to delete the pages and files it has cached from your board, so that they don't stay on a shared device. |

## Login and secret key

These settings affect who can log in, and how XenForo proves that a request is genuine.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableTfa']` | `true` | `false` turns off [two-step verification](../../concepts/members/two-step-verification.md) for the whole board. Nobody is asked for a code, and nobody can set it up. Members' own settings are kept, and apply again when you remove the line. |
| `$config['globalSalt']` | A long value already in your copy of XenForo | A secret that XenForo uses to sign things such as form submissions and image proxy links, so that they can't be forged. Never share it. You don't normally need to set it. If you change it, forms that are already open show a security error until the page is reloaded. |
| `$config['superAdmins']` | `''` | Has no effect on a XenForo 2.3 board. It's left over from XenForo 1, where it listed the user IDs of the [super administrators](../../concepts/groups-and-permissions/administrators.md). XenForo reads it once, during an upgrade from XenForo 1, and then keeps that choice on each administrator's record. |

If you set `enableTfa` to `false` to get back in after losing your codes, remove the line as soon as you can, so that two-step verification works again. [Two-step verification locks out an admin](../../troubleshooting/access/admin-locked-out-two-step.md) has the full steps.

## Related

- [You can't log in or stay logged in](../../troubleshooting/access/cannot-stay-logged-in.md)
- ["Security error occurred" when submitting a form](../../troubleshooting/access/security-error.md)
- [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md)
- [The config.php file](./index.md): the other groups of settings
