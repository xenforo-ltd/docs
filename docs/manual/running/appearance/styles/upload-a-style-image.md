---
title: Upload an image for a style
description: Upload a logo, icon or other image from a style property's field, without needing access to the server's files.
type: how-to
covers:
  - acp-task:XF:upload-a-style-asset
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Some [style properties](../../../concepts/styles-and-languages/style-properties.md), the settings of a [style](../../../concepts/styles-and-languages/styles.md), hold the path of an image, such as your logo. Their fields have an upload button, so you can add the image from your computer without access to the server's files. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

These properties of XenForo have an upload button:

| Style property group | Properties |
| --- | --- |
| **Basic options** | **Logo URL**, **2x logo URL**, **Icon URL (192x192)**, **Icon URL (512x512)**, **Metadata logo URL**, **Favicon URL (32x32)**, **Push notification badge URL** |
| **Avatars** | **Default avatar image URL** |
| **Emails** | **Email logo URL** |

Style properties with a **Background** section also have the button, beside their **Image** field.

For an image that no property asks for, such as a background in your own CSS, [set an asset location](./set-a-styles-asset-locations.md) instead.

## Before you start

- Save the image as a GIF, JPEG, PNG, SVG or WebP file. For **Email logo URL**, use a PNG or similar rather than an SVG, for better compatibility.
- Give every image a different file name, such as `logo-2026.png` and `logo-2026-2x.png`. Uploads for the properties in **Basic options** share folders, whichever style they're for, and an upload replaces a file of the same name without asking. Two styles or two properties could then end up showing the same image.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Style properties**.
2. Open the **Style:** menu above the list and choose the style to change.
3. Select the group, such as **Basic options**, and find the property.
4. Select the upload button at the end of the field. Its tooltip is **Upload file**. **Logo URL** and **2x logo URL** have two fields when the style has light and dark [variations](../../../concepts/styles-and-languages/style-variations.md) turned on. Upload an image in each, or clear the **Alternate** field to use the same one for both. If you leave **Alternate** as it is, it keeps the old image.
5. Choose the image on your computer. When the upload finishes, the field shows the image's path, such as `data/assets/logo_default/logo-2026.png`.
6. Select **Save**. The style doesn't use the image until you do.

## Check that it worked

Open your board in the style you changed. For a logo, look at the top of the page. If you see the old image, reload the page.

If part of an SVG is missing, the file had content that XenForo removes for safety, such as a link to a file on another website. Save the image again without it, or use a PNG.

## Undo the change

[Revert the style property](./revert-a-style-property.md) to go back to the inherited image, or put the old path back in the field and save. The file you uploaded stays on the server, where it does no harm.

## If you export the style

[Exporting a style](./export-a-style.md) includes the path of an image you uploaded this way, but not the image itself. On another board, you'd upload it again. To send images along with a style, keep them in one of the style's [asset locations](./set-a-styles-asset-locations.md).

## Related

- [Change the logo and favicon](./change-the-logo.md): which image each property needs
- [Customize style properties](./customize-style-properties.md)
