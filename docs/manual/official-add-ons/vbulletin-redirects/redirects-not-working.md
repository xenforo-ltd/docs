---
title: Old vBulletin links don't redirect
description: "Fix old vBulletin links that show an error: check the import log table, the add-on, the link and the server rules."
type: troubleshooting
covers:
  - troubleshooting:XF301VB:redirects-not-working
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

You've [set up vBulletin redirects](./set-up-redirects.md), but old vBulletin links show an error, or open the wrong page, instead of the same content on your XenForo [board](../../concepts/board/index.md). The error you see tells you where the problem is. Fixing it takes an administrator with access to the server's files.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../account/customer-area/contact-support.md) instead.
:::

## Before you start

You need the **Manage options** and **Manage add-ons** [admin permissions](../../concepts/groups-and-permissions/administrators.md), and **View logs** to read the server error log. Save a copy of any server file before you change it.

## Find out which error you have

Open an old link to a [thread](../../concepts/content/threads-and-posts.md) that you know was imported:

| What you see | Where to go |
| --- | --- |
| A plain "404 Not Found" page from the web server, or a page from vBulletin | [Let old addresses reach XenForo](#let-old-addresses-reach-xenforo) |
| "An unexpected error occurred. Please try again later." | [Choose the import log table](#choose-the-import-log-table) |
| "The requested page could not be found." | [Check the add-on, the table and the link](#check-the-add-on-the-table-and-the-link) |
| The wrong thread | [Check the add-on, the table and the link](#check-the-add-on-the-table-and-the-link) |
| The old forum's home page, [tag](../../using/finding-content/browse-tags.md) links or pages such as `faq.php` stay at the old address and look broken | Turn on **Enable board URL canonicalization**, as in [Redirect from an old vBulletin address](./redirect-from-an-old-address.md#steps) |
| A blank page or a server error, only at the old forum's address | [Check the files at the old address](#check-the-files-at-the-old-address) |

A login page, or "You do not have permission to view this page or perform this action.", means that the redirect found the thread, but you can't view it. Log in to the board, then try again.

At an old address that's different from your board's, XenForo's errors can appear without the board's design.

## Choose the import log table

The add-on looks up old links in the [import log table](../importers/import-log-table.md), which the import created. This error means that no table is chosen, or that the chosen one no longer exists. The [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) says which:

- "Redirection of this vBulletin URL has not yet been configured.": no table is chosen.
- An error that the table `import_table_name` doesn't exist: the option has never been saved. That's its starting value, not a real table.
- An error that another table doesn't exist: the table was deleted or renamed. If you can't choose that table in step 2 below, go to [Bring back a deleted table](#bring-back-a-deleted-table).

To choose the table:

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Options > vBulletin import**.
2. In **vBulletin import log table**, choose the table from your vBulletin import. Its name usually starts with `import_log_`, unless someone changed it for the import.
3. Select **Save**.

If XenForo rejects the table:

- "Specified table does not appear to be an import log": this table belongs to something else. Choose another.
- "Specified table does not exist in the database": the table was deleted after you opened the page. Reload the page to see the tables that exist.

To check, open the old link again. To undo the fix, choose the earlier table and save.

## Check the add-on, the table and the link

1. Go to **Add-ons > Add-ons** and check that **XenForo Redirects for vBulletin** is [enabled](../../running/system/add-ons/enable-or-disable-an-add-on.md). While it's disabled, no old link works.
2. Go to **Setup > Options > vBulletin import** and check that the table is from the right import. A practice import or a [Media Gallery import](../media-gallery/importing/index.md) leaves a table of its own. The wrong one gives "not found" errors, or opens the wrong content.
3. Try links to other threads. If they work, the thread behind the first link wasn't imported, or has been permanently deleted since.
4. If only one kind of link fails, check that it's [an address the add-on recognizes](./index.md#addresses-the-add-on-recognizes).

After a change, open the old link again. To undo it, disable the add-on or choose the earlier table.

## Let old addresses reach XenForo

Open `<board-url>/faq.php`, with your board's address in place of `<board-url>`. If your board's **Help** page opens, the server rules at the board's address work. If the link fails only at the old forum's own address, go to [Check the files at the old address](#check-the-files-at-the-old-address).

If you see a plain error page or a vBulletin page instead:

1. Move any vBulletin files out of the board's folder, to a folder that visitors can't open. A file that exists is opened instead of being redirected.
2. Check the server rules, as described in [Friendly URLs return "not found"](../../troubleshooting/access/friendly-urls-not-found.md).
3. On nginx, check the rule for missing PHP files in [Set up vBulletin redirects](./set-up-redirects.md#let-old-addresses-reach-xenforo). Without it, friendly URLs can work while old `.php` links fail.

To check, open `<board-url>/faq.php` again. To undo the fix, put back the files or settings you changed.

## Check the files at the old address

This applies only if you followed [Redirect from an old vBulletin address](./redirect-from-an-old-address.md).

1. Check that the only files in the old folder are `index.php` and, on Apache or LiteSpeed, `.htaccess`.

2. Open `index.php` and check the path after `$dir =`. It must be the full path on the server to the folder that contains your board's `src` folder. A wrong path gives a blank page or a server error.

3. If the home page of the old address works but other old links give a plain "404 Not Found", open `.htaccess`. Find `#RewriteBase /xenforo`, remove the `#`, and change `/xenforo` to the old folder as it appears in its address:

   ```apacheconf
   RewriteBase /old-forums
   ```

To check, open an old link at the old address. To undo the fix, put the old values back.

## Bring back a deleted table

XenForo has no tool that rebuilds the import log table. You can only get it back from a [backup](../../installing/back-up-and-move/index.md) of the database made after the import.

1. Ask your host, or someone who knows MySQL, to restore only that table from the backup. Don't restore the whole backup, because you'd lose everything posted since it was made.
2. [Choose the table](#choose-the-import-log-table) again.

To check, open the old link again. To undo the fix, choose **None** in **vBulletin import log table** and save.

## If none of these fixed it

Note an old link that fails, the exact error, your XenForo version and any new entry in the server error log. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [vBulletin link redirects](./index.md): how an old link finds its new page
- [vBulletin redirect options](./options.md)
- [The import log table](../importers/import-log-table.md)
