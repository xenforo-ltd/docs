---
title: Import from vBulletin 5 or 6
description: Copy a vBulletin 5 or 6 forum into XenForo, and choose whether its blogs and groups become forums.
type: how-to
covers:
  - acp-task:XFI:vbulletin-5-6
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

If you're moving from vBulletin 5 or 6, you can copy its members, forums, [threads and posts](../../../concepts/content/threads-and-posts.md), private messages (as [direct messages](../../../using/direct-messages/index.md)) and attachments into your XenForo [board](../../../concepts/board/index.md). You can also bring over its blogs and groups, which become forums. An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

The import also copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), [forum permissions](../../../concepts/groups-and-permissions/node-permissions.md), [moderators](../../../moderating/concepts/moderators.md), visitor messages (as [profile posts](../../../using/profiles/post-on-profiles.md)), [polls](../../../using/posting/add-a-poll.md), reputation (as **Like** [reactions](../../../concepts/content/reactions.md)), [thread prefixes](../../../concepts/content/thread-prefixes.md), [tags](../../../using/posting/tag-a-thread.md), edit history, infractions (as [warnings](../../../moderating/warnings/index.md)), custom FAQ pages and notices. It copies announcements if the old forum has them. A comment on a post becomes a reply that quotes the post. The import doesn't copy the old forum's design or plugins. **Data to import**, in step 4, lists everything it can copy.

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the **XenForo Importers** add-on, [back up your board](../../../installing/back-up-and-move/back-up.md) and [close it](../../../running/system/logs-and-maintenance/close-the-board.md).
- Have the vBulletin database's details. They're in a file called `config.php`. If you find more than one, use the one that contains `$config['MasterServer']`.
- If vBulletin keeps attachments or avatars as files, not in its database, those folders or complete copies must be on your board's server. Have their full paths, such as `/home/example/old-forum/attachments`.
- Decide whether you want the blogs and groups. You can't add them to the same import later.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo**, select **vBulletin 5.x, 6.x**, then select **Continue...**.
3. Enter the vBulletin database's details. XenForo fills in its own **MySQL server**, **MySQL port** and **MySQL username**, so change them if vBulletin's are different. Fill in **MySQL table prefix** and **Force character set** if `config.php` sets them. Each empty box shows the name of the `config.php` setting to copy. Select **Continue...**.
4. On the next page, clear anything under **Data to import** that you don't want. You can't add it once the import has started. Decide whether to select **Retain content IDs**, if it's available: see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
5. Set the options for the data you chose, using the table below, then select **Continue...**.
6. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
7. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).

The page in step 5 has these settings. It shows only the ones that apply to your import:

| Setting | What to enter |
| --- | --- |
| **Automatically merge users with the same email**, **Automatically merge users with the same username** | Whether an old member becomes part of a matching account on your board. See [Imported users, merging and passwords](../imported-users-and-passwords.md). |
| **Super administrator user IDs** | The value of `superadministrators` from `config.php`: one user ID, or several separated by commas. These administrators become super administrators, with full access. |
| **Path to avatars directory**, **Path to attachments directory** | Shown when vBulletin keeps these as files. Enter the full path on your board's server. A path that starts with `./` isn't a full path. If you clear a box, those files are skipped. |
| **Import blogs and groups**, **Import forums only** | **Import blogs and groups**, the default, also makes each blog and group a forum, in sections of their own. With **Import forums only**, blogs and groups are left out, with everything posted in them. |
| **Custom FAQ pages** | **Help pages** puts them in your board's [help section](../../../using/getting-around/help-pages.md), all at one level. **Page nodes, with parent node...** makes them [pages](../../../running/forums-and-content/nodes/create-a-page.md) in the forum list (a page is one type of [node](../../../concepts/forums/index.md)), and keeps the ones that were inside others there. |
| **Import notices as**, **Import persistent notices as** | How the old notices look: **Block**, **Scrolling**, **Floating** or **Fixed**. See [Create a notice](../../../running/communication-and-seo/communication/create-a-notice.md). |
| **Output XML file name** | The file that lists the old [smilies](../../../running/forums-and-content/posting/add-a-smilie.md). Leave it as it is. |

## Check that it worked

Before you complete the import, compare the numbers under **Import totals**, on the **Finalize import** page, with the old forum. If there are far fewer avatars or attachments, the folder is probably wrong: XenForo skips a file it can't find without telling you. Then check these:

- **Private forums:** when you open the board again, look at it while logged out, and as an ordinary member, to make sure they're still private. If you imported blogs and groups, check who can see those forums too.
- **User groups:** groups that XenForo had to add, such as super moderators and any you made yourself, may be allowed to do more than before. [Check the permissions](../../../running/members/groups-and-permissions/set-user-group-permissions.md) of each one before you open the board.
- **Administrators:** the old forum's administrators can now use your admin control panel. Go to **Groups & permissions > Staff > Administrators**, and [change what each one can do](../../../running/members/staff/set-administrator-permissions.md) if you need to.
- **Notices:** XenForo drops a condition it has no match for, so a notice may be shown to more people than before.
- **Paid subscriptions:** they become [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) that nobody can buy. Check the price and the [payment profile](../../../running/members/user-upgrades/configure-a-payment-profile.md) of each one, then select **Can be purchased**.

When you're happy with the result, [import the smilies](./import-vbulletin-smilies.md) and [redirect the old forum's links](../../vbulletin-redirects/set-up-redirects.md).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The import only reads the old forum, so you can run it again.

## Related

- [Reorder nodes](../../../running/forums-and-content/nodes/reorder-nodes.md): move the imported blogs and groups in the forum list
- [Make a forum private](../../../running/members/groups-and-permissions/make-a-forum-private.md)
- [An import stops or fails](../import-fails.md)
