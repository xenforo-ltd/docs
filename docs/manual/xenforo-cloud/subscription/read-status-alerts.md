---
title: Read Cloud status alerts
description: See notices from the data center that may affect your XenForo Cloud boards, and dismiss the ones you've read.
type: how-to
covers:
  - customer-area:XF:cloud-alerts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A Cloud status alert is a notice from the data center that hosts your XenForo Cloud [board](../../concepts/board/index.md), about something that may affect it. Look for one when the board is slow or can't be reached and you haven't changed anything. Alerts are shown in the [customer area](../../account/customer-area/index.md) on xenforo.com, to the customer account that holds the subscription.

You don't have to keep checking. When an alert affects one of your boards, XenForo also emails the address on your customer account, with the subject "XenForo - Data center service alert". Later updates to the alert appear only in the customer area.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).
2. Select **Cloud alerts** at the top of the page. The number on it is how many alerts you haven't dismissed. If the button isn't there, no ongoing alert is listed for your boards.
3. Under **Active alerts**, read the alert. Each update has its own date, and **Affected hosts** names the board it applies to. **ALL** means the alert isn't about one board in particular. XenForo doesn't email you about those.
4. To clear an alert you've read from your active list, select **Dismiss** below it. An alert for **ALL** can't be dismissed.

Dismissing an alert hides it only from your active list. It doesn't mean the problem is fixed, and you can't move the alert back. An alert leaves the menu once it's no longer ongoing.

## Check that it worked

A dismissed alert is listed under **Dismissed alerts** in the same menu, where you can still read it, and the number on **Cloud alerts** goes down.

If your board has a problem and there's no alert that explains it, [contact support](../../account/customer-area/contact-support.md).

## Related

- [Manage your Cloud subscription](./manage-your-subscription.md)
- [The board is slow](../../troubleshooting/errors/board-is-slow.md)
