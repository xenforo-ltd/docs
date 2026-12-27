---
title: Move existing files to remote storage
description: Copy the public files already on your server to Amazon S3 or a compatible service before you switch your board over.
type: how-to
covers:
  - acp-task:XFAws:move-existing-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

When you [store files in Amazon S3](./store-files-in-amazon-s3.md) or a similar service, XenForo stops looking for them on your server. It doesn't move the files you already have, so copy them first or your board's avatars and thumbnails will be missing. XenForo has no tool for this. These steps use Amazon's command line tool, the AWS CLI, which also works with other services. You need command line access to your server, and to be an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage options** admin permission, which closing the board needs.

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), including the `data` folder.
- Create the bucket and the access key that [Store files in Amazon S3](./store-files-in-amazon-s3.md#before-you-start) describes.
- [Install the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-getting-started.html) on the server and set it up with that access key.
- If `src/config.php` sets `externalDataPath`, your files are in that folder instead of `data`. Use it in the command.

## Steps

:::warning[Unconfirmed]
This command hasn't been tested with a live storage account. Add `--dryrun` to the end of it to list what it would copy without copying anything.
:::

Run the command in the folder where XenForo is installed, as a system user that can read all of its files. For a service other than Amazon, add `--endpoint-url <endpoint>` to the command, with the same endpoint you'll use in `config.php`.

1. Copy the files. You can leave the board open for now. `data/local` is left out because XenForo always reads it from your server.

   ```bash
   aws s3 sync data s3://<bucket>/data --acl public-read --exclude "local/*"
   ```

   Each file is listed as it's copied, on a line that starts `upload:`. A large board can take hours.

2. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md), so that nobody uploads anything else. If you [run jobs from a server cron job](../../installing/server/set-up-cron-job.md), pause it.

3. Run the same command again. This time it copies only files that were added or changed since the first run.

4. Run the command once more with `--dryrun` at the end. If it lists nothing, every file is in the bucket.

5. Follow the [steps to store files in Amazon S3](./store-files-in-amazon-s3.md#steps) and its checks, then open the board and restart the cron job if you paused it.

## Check that it worked

Open an avatar that was uploaded before the move, and a post with an attached image.

Leave the old folder on the server. XenForo still uses `data/local`, and images you've already chosen in your settings, such as a logo, can still point to `data/assets`.

## Undo the change

Copying changes nothing on your server. If you haven't edited `config.php` yet, open the board again, restart the cron job if you paused it, and delete the copies from the bucket. If you have, see [how to go back to storing files on your server](./store-files-in-amazon-s3.md#undo-the-change).

## Related

- [Remote file storage with Amazon S3](./index.md)
- [Amazon S3 settings in config.php](./s3-storage-settings.md)
- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md): what's in each folder
