---
title: User states
description: What each account state means, from Valid to Disabled, what it stops a member doing, and how a ban differs.
type: explanation
covers:
  - concept:XF:user-states
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Every account on your board has a user state, which says whether the account is in full use, waiting for something or closed. Only an account in the **Valid** state gets its member's normal [permissions](../groups-and-permissions/permissions.md). If someone can log in but can't post, their user state is one of the first things for an administrator to check.

## The states

XenForo sets most states itself. An administrator can also choose any of them in the **User state** field when [editing a member](../../running/members/users/edit-a-member.md).

| State | When an account has it | How it ends |
| --- | --- | --- |
| **Valid** | Registration is complete and nothing is wrong. | Something puts the account in another state. |
| **Awaiting email confirmation** | The member has registered but hasn't followed the link in the confirmation email. | The member follows the link. |
| **Awaiting email confirmation (from edit)** | An existing member has changed their email address and hasn't confirmed the new one. | The member follows the link sent to the new address. |
| **Email invalid (bounced)** | An email to the member's address was permanently refused, or several came back over a number of days. | The member updates their email address, then confirms it if the board asks them to. |
| **Awaiting approval** | The board approves new members by hand, or a spam check flagged the registration. | Someone approves or rejects the member. |
| **Rejected** | Someone rejected the member in the approval queue, or a spam check refused the registration. | An administrator changes the state. |
| **Disabled** | An administrator closed the account. | An administrator changes the state. |

## From registration to Valid

Two settings in the **Registration setup** [option](../board/options.md) decide which states a new account goes through. With **Enable email confirmation** on, as it is by default, the account starts in **Awaiting email confirmation**. With **Enable manual approval** on, it goes to **Awaiting approval** after that, and a moderator or administrator decides in the [approval queue](../../moderating/approvals/approve-new-members.md). With both off, the account is **Valid** straight away.

A member who later changes their email address has to confirm it if **Enable email confirmation** is on, but doesn't need approval again. Until they confirm it, they lose their normal permissions. Administrators, moderators and members displayed as staff (with **Display user as staff** selected on their account) don't have to confirm a changed address.

**Email invalid (bounced)** depends on [bounce handling](../system/email-bounces.md), which you set up yourself (on XenForo Cloud, it's managed for you while the board uses the default email transport). XenForo doesn't give this state to administrators, moderators or members displayed as staff.

## What a member can do in each state

A member in any state other than **Valid** can still log in, but has the permissions of the **Unregistered / Unconfirmed** user group, the [built-in group](../groups-and-permissions/built-in-user-groups.md) that guests also use. Their own groups, and any permissions set for them personally, have no effect until the account is **Valid** again. They can't buy a [user upgrade](./user-upgrades-and-payments.md), and XenForo doesn't notify them about new [posts](../content/threads-and-posts.md) in the threads and [forums](../forums/index.md) they watch.

In the waiting states, a notice on the board tells the member what's wrong. For example: "Your account is currently awaiting confirmation. Confirmation was sent to `<email>`."

**Rejected** and **Disabled** go further. The member sees a message in place of almost every page: "Your account has been rejected.", with the reason if one was given, or "Your account has been disabled." A disabled administrator can't use the admin control panel either.

The state doesn't remove anything the member has posted. It can hide their profile: while an account is rejected, awaiting approval or awaiting its first email confirmation, other members who open the profile see "This user's profile is not available."

## How a ban differs

A ban isn't a user state, so you won't find it in the **User state** field. It's a separate record with its own reason and, if you choose, an end date, and the account keeps its state underneath. A banned member with a **Valid** account goes back to normal as soon as the ban is lifted.

While it lasts, a ban blocks the board like **Rejected** and **Disabled** do, with the message "You have been banned." and the reason and end date, if there are any. Use a ban for a member who broke the rules, and **Disabled** to close an account for any other reason.

The two meet in one case: if you permanently ban a member who is awaiting approval, XenForo changes their state to **Valid** so that they leave the approval queue. See [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md).

## Finding accounts by state

You can filter by user state and by banned state when you [search for members](../../running/members/users/find-a-member.md) or [batch update them](../../running/members/users/batch-update-members.md). [User criteria](../board/criteria.md), the rules that decide who a notice or trophy applies to, can check both too.

## Related

- [Configure registration](../../running/members/registration-and-login/configure-registration.md)
- [Resend a member's confirmation email](../../running/members/users/resend-a-confirmation-email.md)
- [Fix a bouncing email address](../../using/account/fix-a-bouncing-email.md): what a member does to get back to **Valid**
- [Account security locks](./security-locks.md): another way an account can be held, separate from its state
