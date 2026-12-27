---
title: Uploads fail or files are too large
description: Match the message a member sees when an upload is refused to its fix, from the board's own limits to the server's.
type: troubleshooting
covers:
  - troubleshooting:XF:upload-fails
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A member adds a file to a [post](../../concepts/content/threads-and-posts.md) or message, and it's refused with a message such as "The uploaded file is too large.", or the upload stops without one. Files added this way are called [attachments](../../concepts/system/attachments-and-file-storage.md). Both the board and its server limit them. An [administrator](../../concepts/groups-and-permissions/administrators.md) can change the board's limits. The server's need access to the server, or help from your host.

## Before you start

You need the **Manage options** admin permission. Ask the member for the exact message, and the file's type and size, then find it here:

| Message | Go to |
| --- | --- |
| "The uploaded file is too large." or "The file is too large to be uploaded." | [Raise the board's size limit](#raise-the-boards-size-limit) |
| "The uploaded file is too large for the server to process." | [Raise the server's size limit](#raise-the-servers-size-limit) |
| No message: the file stays in the list but isn't attached | [Raise the server's size limit](#raise-the-servers-size-limit) |
| "The uploaded file does not have an allowed extension.", with a list of the types that are | [Allow the file type](#allow-the-file-type) |
| "You may only attach 10 files." (or another number), or "You have reached the maximum limit for attachment uploads. Please try again later." | [Check how many files there are](#check-how-many-files-there-are) |
| Starts "The upload failed because" | [Fix the server's temporary folder](#fix-the-servers-temporary-folder) |
| Says the image is invalid, too big or not an image | [Images can't be processed](./images-not-processed.md) |

If there's no **Attach files** button, the member doesn't have [permission](../../concepts/groups-and-permissions/permissions.md) to attach files there. See [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md).

After each fix, upload the same file again. It should appear in the list under the editor. Note a setting's old value before you change it. To undo a fix, put the old value back.

## Raise the board's size limit

1. In the admin control panel, go to **Setup > Options > Attachments**.
2. Raise **Maximum attachment file size**. It's in KB, and 1 MB is 1,024 KB. A new board allows 1,024 KB.
3. For video, raise the size under **Allow video/audio uploads with maximum file size**. Audio files must be within both limits.
4. Select **Save**.

If XenForo says "The specified value is greater than the maximum allowed by the configuration of this server", raise the server's limit first.

These options don't apply to avatars and profile banners, which only the server limits. The [Media Gallery](../../official-add-ons/media-gallery/running/set-upload-limits.md) and [Resource Manager](../../official-add-ons/resource-manager/running/control-file-uploads.md) add-ons have their own limits.

## Raise the server's size limit

:::note[XenForo Cloud]
On XenForo Cloud, you can't change the server's settings. Keep files within the maximum shown under **Maximum attachment file size**.
:::

PHP, the software that runs XenForo, has two limits, and the lower one applies.

1. In PHP's configuration, usually a file called `php.ini`, raise both values, or ask your host to. For example, to allow files of about 20 MB:

   ```ini
   upload_max_filesize = 20M
   post_max_size = 24M
   ```

2. Restart PHP.

3. Go to **Setup > Options > Attachments**. The text under **Maximum attachment file size** shows the server's new maximum.

4. Raise the board's limit too, if you need to.

If the upload still stops without a message, the web server or a service in front of it, such as a content delivery network, may be refusing the file before XenForo sees it. The web server's setting is [`client_max_body_size`](https://nginx.org/en/docs/http/ngx_http_core_module.html#client_max_body_size) on nginx and [`LimitRequestBody`](https://httpd.apache.org/docs/2.4/mod/core.html#limitrequestbody) on Apache.

## Allow the file type

1. Go to **Setup > Options > Attachments**.
2. Add the file's extension to **Allowed attachment file extensions**, on its own line and without the dot. For video and audio, select **Allow video/audio uploads with maximum file size** instead.
3. If images are refused and **Image optimization** is set to **Optimize images**, make sure that `webp` is in the list. XenForo converts images to that format before it checks them.
4. Select **Save**.

Video and audio also need the **Upload video/audio to posts** permission, or **Upload video/audio to direct messages** in a direct message.

## Check how many files there are

- **"You may only attach 10 files."** is the limit for one message. Raise **Maximum attachments per message** in **Setup > Options > Attachments**, or use a second message.
- **"You have reached the maximum limit for attachment uploads. Please try again later."** means the member has too many uploaded files that aren't in a posted message: 100, unless your board has a [different limit](../../installing/config/images-and-uploads.md). They can post those messages, remove files, or wait. XenForo deletes unposted files after a day or more.

## Fix the server's temporary folder

PHP saves each upload in a temporary folder before XenForo receives it. If the message says that the folder "was missing" or that the file "could not be written to the server", ask your host to check that:

- the folder in PHP's [`upload_tmp_dir`](https://www.php.net/manual/en/ini.core.php#ini.upload-tmp-dir) setting exists, and PHP can write to it
- the disk isn't full

If the upload was "only partially completed", the connection was interrupted, so try again first.

## If none of these fixed it

Look in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) at the time of the upload. If an entry says that a file or folder can't be written, see [A directory isn't writable](../errors/directory-not-writable.md). Otherwise, note the message, the file's type and size, and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md): every limit, and who can attach files
- [Attach files and images](../../using/editor/attach-files.md): what members do
- [Attachment options](../../reference/options/attachment.md)
