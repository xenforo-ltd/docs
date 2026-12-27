---
title: '"Oops! We ran into some problems" appears'
description: Work out whether an error page is a normal message or a fault, find the details in the server error log, and fix the cause.
type: troubleshooting
covers:
  - troubleshooting:XF:unexpected-error
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A page on your [board](../../concepts/board/index.md) opens with the heading "Oops! We ran into some problems." and a message below it. XenForo uses this heading for almost every error, including ordinary ones such as a page that doesn't exist, so the message below it is what matters. If the message says only that something went wrong, an [administrator](../../concepts/groups-and-permissions/administrators.md) can find the details in XenForo's server error log.

## Before you start

To read the log, you need the **View logs** admin permission. A few fixes need access to the server's files.

## Read the message under the heading

These messages have a cause you can look up straight away:

| Message | What to do |
| --- | --- |
| "You do not have permission to view this page or perform this action." | See [A member can't see a forum or thread](../access/member-cant-see-content.md). |
| "The requested page could not be found." | Check the address. The page may have been moved or deleted. |
| "Security error occurred. Please press back, refresh the page, and try again." | See ["Security error occurred" when submitting a form](../access/security-error.md). |

These messages mean that something failed inside XenForo, an [add-on](../../concepts/board/add-ons.md) or the server:

- "A server error occurred. Please try again later."
- "An unexpected error occurred. Please try again later.", on a plain page without the heading or your board's design
- "Oops! We ran into some problems. Please try again later. More error details may be in the browser console.", in a pop-up after you select a button or link

Administrators often see the details on the page itself, in a box with the type of error, a file name and a line number. Copy those details.

## Find the details in the server error log

1. Note the time, and what you did before the error appeared.
2. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Logs > Errors > Server error log**.
3. Select the entry with the matching time.
4. Match it to a fix with ["Server errors have been logged" appears](./server-errors-logged.md).

After the fix, do the same thing again. The page should open without an error.

## If the log has no matching entry

XenForo can't always record an error. Check these in turn:

- **An upgrade is unfinished.** XenForo doesn't log most errors until it's complete. [Finish the XenForo upgrade](../installing-and-upgrading/upgrade-stopped.md), or see [An add-on is stuck part-way](../add-ons/add-on-stuck.md).
- **XenForo can't reach its database**, where the log is kept. The admin control panel doesn't open either. See [You see a database error](./database-error.md).
- **Something outside XenForo sent the error**, such as the web server or a firewall. This is likely if the only message you see is the pop-up that mentions the browser console. If you use Cloudflare, [check it first](#if-you-use-cloudflare). Otherwise, give your host the time and the page address, and ask them to check the web server's own error log.

:::note[XenForo Cloud]
On XenForo Cloud, you can't read the web server's log. [Contact support](../../account/customer-area/contact-support.md) with the time and the page address.
:::

## If you use Cloudflare

Cloudflare sits between your visitors and your server, and can change or block what passes through. Check these if buttons do nothing, or if the pop-up that mentions the browser console appears:

1. In Cloudflare, turn off [Rocket Loader](https://developers.cloudflare.com/speed/optimization/content/rocket-loader/), which delays a page's scripts. Cloudflare suggests this test for JavaScript problems. Reload the page and try again. If that fixes it, leave Rocket Loader off. To keep it for the rest of your website, set [`disableRocketLoader`](../../installing/config/performance.md#loading-css-and-scripts) to `true` on a self-hosted board.
2. Look in Cloudflare's [security events](https://developers.cloudflare.com/waf/analytics/security-events/) for the time of the error. If a rule blocked the request, change the rule, or make an exception for only the address it blocked. An exception for the whole board would turn off that protection everywhere.

To undo the fix, turn Rocket Loader or the rule back on.

## If the page is blank

A page with nothing on it usually means that PHP, the language XenForo is written in, stopped before XenForo could show an error.

1. If the admin control panel opens, look in the server error log as above. XenForo tries to record this kind of error too.
2. If it doesn't, or nothing is there, look in PHP's or the web server's error log. Your host can tell you where it is. On XenForo Cloud, [contact support](../../account/customer-area/contact-support.md).
3. If the error names a file in `src/addons/`, or the page went blank after an upgrade or an add-on change, [turn off add-on code](../add-ons/add-on-broke-the-board.md#turn-off-add-on-code-in-configphp). If it says "Allowed memory size", see [PHP runs out of memory](./out-of-memory.md).

## If the admin control panel doesn't open

If you recently upgraded XenForo, or installed, upgraded or changed an add-on, see [An add-on has broken the board](../add-ons/add-on-broke-the-board.md). If you recently changed `config.php`, a settings file on the server, put your old copy back: see [Edit config.php](../../installing/config/edit-config-php.md).

Otherwise, on a self-hosted board (one on your own server), you can make XenForo show the full error on the page for a moment. On XenForo Cloud, [contact support](../../account/customer-area/contact-support.md) instead.

:::warning
While this is on, every visitor can see the technical details of any error. Remove it as soon as you've copied the message.
:::

1. Add this line to the end of `src/config.php`:

   ```php
   $config['debug'] = true;
   ```

2. Open the page that fails, and copy the error.

3. Remove the line.

## If none of these fixed it

Collect your XenForo version, the exact message, the log entry and the steps that cause the error. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md)
- [Disable all add-ons at once](../../running/system/add-ons/disable-all-add-ons.md): find out whether an add-on is involved
- [PHP runs out of memory](./out-of-memory.md)
- [The site says it's being upgraded](../installing-and-upgrading/site-being-upgraded.md)
