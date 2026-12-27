---
title: Update the URLs of many licenses
description: Change the site URL of several XenForo licenses at once, on the customer area page or with a CSV file.
type: how-to
covers:
  - customer-area:XF:license-bulk-urls
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Each XenForo [license](./index.md) records the URL (web address) of the one [board](../../concepts/board/index.md) it's used on. If you hold several licenses and your boards' addresses change, you can update them together in the [customer area](../customer-area/index.md) on xenforo.com instead of opening each license. Only the customer account that holds the licenses can do this.

Changing a URL here only updates XenForo's record of where the license is used. It doesn't move your board or change its settings. A license covers one board, so if it moves to a different URL, remove XenForo from the old one. To change a license's site title, or a single URL, see [Set a license's site title and URL](./set-license-site-details.md).

## Before you start

- Keep a note of the URLs you're about to change, in case you need to go back. The CSV steps do this with a copy of the file.
- The CSV method appears only when you have 10 or more licenses. A CSV file is a table saved as plain text, which any spreadsheet program can open.

## Steps

### Edit the URLs on the page

1. Log in to the [customer area](https://xenforo.com/customers/) and go to the **Licenses** section.
2. Select the URL beside or below a license's name or key, and type the new one, including `https://`. If the license has no URL yet, the box says "Enter the URL for this license".
3. Repeat for each license you want to change.
4. Select **Save URL changes** at the bottom of the section. The message "Site URLs updated" appears.

### Edit the URLs in a CSV file

1. Log in to the [customer area](https://xenforo.com/customers/) and go to the **Licenses** section.
2. Select **CSV tools** at the bottom of the section.
3. Beside **Download license report**, select the file name. The file lists your valid licenses, one on each row, including any whose support and updates have expired.
4. Keep a copy of the file as it is, in case you need to go back to the old URLs.
5. Open the file and edit the **URL** column. Start each address with `https://`. Leave **License Key** as the first column and **URL** as the second: XenForo reads only those two. An empty URL clears the one on the license, and a license you remove from the file isn't changed.
6. Save the file in CSV format, with commas between the columns, not as a spreadsheet.
7. Back in **CSV tools**, choose the file beside **Upload license URL data**, then select **Upload license URL data CSV**. The message "Updated URLs successfully" appears.

## Check that it worked

Look through the URLs in the **Licenses** section, whichever method you used. XenForo skips an address that isn't valid and keeps the old one, without telling you which it skipped.

## Undo the change

Enter the old URLs and save again, or upload the copy of the report you kept.

## Related

- [Set a license's site title and URL](./set-license-site-details.md)
- [Renew support and updates](./renew-support-and-updates.md): renew several licenses together
- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md): move the board itself to a new address
