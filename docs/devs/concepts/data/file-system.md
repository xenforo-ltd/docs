---
title: The abstracted file system
description: How add-ons read and write files through the `data://` and `internal-data://` mounts so storage can be local or remote.
type: explanation
covers:
  - concept:XF:file-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

XenForo stores avatars, attachments and other files through an abstracted file system. Code names a file with a path such as `data://demo_example/12.jpg`, and the board's settings decide where that is: a folder on the server, or a storage service such as Amazon S3. As an add-on developer, use these paths for every file your add-on saves while it runs. PHP's own file functions work only on boards that keep their files on the server.

## The four mounts

The part before `://` is called a mount. XenForo has four:

| Mount | Default folder | Who can open the files | What it's for |
| --- | --- | --- | --- |
| `data://` | `data` | Anyone with the address | Avatars, thumbnails and other public files |
| `internal-data://` | `internal_data` | Only code on the server | Attachments and other private files |
| `local-data://` | `data/local` | Anyone with the address | Public files that must stay on the board's own domain, such as XenForo's icons |
| `code-cache://` | `internal_data/code_cache` | Only code on the server | Templates and other data that XenForo has turned into PHP |

An add-on normally needs only the first two. Put a file in `data://` only if anyone may see it, because XenForo checks no permissions there. Keep your files in a folder named after your add-on.

An administrator can move each mount or replace it with a storage service: see [File settings in config.php](../../../manual/installing/config/file-storage.md).

## Reading and writing

`XF\Util\File` has methods for the common tasks:

```php
use XF\Util\File;

$path = 'internal-data://demo_example/report.json';

File::writeToAbstractedPath($path, json_encode($report));

if (File::abstractedPathExists($path))
{
    $report = json_decode(\XF::fs()->read($path), true);
}

File::deleteFromAbstractedPath($path);
```

Writing creates any missing folders and replaces a file that's already there. Deleting ignores an error, such as a file that doesn't exist.

`\XF::fs()` returns the file system itself, for everything the helpers don't cover. It comes from a PHP library, [Flysystem version 1](https://flysystem.thephpleague.com/v1/docs/), whose documentation lists the methods.

## Files that PHP needs on the server

Some code can't work with a mount path. PHP's ZIP class, for example, needs a real file. Copy the file to a temporary one, work on that, then copy the result back:

```php
$tempFile = File::copyAbstractedPathToTempFile('internal-data://demo_example/source.zip');

// Work on $tempFile, a normal path on the server.

File::copyFileToAbstractedPath($tempFile, 'internal-data://demo_example/result.zip');
```

`File::getTempFile()` gives you an empty temporary file. XenForo deletes both kinds at the end of the request. Temporary files are always on the server, whatever the mounts use.

## Addresses

To link to a file in `data://`, pass its path without the mount:

```php
$url = \XF::app()->applyExternalDataUrl('demo_example/12.jpg');
$fullUrl = \XF::app()->applyExternalDataUrl('demo_example/12.jpg', true);
```

The second form gives the full address, for places such as emails. Don't write `data/` in a template yourself, because the files may be on another domain.

Files in `internal-data://` have no address. Send them from a [page of your add-on](../../guides/controllers-and-routes/add-a-public-page.md) that checks permissions first. For files that members upload with your content, [attachments](../../guides/content/allow-attachments.md) do this for you.

## The effect of a storage service

On a board that uses a storage service, reading a file or checking that it exists can mean a request to another server. Record what you need in the database instead of asking the file system on each page. XenForo does this for avatars: a member's `avatar_date` says whether they have one, and is added to the address so that browsers load a changed picture.

Don't save files in your add-on's own folder either. It holds code, and an upgrade can overwrite what's there.

XenForo doesn't delete your files when the add-on is uninstalled. Call `File::deleteAbstractedDirectory('data://demo_example')` in an uninstall step of your [Setup class](../../guides/add-ons/write-a-setup-class.md), and do the same for `internal-data://`.

## Reacting to changes

XenForo fires the [code event](../architecture/code-events.md) [`mounted_file_write`](../../reference/code-events/add-ons-entities-and-users.md) after a file on a mount is written, moved, copied or deleted. An add-on can use it to clear a content delivery network's copy, for example. Set the listener's event hint to the mount's name, such as `data`. Without a hint, the listener is called twice for each change to `data://`. Changes to `local-data://` don't fire the event.

## Related

- [Handle file uploads](../../guides/files-and-http/handle-file-uploads.md)
- [Resize and manipulate images](../../guides/files-and-http/resize-images.md)
- [Attachments and file storage](../../../manual/concepts/system/attachments-and-file-storage.md): what administrators see
- [Make an add-on work on XenForo Cloud](../../guides/add-ons/support-xenforo-cloud.md)
