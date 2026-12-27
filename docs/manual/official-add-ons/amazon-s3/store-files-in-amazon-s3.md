---
title: Store files in Amazon S3
description: Set up XenForo to keep avatars, thumbnails and other public files in Amazon S3 or a compatible service instead of on your server.
type: how-to
covers:
  - acp-task:XF:configure-s3
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You can keep your board's public files, such as avatars and attachment thumbnails, in Amazon S3, DigitalOcean Spaces or a similar service instead of in the `data` folder on your web server. You do that by adding lines to `config.php`, XenForo's settings file on the server. Private files, such as most original attachments, stay in `internal_data` on your server. [Remote file storage with Amazon S3](./index.md) explains when that's worth doing. You need to be an [administrator](../../concepts/groups-and-permissions/administrators.md) of the board, with an account with the service and access to your board's files on the server. XenForo 2.3 doesn't need an [add-on](./install-the-amazon-s3-add-on.md) for this.

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), including the `data` folder.
- Create a bucket, a container for files that DigitalOcean calls a Space. Use it only for these public files.
- Let anyone read the files in the bucket. XenForo gives each file a label called an access control list (ACL) that makes it public, and the bucket must accept that label.
- In Amazon S3, new buckets refuse these labels and block public access, so uploads fail until you [turn on ACLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html) and turn off `BlockPublicAcls` and `IgnorePublicAcls` for the bucket. Amazon explains its [public access settings](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html).
- Create an access key that can [use the bucket](./s3-storage-settings.md#connection-settings). Note its ID, its secret and the region of the bucket.
- [Copy your board's existing files to the bucket](./move-existing-files.md), and keep the board closed until you've finished here. [Closing the board](../../running/system/logs-and-maintenance/close-the-board.md) needs the **Manage options** admin permission.

## Steps

:::warning[Unconfirmed]
These settings haven't been tested with a live storage account. Try them on a [test copy of your board](../../installing/back-up-and-move/create-a-test-copy.md), with a separate bucket, before you use them on your real one.
:::

[Edit config.php](../../installing/config/edit-config-php.md) explains how to change the file safely. Replace each `<placeholder>` with your own value.

1. Add these lines to the end of `src/config.php`:

   ```php
   $s3 = function ()
   {
       return new \Aws\S3\S3Client([
           'credentials' => [
               'key' => '<access-key-id>',
               'secret' => '<secret-access-key>',
           ],
           'region' => '<region>',
       ]);
   };

   $config['fsAdapters']['data'] = function () use ($s3)
   {
       return new \League\Flysystem\AwsS3v3\AwsS3Adapter($s3(), '<bucket>', 'data');
   };

   $config['externalDataUrl'] = 'https://<bucket>.s3.<region>.amazonaws.com/data';
   ```

2. If you don't use Amazon, add an `endpoint` line and change the web address, as [Other storage services](./s3-storage-settings.md#other-storage-services) shows.

3. If the file already had an `externalDataUrl` line, delete the old one.

Keep the `data` folder on your server, and don't remove PHP's permission to write to it. XenForo still uses part of it.

## Check that it worked

1. Upload an avatar, then open the image in a new tab. Its address starts with your `externalDataUrl`.
2. Attach an image to a post. Its thumbnail appears.
3. In the admin control panel, go to **Logs > Errors > Server error log**, which needs the **View logs** admin permission. `AccessControlListNotSupported` means that ACLs are off for the bucket. `AccessDenied` means that the key or the bucket's access settings don't allow the request.

Then [open the board](../../running/system/logs-and-maintenance/close-the-board.md#undo-the-change) if you closed it.

## Undo the change

1. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md).
2. Copy the files from the bucket back to `data` on your server, so that you keep everything uploaded since the change. With the AWS CLI, run `aws s3 sync s3://<bucket>/data data`. PHP must be able to write to them.
3. Remove the lines you added to `src/config.php`, including `externalDataUrl`, and put back any line you deleted.
4. Open the board again.

## Related

- [Amazon S3 settings in config.php](./s3-storage-settings.md): what each line does
- [Move existing files to remote storage](./move-existing-files.md)
- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md)
