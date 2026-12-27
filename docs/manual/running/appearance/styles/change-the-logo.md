---
title: Change the logo and favicon
description: Upload or set the logo, favicon and app icons in the Basic options style property group.
type: how-to
covers:
  - acp-task:XF:change-the-logo
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Replace the XenForo logo at the top of your [board](../../../concepts/board/index.md) with your own, and add a favicon: the small icon on a browser tab. The images are [style properties](../../../concepts/styles-and-languages/style-properties.md), which are settings of a [style](../../../concepts/styles-and-languages/styles.md), so each style can have its own. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Prepare your image files. You can upload GIF, JPEG, PNG, SVG and WebP images. Only the logo is needed to replace XenForo's. The others are empty until you add them, except the push notification badge.

| Field | Where it's used | File |
| --- | --- | --- |
| **Logo URL** | The top of every page | Your logo |
| **2x logo URL** | In place of the logo on high-resolution screens, except on narrow ones such as phones | The same logo at twice the width and height. You don't need it for an SVG. |
| **Icon URL (192x192)** | The icon when someone installs the board as an app or adds it to their home screen | 192 × 192 pixels, usually PNG |
| **Icon URL (512x512)** | A larger version of the app icon | 512 × 512 pixels, usually PNG |
| **Metadata logo URL** | The picture beside a link shared on social media, when the page has no image of its own | Your logo or icon |
| **Favicon URL (32x32)** | Browser tabs and bookmarks | 32 × 32 pixels, PNG. The upload doesn't accept `.ico` files. |
| **Push notification badge URL** | The small icon on [push notifications](../../../using/notifications/push-notifications.md) | One color on a transparent background |

Give every file a different name, such as `logo-light.png` and `logo-dark.png`. An upload can replace an earlier image with the same name, even one that another style uses.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Style properties**.

2. If your board has more than one style, choose the one to change from the **Style:** menu above the list.

3. Select **Basic options**. This is a group of style properties, separate from the **Basic options** page under **Setup > Options**.

4. At the end of the **Logo URL** field, select the upload button (labeled **Upload file** when you point to it), and choose your logo. The field fills with the location of the uploaded file.

   If there are two fields, **Default** and **Alternate**, the style has light and dark [variations](../../../concepts/styles-and-languages/style-variations.md). Upload a logo to each, at the same size. To use one logo for both, clear the **Alternate** field. If you leave it alone, it keeps the old logo.

5. In **Public logo width** and **Public logo height**, enter the size to show the logo at, in pixels. Keep the proportions of your image: the board sizes the logo by its width.

6. Upload your other images to their fields in the same way. If **2x logo URL** has two fields and your logos differ, fill in both. If its **Alternate** field is empty, both variations use the **Default** one.

7. Select **Save**. Uploading a file with a new name doesn't change the board until you do.

8. If your logo is an SVG, go back to the list of groups, select **Emails**, upload a PNG version to **Email logo URL**, then select **Save**. The [activity summary email](../../communication-and-seo/communication/set-up-the-activity-summary-email.md) also shows your logo, and XenForo advises against SVG images in emails.

## Check that it worked

Open the board in the style you changed. If you use a different style yourself, [choose this one](../../../using/settings/choose-a-style.md) first. Your logo is at the top of the page, and your favicon is on the browser tab. On a phone, the logo is smaller and sits in the navigation bar. If the style has variations, select the **Style variation** icon at the bottom of the page and look at both.

Installed apps can take up to 24 hours to show a new icon.

## If the logo is blurry on phones

Phones show the **Logo URL** file, not the **2x logo URL** one, at up to 100 pixels wide. Their screens use two or three dots for each of those pixels, so a small image gets stretched.

Upload an SVG to **Logo URL**, or an image at least 300 pixels wide, following the steps above. If there are two fields, do it for both. Keep **Public logo width** and **Public logo height** at the size you want on larger screens, so the bigger file doesn't make the logo bigger there.

## Undo the change

Go back to **Basic options**, select **Revert customized value** beside each field you changed, and select **Save**. The logo from the [parent style](../../../concepts/styles-and-languages/style-inheritance.md) comes back, or XenForo's own if there isn't one. [Revert a style property](./revert-a-style-property.md) has more detail.

## Related

- [Change your style's colors](./change-the-colors.md)
- [Turn on light and dark style variations](./turn-on-style-variations.md)
- [Make the board installable as an app](../../system/board-settings/make-the-board-installable.md): what else it needs besides the icons
