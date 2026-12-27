---
title: Check for upgrades
description: See whether your license can download a newer version of XenForo or an official add-on.
type: how-to
covers:
  - acp-task:XF:check-for-upgrades
  - acp-navigation:XF:upgradeCheck
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo asks xenforo.com whether your [license](../../account/licenses/index.md) can download a newer version of XenForo, or of an [official add-on](../../official-add-ons/index.md) you've installed. It does this by itself every 24 to 36 hours, and shows new versions and license problems on the dashboard, the first page of the [admin control panel](../../running/system/admin-control-panel/index.md). Run a check yourself when you've heard about a release, or after you've fixed a problem with your license.

To do this, you need to be an administrator with the **Upgrade XenForo** and **Perform checks and tests** [admin permissions](../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Tools > Checks and tests > Check for upgrades**. The page shows the date of the last check and its result.
2. Select **Check now...**.

### Include unsupported versions

The check only looks for stable versions. You can include versions that XenForo labels "Unsupported" too. Don't do this on a live board unless you're ready to run a version that isn't supported.

1. [Show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
2. Go to **Setup > Options > Basic options**. This also needs the **Manage options** admin permission.
3. Clear **Only check for stable upgrades**, then save the options.
4. Check for upgrades again.

To go back to stable versions only, select the option again and save.

## Check that it worked

The page reloads and shows one or more of these messages:

| Message | What it means |
| --- | --- |
| "Your version of XenForo and official add-ons are fully up-to-date. No issues were identified with your license." | There's nothing to do. |
| "XenForo `<version>` is now available." | You can [upgrade XenForo](./index.md#ways-to-upgrade). **Upgrade now** starts a [one-click upgrade](./upgrade-with-one-click.md). |
| "The following updates to official add-ons are now available:" | XenForo is up to date, but the add-ons listed aren't. See [Upgrade an add-on](../../running/system/add-ons/upgrade-an-add-on.md). |
| "The following issues should be resolved." or "The following issues must be resolved as soon as possible." | Something is wrong with your license or its details, or your board doesn't meet its terms. See [The upgrade check fails](../../troubleshooting/installing-and-upgrading/upgrade-check-fails.md). |
| "The last upgrade check failed. See the server error log for more details." | XenForo didn't get a usable answer from xenforo.com. See [The upgrade check fails](../../troubleshooting/installing-and-upgrading/upgrade-check-fails.md). |

## Related

- [Upgrades](./index.md): what to do before and after an upgrade
- [Upgrade XenForo with one click](./upgrade-with-one-click.md)
- [Renew support and updates](../../account/licenses/renew-support-and-updates.md): an expired license doesn't get new versions
