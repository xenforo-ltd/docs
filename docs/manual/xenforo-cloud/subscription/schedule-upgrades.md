---
title: Schedule Cloud upgrades
description: Choose the maintenance hour for your Cloud board and when new versions are installed, move an upgrade, or upgrade now.
type: how-to
covers:
  - customer-area:XF:cloud-upgrades
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

On XenForo Cloud, XenForo installs new versions of its software on your [board](../../concepts/board/index.md) for you. You choose the hour, and whether to upgrade straight away or wait: for example, to give your [add-ons](../../concepts/board/add-ons.md) time to support a new version. You do this in the [customer area](../../account/customer-area/index.md) on xenforo.com, with the customer account that holds the subscription.

You can delay an upgrade, but not refuse it. Each release has a cut-off date, after which every board is upgraded. Security patches are installed automatically and can't be rescheduled.

## Before you start

- If you're going to upgrade now, [back up your board](../backups/back-up-now.md) first. You can't go back to the earlier version from the customer area.
- Check that your add-ons support the new version.

## Steps

### Choose when upgrades happen

1. Log in to the [customer area](https://xenforo.com/customers/).

2. Under **Cloud sites**, select the tools icon beside your board's address, then select **Edit maintenance options**. The item appears once the board has been set up.

3. In **Maintenance hour**, choose an hour when few members are online, then choose your time zone in the list next to it. XenForo aims to do its maintenance during this hour, but it isn't guaranteed.

4. Choose when to install each kind of release:
   - **Schedule maintenance upgrades** is for smaller releases, such as 2.3.3 to 2.3.4.
   - **Schedule major upgrades** is for larger releases, such as 2.3.3 to 2.4.0. These have a later cut-off date.

   | Choice | When the upgrade is scheduled |
   | --- | --- |
   | **As soon as possible** | At the first maintenance hour after the release |
   | **As far in the future as possible** | On the cut-off date, unless you reschedule it |
   | **Defer upgrade for:** | The number of days you enter after the release, or the cut-off date if that's sooner |

5. Select **Save options**.

These choices apply to upgrades that XenForo schedules after you save them. To move an upgrade that's already scheduled, reschedule it.

### Reschedule an upgrade

XenForo emails the address on your customer account when it schedules an upgrade. Until the upgrade starts, you can move it to any date up to the cut-off.

1. In the customer area, find your board under **Cloud sites**. Its upgrades are listed on the **Subscription** tab, under **Scheduled software upgrades**.
2. Select the upgrade's date. If you can't select it, it's a security patch.
3. In **Schedule for**, choose a date and an hour.
4. In **Timezone**, choose the time zone for that date and hour. Check this every time, because the form doesn't remember the one in your maintenance options.
5. Select **Reschedule**.

### Upgrade now

1. In the customer area, find the upgrade on your board's **Subscription** tab, under **Scheduled software upgrades**.

2. Select **Upgrade now** next to it. A confirmation opens.

   :::danger
   The upgrade starts as soon as you confirm. You can't cancel it or go back to the earlier version from the customer area.
   :::

3. Select **Upgrade now** to confirm.

## Check that it worked

- **After you reschedule:** the new date and time appear next to the upgrade on the **Subscription** tab, in the time zone from your maintenance options.
- **After an upgrade:** you get an email that says it's complete, and **Version:** at the bottom of your board's box shows the new version.

## Undo the change

To change when upgrades happen, edit the maintenance options or reschedule the upgrade again. An upgrade that has been installed can't be reversed from the customer area. If it causes a problem, [contact support](../../account/customer-area/contact-support.md).

## Related

- [Automatic updates on XenForo Cloud](../software-xenforo-cloud-updates.md): which software XenForo updates for you
- [Manage your Cloud subscription](./manage-your-subscription.md)
- [Read Cloud status alerts](./read-status-alerts.md)
