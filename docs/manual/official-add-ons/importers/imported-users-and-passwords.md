---
title: Imported users, merging and passwords
description: How members with the same name or email are handled and how old passwords keep working.
type: explanation
covers:
  - concept:XFI:user-merging-and-passwords
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

When you [import a forum](./index.md), its members become members of your XenForo board, and most can log in with the password they already have. On a XenForo board, though, no two members can have the same username or email address. This page is for the administrator who sets up the import and has to decide what happens to accounts that clash.

## When two accounts clash

XenForo compares each imported account with every member already on your board, first by email address and then by username. That includes members imported a moment earlier, so two accounts in the old forum can also clash with each other. Differences in capital letters or accents don't count, so "ALEX" and "alex" are the same username.

Two settings, in the **Users** part of the import's settings, decide what happens next:

- **Automatically merge users with the same email**
- **Automatically merge users with the same username**

Merging by email is selected by default when you import from phpBB, MyBB, SMF or Discourse, and not for XenForo, Invision Community or vBulletin. Merging by username is never selected by default.

## If the accounts are merged

Merging treats both accounts as one person. The old member's threads, posts and other content go to the account that's already on your board. Its message count goes up by the old one's, and it takes the earlier of the two registration dates.

The account on your board keeps its own username, email address and password. The old account's password, profile details, [user groups](../../concepts/groups-and-permissions/user-groups.md) and any ban aren't copied. Its avatar is different: the XenForo, vBulletin and Discourse importers copy avatars in a later step, so the old account's avatar can replace the one on your board.

The same email address nearly always means the same person. The same username often doesn't. When you combine two communities, "Alex" on one may be a stranger to "Alex" on the other, and a merge would give one person the other's [direct messages](../../using/direct-messages/index.md). A merge can't be undone without [restoring a backup](../../installing/back-up-and-move/restore.md), so merge by username only if you know that the names match the same people.

## If they aren't merged

Both accounts are kept, and the imported one is changed:

- **The same username** gets a number at the end, such as "Alex1".
- **The same email address** gets `+xf` before the `@`, such as `alex+xf@example.com`. XenForo's emails may not reach the member at that address.

XenForo lists these members under **Username conflicts** and **Email conflicts** when you [finalize the import](./finalize-an-import.md). Copy the lists then, because they aren't kept. Afterwards you can tell the members, [change a name or email address](../../running/members/users/edit-a-member.md), or [merge two accounts](../../running/members/users/merge-two-members.md) that turn out to be one person.

Two other changes can happen without a clash. Commas are removed from usernames, because XenForo doesn't allow them, and these are listed under **Username conflicts** too. If an active member's email address has an `@` but isn't valid, their account is marked **Email invalid (bounced)**, and XenForo asks them to correct it when they next visit. An address with no `@` is left out. See [User states](../../concepts/members/user-states.md).

## How old passwords keep working

A forum doesn't store passwords. It stores a hash, a scrambled form that can be checked against what someone types but not turned back into the password. The import copies the hash, and XenForo knows how each supported forum made it. When a member logs in with their old password for the first time, XenForo checks it the old way, then saves it in its own format. Members don't notice anything, and you can uninstall the XenForo Importers add-on without affecting them.

Some members need a new password:

- Accounts with no usable password in the old forum, such as those that logged in only through another service.
- Members imported from Discourse, where the old forum's database doesn't record how their password was hashed. See [Import from Discourse](./sources/import-from-discourse.md).

They can [reset it by email](../../using/account/reset-your-password.md), if their email address is right. Otherwise you can [set a new password](../../running/members/users/change-a-members-password.md) for them.

## Your own account

The administrator account you created when you installed XenForo can clash too. What to do depends on whether you [keep the old content IDs](./content-ids.md):

- **If you keep them**, member 1 of the old forum is merged into your account, whatever the two settings say. Give your account a username and email address that nobody used on the old forum before you start. You log in with your XenForo password afterwards, not the old one.
- **If you don't**, and you had an account on the old forum, merging by email joins it to your XenForo account when both have the same address. Without merging, you end up with two accounts.

## Related

- [Prepare for an import](./prepare-for-an-import.md)
- [Configure and run an import](./run-an-import.md): where the two settings are
- [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md)
