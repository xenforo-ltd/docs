---
title: Require acceptance of a privacy policy
description: Make every member accept the privacy policy again before they can go on using the board.
type: how-to
covers:
  - acp-task:XF:force-privacy-policy-agreement
  - acp-navigation:XF:forceAgreementPrivacy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

People agree to your privacy policy when they register, and XenForo doesn't ask them again if you change it. When you start using personal data in a new way, an administrator can make every member accept the policy again. Until they do, almost every page of the [board](../../../concepts/board/index.md) sends them to a page that asks them to accept.

This affects all existing members, including you and your staff. Guests aren't asked, and the admin control panel isn't affected. The terms and rules have [their own request](./make-members-accept-updated-terms.md). If you make both, members accept the privacy policy first, then the terms.

## Before you start

- You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To see the menu item, you also need the **Manage help** admin permission.
- [Update your privacy policy](./set-terms-and-privacy-policy.md) first, in every language your board uses. Members are asked once, so finish all the changes before you ask.

## Steps

1. In the admin control panel, go to **Communication > Help > Force privacy policy agreement**. The page shows when you last did this, or **Never**.
2. Select the link to your privacy policy and check that it's the version you want members to accept.
   :::danger
   You can't withdraw the request once you've made it. It interrupts every member the next time they open a page.
   :::
3. Select the first **Save** button, below the question. The second one, under **Options**, only saves **Force privacy policy agreement route whitelist**: the addresses members can open before they accept. It applies only when your policy is at an address of your own, and you fill it in like [the list for the terms](./make-members-accept-updated-terms.md#let-members-open-other-pages-first).

## Check that it worked

Open the board while you're logged in. You see "Please read and accept our privacy policy before continuing." with the policy below it, or a link to it if it's at your own address. Select the checkbox, then **Accept**, and the page you wanted opens.

To see whether one member has accepted, go to **Users > Search for users**, find and select the member, then select the **Change log** tab. **Accepted privacy policy** appears there with the date.

## Undo the change

Members who haven't accepted go on being asked. The only way to stop it is to set **Privacy policy URL** to **No privacy policy** in **Setup > Options > Basic options**. That also removes the link to your policy and the agreement at registration, and the request comes back if you choose a policy again.

## Related

- [Accept updated terms and privacy policy](../../../using/account/accept-updated-terms.md): what members do
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md)
