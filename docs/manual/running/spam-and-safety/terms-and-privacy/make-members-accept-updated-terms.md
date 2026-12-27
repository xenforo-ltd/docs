---
title: Require acceptance of new terms
description: Make every member accept the terms and rules again before they can go on using the board.
type: how-to
covers:
  - acp-task:XF:force-terms-agreement
  - acp-navigation:XF:forceAgreementTerms
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

People agree to your terms and rules when they register, and XenForo doesn't ask them again if you change the text. When a change matters, an administrator can make every member accept the terms again. Until they do, almost every page of the [board](../../../concepts/board/index.md) sends them to a page that asks them to accept.

This affects all existing members, including you and your staff. Guests aren't asked, and the admin control panel isn't affected. The privacy policy has [its own request](./make-members-accept-an-updated-privacy-policy.md).

## Before you start

- You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To see the menu item, you also need the **Manage help** admin permission.
- [Update your terms](./set-terms-and-privacy-policy.md) first, in every language your board uses. Members are asked once, so finish all the changes before you ask.

## Steps

1. In the admin control panel, go to **Communication > Help > Force terms and rules agreement**. The page shows when you last did this, or **Never**.
2. Select the link to your terms and check that they're the version you want members to accept.
   :::danger
   You can't withdraw the request once you've made it. It interrupts every member the next time they open a page.
   :::
3. Select the first **Save** button, below the question. The second one, under **Options**, only saves the setting described next.

### Let members open other pages first

Before they accept, members can still log out and open the help pages, the contact form and any [pages you've created](../../forums-and-content/nodes/create-a-page.md) alongside your forums.

If your terms are at an address of your own (**Custom URL**), you can let members open more of the board. On the same screen, under **Options**, enter addresses in **Force terms and rules agreement route whitelist**, one to a line, then select the **Save** button below it. Leave out your board's address: for `https://example.com/community/whats-new/`, where the board is at `https://example.com/community/`, enter `whats-new/`. Each entry allows that one page, not the pages below it. XenForo ignores the list if you use the built-in terms.

## Check that it worked

Open the board while you're logged in. You see "Please read and accept our terms and rules before continuing." with the terms below it, or a link to them if they're at your own address. Select the checkbox, then **Accept**, and the page you wanted opens.

To see whether one member has accepted, go to **Users > Search for users**, find and select the member, then select the **Change log** tab. **Accepted terms and rules** appears there with the date.

## Undo the change

Members who haven't accepted go on being asked. The only way to stop it is to set **Terms and rules URL** to **No terms and rules** in **Setup > Options > Basic options**. That also removes the link to your terms and the agreement at registration, and the request comes back if you choose terms again.

## Related

- [Accept updated terms and privacy policy](../../../using/account/accept-updated-terms.md): what members do
- [Create a notice](../../communication-and-seo/communication/create-a-notice.md): tell members about a change without stopping them
