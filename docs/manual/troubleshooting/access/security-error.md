---
title: '"Security error occurred" when submitting a form'
description: Fix the security error that stops people from posting, logging in or saving a form on the board.
type: troubleshooting
covers:
  - troubleshooting:XF:security-error
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You submit a form on the [board](../../concepts/board/index.md), such as a reply or the login form, and see "Security error occurred. Please press back, refresh the page, and try again." XenForo puts a hidden code in each form, and matches it with a cookie, a small piece of data in your browser. This stops other websites from submitting forms in your name. The error means that the code is missing, too old, or doesn't match the cookie.

If you're a member or a guest (a visitor who isn't logged in), the first two sections are for you. If many people see the error, an [administrator](../../concepts/groups-and-permissions/administrators.md) needs to work through the rest.

## Before you start

The first two sections need no special access. To stop a cache from storing pages, you need access to the cache's settings, or your host's help.

## Reload the page

The code lasts for 24 hours. XenForo renews it while a page is open, but can't do that while a computer is asleep or offline. A tab that your browser has restored can also hold an old code.

1. Go back to the form, and copy any text you don't want to lose.
2. Reload the page.
3. Paste the text back if it's gone, then submit the form again.

## Allow the board's cookies

A related message is "Cookies are required to use this site. You must accept them to continue using the site." It means that your browser didn't send the cookie.

1. In your browser's settings, allow cookies for the board's address.
2. Reload the page, then submit the form again.

If everyone sees the cookie message, the board's cookie settings may be wrong. See [You can't log in or stay logged in](./cannot-stay-logged-in.md).

## Stop a cache from storing pages

This is a likely cause when the error affects many people, on many forms, and reloading doesn't help. A cache in front of your board, such as a content delivery network (CDN) or one your host provides, may be storing whole pages. It then gives one visitor's page, with that visitor's code, to someone else. XenForo asks caches not to store its pages, but a cache can be set to ignore that.

:::note[XenForo Cloud]
On XenForo Cloud, you can't change the server. Skip this section and [contact XenForo support](../../account/customer-area/contact-support.md) if many people see the error.
:::

1. In the cache's own settings, or with your host's help, turn off caching for the board's pages. It can keep storing images, CSS and JavaScript files.
2. Clear what it has already stored.
3. Open the board in a private browser window and submit a form that failed before, such as the login form. It should go through without the error.

To undo the fix, turn the cache's page storage back on.

XenForo's own [guest page caching](../../installing/server/set-up-guest-page-caching.md) doesn't cause this, because it puts a fresh code in each stored page.

## Fix a custom form

If only one form fails, for everyone, the form itself may not send the code. This can happen with a form from an [add-on](../../concepts/board/add-ons.md), or one that someone wrote in a [template](../../concepts/styles-and-languages/templates.md).

- **A form from an add-on:** report it to the add-on's developer.
- **A form in a template:** forms made with the `<xf:form>` tag and `method="post"`, which is that tag's default, include the code. In a plain HTML form, add `<xf:csrf />` between `<form>` and `</form>`, then submit the form again to check it. See [Template tags A to M](../../reference/templates/tags/tags-a-to-m.md).
- **A login form on another part of your website:** this fails unless you change a setting in `config.php`, on a self-hosted board. See [Security settings in config.php](../../installing/config/security.md).

## If it happens only with large files

A server can discard everything in a form that's larger than its limit, including the code. See [Uploads fail or files are too large](../features/uploads-fail.md).

## If none of these fixed it

Note which form fails, who it affects, whether it also fails in another browser, and your XenForo version. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [You can't log in or stay logged in](./cannot-stay-logged-in.md)
- [Security settings in config.php](../../installing/config/security.md): the cookie settings
- [Uploads fail or files are too large](../features/uploads-fail.md)
