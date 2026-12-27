---
title: Approve or reject new members
description: Approve, reject with a reason or spam clean registrations awaiting approval.
type: how-to
covers:
  - mod-action:XF:approve-reject-members
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Some boards check every new member by hand, and [spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md) can hold a registration that looks suspicious. Until you decide, the person can log in, but can do only what a guest (a visitor without an account) can. You need to be a [moderator](../concepts/moderators.md) with the **Approve / reject users** [permission](../../concepts/groups-and-permissions/permissions.md).

## Steps

1. On the board, select **Approval queue** in the [staff bar](../basics/staff-bar.md), the strip across the top of the page. New members are marked **User**. To see only them, [filter the queue](./filter-the-approval-queue.md).

2. Look at what XenForo shows about the person:
   - their username and when they registered
   - their IP address, if you have the **View IP addresses** permission. Select it to [look it up](../members/look-up-an-ip-address.md).
   - their email address, if you have the **Bypass user privacy** permission
   - why a spam check held them, if one did
   - their answers to any extra questions on the registration form
   - anything they [wrote before registering](../../using/account/post-before-registering.md), which is posted if you approve them
   - up to 5 recent changes to their account, if it could belong to a spammer

3. Choose an action beside the member:
   - **Approve** completes the registration.
   - **Reject with reason** closes the account to them without deleting it. You can enter a reason of up to 200 characters. They see it when they log in.
   - **Spam clean** runs the [spam cleaner](../members/clean-up-a-spammer.md), which normally [bans](../members/ban-a-member.md) them. It appears only if you have the **Use the spam cleaner** permission and the member is recent and not very active.

4. Select or clear **Notify user if action was taken**. If it's selected, XenForo emails the person to say they were approved or rejected, with your reason. It's selected to begin with, unless a spam check held them.

   :::danger
   **Spam clean** doesn't show you a form to check first. With XenForo's default settings, it also permanently deletes every [direct message](../../using/direct-messages/index.md) the member started, for everyone in it. This can't be undone.
   :::

5. Select **Save** at the bottom of the page. This also applies any choices you've made for other items in the queue.

Someone held by a spam check hasn't been asked to confirm their email address, even if the board normally requires it. Approving them completes the registration without that step.

## Check that it worked

The member is gone from the queue. If you approved them, they get the board's welcome message, if it has one, and can use the board normally. If you rejected them, they see "Your account has been rejected." or a message with your reason in place of almost every page.

## Undo the change

You can't change your decision from the queue. An administrator can:

- [accept someone who was rejected](../../running/spam-and-safety/spam/view-the-rejected-user-log.md)
- [undo a spam clean](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md), apart from the deleted direct messages. Lifting the ban this way leaves the member approved.
- [change the user state](../../running/members/users/edit-a-member.md) of someone who was approved by mistake (see [user states](../../concepts/members/user-states.md))

With the **Ban users** permission, you can also [ban](../members/ban-a-member.md) a member you shouldn't have approved.

## Related

- [Work through the approval queue](./approval-queue.md)
- [User states](../../concepts/members/user-states.md): what each state lets a member do
- [Configure registration](../../running/members/registration-and-login/configure-registration.md): for administrators, choose whether every new member needs approval
- [Find accounts that share IP addresses](../members/shared-ip-addresses.md)
