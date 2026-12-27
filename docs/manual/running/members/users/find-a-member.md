---
title: Find a member
description: Find a member by username, email or IP address with the home page search box, the full search, or the list of every account.
type: how-to
covers:
  - acp-task:XF:find-a-user
  - acp-navigation:XF:listAllUsers
  - acp-navigation:XF:searchForUsers
  - route:XF:admin:users
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Before you can change a member's account, you have to find it in the admin control panel, which calls members "users". You can look up one person by username or email address, or list everyone who matches a set of conditions, such as joining last week. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

Use the search box on the admin control panel's home page when you know who you want, and the full search when you know only something about them.

### Look up one member

1. Open the home page of the admin control panel.
2. In **Search for users**, enter one of these:
   - All or part of a username.
   - A complete email address. Part of one doesn't work here.
   - An IP address, to see [who has used it](./find-members-by-ip-address.md).
3. Select **Search**. If one account matches, it opens. If several do, select the one you want from the list.

A number from 0 to 255 is taken as the start of an IP address. To find a member whose username is a number like that, use the full search below.

### Search by other details

1. Go to **Users > Search for users**. The **Standard search** tab opens.
2. Fill in only what matters. An account must match everything you enter. You can search by:
   - **Username** and **Email**. Part of either is enough, unless you select **Exact match**.
   - [User groups](../../../concepts/groups-and-permissions/user-groups.md).
   - The dates the member joined or last visited.
   - Counts, such as messages posted. Leave a maximum at `-1` for no limit.
   - Account status, such as [user state](../../../concepts/members/user-states.md), [security lock](../../../concepts/members/security-locks.md) or **Banned state**. Everything is selected to begin with, so clear what you don't want. To list only banned members, clear **Not banned**.
   - [Connected accounts](../../../concepts/members/connected-accounts.md) and your own [custom user fields](../profiles-and-trophies/add-a-custom-user-field.md).
3. Under **Sort**, choose the order.
4. Select **Search**. If only one account matches, it opens.

### Browse every member

Go to **Users > List all users**. The list shows 20 accounts to a page, in order of username. Use **Sort by** to change the order, for example to **Join date**, or type in the **Filter** box to narrow the list by username.

## Check that it worked

The member's account opens with their username after **Edit user:** at the top. In a list, the email address next to each username helps you tell similar names apart. Faded entries are accounts that are banned or whose user state isn't **Valid**.

"No records matched." means that no account fits. Remove a condition, or enter less of the name.

## Related

- [Edit a member](./edit-a-member.md): what you can change once you've found them
- [Export a list of members](./export-a-member-list.md): download the accounts your search found
- [Batch update members](./batch-update-members.md): change all of them at once
- [Search the admin control panel](../../system/admin-control-panel/search-the-admin-control-panel.md): the search at the top of every page finds members too
