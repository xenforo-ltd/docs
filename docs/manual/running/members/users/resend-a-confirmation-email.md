---
title: Resend a member's confirmation email
description: Send the account confirmation email again to a member who hasn't confirmed their email address.
type: how-to
covers:
  - acp-task:XF:resend-a-confirmation-email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

When someone registers or changes their email address, XenForo can email them a link to confirm that the address is theirs. Until they follow it, they have only a guest's [permissions](../../../concepts/groups-and-permissions/permissions.md). If the email got lost or the link is too old, an administrator can send another. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Members can also [send it again themselves](../../../using/account/confirm-your-email.md) after logging in.

## Before you start

The member's [user state](../../../concepts/members/user-states.md), which says whether their account is in full use, must be **Awaiting email confirmation** or **Awaiting email confirmation (from edit)**. To list everyone who's waiting, go to **Users > Search for users**, clear every box under **User state** except those two, then select **Search**.

## Steps

1. In the admin control panel, go to **Users > Search for users**, [find the member](./find-a-member.md) and open their account.
2. Check the address in **Email**. If it's wrong, correct it, select **Save**, then open the member again.
3. Select **Actions** at the top of the page, then **Resend account confirmation**. If it isn't in the menu, the member isn't waiting to confirm an address.
4. Select **Resend email**.

## Check that it worked

XenForo shows "The confirmation email has been resent." Ask the member to look for an email with "Account confirmation required" in its subject, and to check their spam folder. The link works for three days, and links in earlier confirmation emails stop working.

When the member follows the link, their user state changes to **Valid**. If your board approves new members by hand, a new member goes to **Awaiting approval** first.

If the email doesn't arrive, see [Email isn't sending](../../../troubleshooting/email/email-not-sending.md). If you're sure who the member is, you can also [edit their account](./edit-a-member.md) and set **User state** to **Valid** yourself. This skips both the confirmation and any approval.

## Related

- [Approve or reject new members](../../../moderating/approvals/approve-new-members.md)
- [Email to a member is bouncing](../../../troubleshooting/email/email-bouncing.md): when the user state is **Email invalid (bounced)**
- [Configure registration](../registration-and-login/configure-registration.md): turn email confirmation on or off
