---
title: Emoji can't be saved
description: Fix emoji that disappear or cause an error when you save, by matching the fullUnicode setting to your database.
type: troubleshooting
covers:
  - troubleshooting:XF:emoji-not-saving
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You add an emoji to a [post](../../concepts/content/threads-and-posts.md), and it disappears when you save, or saving fails with an error. It usually happens on a board that was first installed years ago. Two things must match for emoji to work: a setting called `fullUnicode` in `config.php`, and the character set of the database, which decides the characters it can hold. An administrator with access to the server can fix both.

## Before you start

[Back up your board](../../installing/back-up-and-move/back-up.md), because most fixes change the database. Then open `src/config.php` and look for this line. See [Edit config.php](../../installing/config/edit-config-php.md).

```php
$config['fullUnicode'] = true;
```

Which section you need depends on that line. After each fix, post an emoji such as 😀 and reload the page. It should still be there. Emoji that disappeared earlier don't come back, because XenForo never saved them.

## If emoji disappear, turn on full Unicode

The `fullUnicode` line is missing or `false`. XenForo then removes most emoji before it saves anything, and shows no error. The emoji list is also missing from the [smilies menu](../../using/editor/emoji-and-smilies.md) in the editor.

1. Follow [Convert the database to utf8mb4](../../installing/maintenance/convert-to-utf8mb4.md). It converts the database first and adds the line afterward. The order matters: with the line but no conversion, saving an emoji causes an error.

If the conversion command says "No convertable tables found. No action required.", the database is ready and only the line is missing. Add it to `src/config.php`, then open the board again. To undo that, remove the line.

## If saving fails, convert the database

The `fullUnicode` line is `true`, but the database still uses the older character set. The dashboard of the [admin control panel](../../running/system/admin-control-panel/index.md) says "Full Unicode support has been enabled in config.php but your database is not set to support this. Full Unicode support should be disabled or errors may occur." Only administrators with the **View server information** permission see it. Members see an error such as "Oops! We ran into some problems" when they post an emoji.

1. If you can't convert the database today, change the line to `false`. Emoji disappear again, but posts save.
2. When you have time to close the board, follow [Convert the database to utf8mb4](../../installing/maintenance/convert-to-utf8mb4.md).
3. If you changed the line to `false`, change it back to `true`.

After the conversion, the dashboard message should be gone too. The conversion can't be reversed, except by restoring your backup.

## If only one place fails, check the other tables

The dashboard checks only the table that holds posts. Emoji can work in posts and still fail somewhere else, such as in a feature that an [add-on](../../concepts/board/add-ons.md) provides.

1. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md).

   :::danger
   The next step rewrites any tables it converts. The only way back is to restore a backup.
   :::

2. In a terminal on the server, in your board's folder, run the conversion command again, and enter `y` if it asks you to confirm. It converts any tables that failed or were left out before.

   ```bash
   php cmd.php xf:convert-utf8mb4
   ```

3. If it lists tables that failed, note the reason it gives for each. For an add-on's table, send this to the add-on's author.

4. If it says "No convertable tables found. No action required.", the table probably belongs to an add-on and has a name that XenForo doesn't look for. Ask the add-on's author how to convert it to `utf8mb4`.

5. Open the board again.

## If none of these fixed it

Look in **Logs > Errors > Server error log** for an entry from the time you saved the emoji. Note it with your XenForo version and the page where it fails, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Database settings in config.php](../../installing/config/database.md): what `fullUnicode` does
- [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)
- [You see a database error](./database-error.md)
