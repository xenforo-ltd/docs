---
title: Find and delete attachments
description: Search uploaded attachments by user, content type, date or size, view them and delete them.
type: how-to
covers:
  - acp-task:XF:manage-attachments
  - acp-navigation:XF:attachments
  - route:XF:admin:attachments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An attachment is a file that a member uploads with a message, such as a photo in a [post](../../../concepts/content/threads-and-posts.md). The attachment browser, in the admin control panel, lists every one on the [board](../../../concepts/board/index.md). Use it to see which files take the most space, check what one member has uploaded, or delete a file but keep the post it's in. You need the **Manage attached files** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The list includes files from private forums and direct messages, and anyone with this permission can open them.

## Before you start

If you plan to delete files, make a backup first. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).

## Steps

Find the files first, then delete the ones you don't want.

### Find an attachment

1. Go to **Content > Attachments**. The newest files are first, 20 to a page, each with its name, upload date, owner and size.

2. Select **Filter** above the list, and fill in what you know:

   - **Content type**: where the file is attached, such as posts.
   - **Username**: the member who uploaded it. Enter the whole name.
   - **Attached between**: a first and last date. Files from the last date aren't included, so enter the day after it. **Date presets** fills in the first date for you.
   - **Sort by**: choose **File size** and **Descending** to put the largest files first.

3. Select **Filter**. The filters in use appear above the list, and you can select one to remove it. If **Username** isn't among them, no member has that exact name, and the list shows everyone's files.

4. Select a file's name to open or download it, or **View host content** to open the post or other content it's attached to.

### Delete attachments

You don't need to delete files that were uploaded but never posted. The list marks them **Unassociated**, and XenForo deletes them itself after a day or more.

1. To delete one file, select the delete icon at the end of its row. To delete several, select their checkboxes, then select **Delete** below the list. **Select all** selects only the files on the page you're viewing.

   :::danger
   Deleting an attachment can't be undone. If the file belongs to an item in the Media Gallery [add-on](../../../concepts/board/add-ons.md), the whole item is deleted, with its comments and ratings.
   :::

2. Check the file name, or the number of files, then select **Delete** to confirm.

After you delete several files at once, the list comes back without your filters. Set them again before you select any more.

## Check that it worked

The files are gone from the list, and the posts they were in are still on the board. If a file had been placed in the text of a post, a link such as "View attachment 123" is left there, and it leads to an error page. [Edit the post](../../../moderating/posts/edit-a-post.md) to remove it.

Disk space is freed a little later: XenForo removes deleted files from storage once an hour, up to 1,000 each time.

## Undo the change

There's no undo. If you still have a copy of the file, edit the post and attach it again. [Restoring a backup](../../../installing/back-up-and-move/restore.md) also brings files back, but it returns the whole board to that time.

## Related

- [Set attachment limits](./set-attachment-limits.md): stop unwanted types or sizes of file from being uploaded
- [Attachments and file storage](../../../concepts/system/attachments-and-file-storage.md): where files are kept, and when XenForo deletes them
- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md): remove what a spammer posted
