---
title: Download XenForo and add-ons
description: Download the full package or upgrade package for a license.
type: how-to
covers:
  - customer-area:XF:download
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Download XenForo when you're about to install a [board](../../concepts/board/index.md) on your own server, or to upgrade one by uploading files. You get it, and any official [add-ons](../../concepts/board/add-ons.md) you've bought, from the [customer area](../customer-area/index.md) on xenforo.com. You need the customer account that holds the [license](./index.md).

You often don't need to download anything for a board that's already running: the admin control panel can [upgrade XenForo](../../installing/upgrade/upgrade-with-one-click.md) and [install official add-ons](../../running/system/add-ons/install-official-add-ons.md) itself.

:::note[XenForo Cloud]
If your board is on XenForo Cloud, you don't download XenForo. The software is already installed and kept up to date for you.
:::

## Before you start

[Set the license's site URL](./set-license-site-details.md). Until you do, the download button is faded and doesn't work.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).

2. Under **Licenses**, find the license for this board and select **Download...**.

3. Choose a product, then select **Continue**. As well as **XenForo** and the add-ons you've bought, the list has **Importers**, the add-on for [moving from other forum software](../../official-add-ons/importers/index.md).

4. Choose a **Version**. The latest stable version your license can download is already selected. If support and updates have ended, you can choose only versions released before the end date, and some security releases. [Renew](./renew-support-and-updates.md) to get later ones.

5. If you're downloading XenForo, choose the package:
   - **For a new board**, clear **Download the upgrade package only**. You get the full package.
   - **To upgrade a board**, select **Download the upgrade package only**. The upgrade package leaves out the `.htaccess` file and the `data` and `internal_data` folders, so that you don't overwrite your own.

6. Select the checkbox to agree to the License agreement, and complete the verification check if it's shown.

   :::danger
   Downloading gives up your right to cancel your purchase. After that, refunds are given only in exceptional circumstances, at XenForo's discretion.
   :::

7. Select **Download**. Your browser saves a `.zip` file.

Keep the file private. It's made for your license, with your license key in its name, and may be installed only at the site URL shown on the form.

## Check that it worked

The name of the file starts with the product and version. For XenForo, it ends with `_full.zip` or `_upgrade.zip`, so you can tell which package you have. In the customer area, the license's **Recent downloads** tab lists it. On a narrow screen, that tab is only a download icon.

## Undo the change

There's no undo: once you've downloaded, you can't get back the right to cancel your purchase.

## Related

- [Install XenForo in your browser](../../installing/install/install-in-browser.md)
- [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md)
- [Install an add-on](../../running/system/add-ons/install-an-add-on.md)
