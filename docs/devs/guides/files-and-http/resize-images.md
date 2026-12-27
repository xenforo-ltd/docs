---
title: Resize and manipulate images
description: Create thumbnails and resize or crop images with the image manager, which uses GD or Imagick.
type: how-to
covers:
  - extension-point:XF:images
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The image manager opens an image file and resizes, crops or rotates it. As an add-on developer, use it rather than PHP's image functions, because it works with [the image library the board uses](../../../manual/installing/server/choose-image-library.md), GD or Imagick, and respects the board's size limits.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have the image as a file on the server. An [upload](./handle-file-uploads.md) gives you one from `$upload->getTempFile()`. For an image that's already stored, call `\XF\Util\File::copyAbstractedPathToTempFile()` with its `data://` or `internal-data://` path.

## Steps

### Create a thumbnail

This method, in a service or a repository, makes a 200 by 200 pixel thumbnail and stores it. `$sourceFile` is the path of the file on the server, and `$targetPath` is where to store the result, such as `data://demo_example/thumbs/0/5.jpg`:

```php
public function createThumbnail(string $sourceFile, string $targetPath): bool
{
    $imageManager = \XF::app()->imageManager();

    $info = @getimagesize($sourceFile);
    if (!$info || !$imageManager->canResize($info[0], $info[1]))
    {
        return false;
    }

    $image = $imageManager->imageFromFile($sourceFile);
    if (!$image)
    {
        return false;
    }

    $image->resizeAndCrop(200, 200);

    $tempFile = \XF\Util\File::getTempFile();
    if (!$image->save($tempFile))
    {
        return false;
    }

    \XF\Util\File::copyFileToAbstractedPath($tempFile, $targetPath);

    return true;
}
```

`canResize()` says whether the image is within [the board's pixel limit](../../../manual/installing/config/images-and-uploads.md), which protects the server from running out of memory. `imageFromFile()` returns `null` if the file isn't a GIF, JPEG, PNG or WebP image that it can read. Always handle both cases.

Save to a temporary file and copy it, as here, because `save()` needs a path on the server. XenForo deletes temporary files at the end of the request.

### Choose the right method

Each of these methods changes the image you call it on. To make several sizes, open the source file again for each one.

| To do this | Call |
| --- | --- |
| Fit the image inside a box, and keep its proportions | `resize($width, $height)` |
| Fill a box exactly, and cut off what doesn't fit around the center | `resizeAndCrop($width, $height)` |
| Set the length of the shorter side | `resizeShortEdge($length)` |
| Cut out a part, starting at a point | `crop($width, $height, $x, $y)` |
| Turn clockwise | `rotate($degrees)` |
| Mirror the image | `flip(\XF\Image\AbstractDriver::FLIP_HORIZONTAL)` |
| Turn a photo the right way up | `transformByExif($orientation)`, with the number from the photo's EXIF data |
| Put another image on top, such as a watermark | `appendImageAt($x, $y, $other->getImage())` |

In the last row, `$other` is a second image, opened with `imageFromFile()`.

`resize()` leaves a smaller image as it is, unless you pass `true` as the third argument. `resizeAndCrop()` enlarges it to fill the box.

### Change the format or quality

`save()` keeps the original format and uses the board's image quality. To change them, pass an [image type constant](https://www.php.net/manual/en/image.constants.php) and a quality from 0 to 100:

```php
$image->save($tempFile, IMAGETYPE_WEBP, 80);
```

GD reads only the first frame of an animated GIF, so the result doesn't move. Imagick keeps the animation.

## Check that it worked

Run your code with an image that's wider than it's tall, and open the result. It's 200 by 200 pixels and shows the middle of the original, without stretching. To test the other library, [change the board's image library](../../../manual/installing/server/choose-image-library.md) and run it again.

## Related

- [Handle file uploads](./handle-file-uploads.md): uploads can be scaled down for you, without this code
- [The abstracted file system](../../concepts/data/file-system.md)
- [Image and upload settings in config.php](../../../manual/installing/config/images-and-uploads.md): the size limits and the quality
- [Create a job](../jobs-and-commands/create-a-job.md): process many images in the background, without a timeout
