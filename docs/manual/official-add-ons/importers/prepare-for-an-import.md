---
title: Prepare for an import
description: Install the importers add-on, back up, close the forum and gather database details and file paths.
type: how-to
covers:
  - acp-task:XFI:prepare
replaces:
  - /manual/importing/overview
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Before you [import another forum](./index.md) into your XenForo [board](../../concepts/board/index.md), you install the **XenForo Importers** [add-on](../../concepts/board/add-ons.md), put the old forum's data where your board can read it, and make a backup to return to. This is for an administrator who can also reach both forums' servers, or has help from someone who can. You need the **Manage add-ons** and **Import data** [admin permissions](../../concepts/groups-and-permissions/administrators.md), and **Manage options** to close the board.

:::note[XenForo Cloud]
XenForo can do the import for you, including the preparation. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Before you start

- Check that your software and version are [on the list](./index.md), and read the guide for it.
- Check that your board runs XenForo 2.3.1 or later. The version is at the bottom of every page in the [admin control panel](../../running/system/admin-control-panel/index.md).
- For Discourse, check that your server has the PHP extensions in [Import requirements](./import-requirements.md).

## Steps

### Install the importers

1. [Download **Importers**](../../account/licenses/download.md) from the customer area on xenforo.com, with the license for this board.
2. [Install the add-on](../../running/system/add-ons/install-an-add-on.md).

### Get the old forum's data ready

1. Close the old forum, using its own settings. Anything posted there after you copy its data won't be in your board. For a practice import, you can leave it open.
2. Back up the old forum's database and files, following its own instructions.
3. Make the database available to your board's server. A copy on the same server is best: an import makes a very large number of database requests, and each one takes longer over a network.
4. Copy the old forum's folders of attachments and avatars to your board's server, if they aren't there already. [Import requirements](./import-requirements.md) lists the folders for each kind of forum. Put them outside the folder that visitors can open in a browser.
5. Write down what the import will ask for:
   - the old database's server, port, name, username and password, and its table prefix if it has one. For MyBB, SMF and vBulletin, also note the character set, if the old forum sets one. These are in the old forum's configuration file.
   - the full path of each folder you copied, such as `/home/example/old-forum/uploads`.

### Get your board ready

1. If the board is new, check your own account. If its username or email address belongs to someone else on the old forum, [change it](../../running/members/users/edit-a-member.md), so that the import doesn't merge that person into your account. If the import [keeps the old ID numbers](./content-ids.md), the old forum's user with ID 1 is merged into your board's user with ID 1 whatever their names are.
2. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md) if members already use it. If you have to go back to the backup, anything they post during the import is lost.
3. [Back up your board](../../installing/back-up-and-move/back-up.md), both the database and the files. Do this last, just before the import. An import can't be removed again, so this backup is the only way back.

## Check that it worked

In the admin control panel, go to **Tools > Data maintenance > Import data**. **Import from** lists your old software under **Import target: XenForo**. If that group isn't in the list, or there's no list, the add-on isn't installed or is turned off.

You're ready to [configure and run the import](./run-an-import.md).

## Undo the change

[Open the board again](../../running/system/logs-and-maintenance/close-the-board.md), and [uninstall the add-on](../../running/system/add-ons/uninstall-an-add-on.md) if you don't need it. Delete the copies of the old forum's database and files when you've finished with them, because they hold members' personal data.

## Related

- [Switch from other forum software](../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move, including a practice import
- [Keeping content IDs during an import](./content-ids.md): only possible while your board is empty
