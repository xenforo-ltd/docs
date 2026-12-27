---
title: Import a member from another board
description: Create a member account from a data portability file exported from another XenForo board.
type: how-to
covers:
  - acp-task:XF:import-a-users-data
  - acp-navigation:XF:dataPortabilityImport
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

If someone has a file of their account details from another XenForo [board](../../../concepts/board/index.md), an administrator can create an account from it, so they don't have to fill in their profile again. The file comes from that board's [Export a user](./export-a-members-data.md) page and holds one member. It brings their username, email address and profile, but not their posts, password or user groups.

You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Check that your board [can send email](../../../installing/email/test-outbound-email.md). The new member needs an email from it to set a password.
- Check that nobody on your board already has the same username or email address. The import can't update an existing account.

## Steps

1. In the admin control panel, go to **Users > Data portability > Import a user**.
2. For **Import from uploaded XML file**, choose the file.
3. Select **Import**. XenForo creates the account and opens the list of members, newest first.

XenForo emails the new member a link to choose a password. The link works for 12 hours. After that, they can [request another one](../../../using/account/reset-your-password.md) from the login page.

If you see an error instead, no account was created:

- "A user with this username and/or email already exists." means someone on your board has one of them.
- "Please provide a valid data_portability_user XML file." means the file didn't come from **Export a user**, or is damaged.
- A message about the username or email address means it breaks one of your board's rules, such as the username length or a [banned email address](../bans-and-warnings/ban-an-email-address.md).

## Check that it worked

Select the new member at the top of the list and look through their details. They join the **Registered** [user group](../../../concepts/groups-and-permissions/built-in-user-groups.md), and don't need to confirm their email address or wait for approval.

Answers to custom user fields come across only where your board has a [field](../../../concepts/content/custom-fields.md) with the same field ID. XenForo ignores the rest.

The new member hasn't agreed to your terms or privacy policy. XenForo asks them to accept one only if you've ever required members to accept it again: see [Require acceptance of new terms](./make-members-accept-updated-terms.md) and [Require acceptance of a privacy policy](./make-members-accept-an-updated-privacy-policy.md). Send them a link to any that XenForo won't ask them about.

## Undo the change

[Delete the member](../../members/users/delete-a-member.md).

## Related

- [Create a member account](../../members/users/create-a-member.md): when there's no file
- [Edit a member](../../members/users/edit-a-member.md): add them to other user groups
- [Imports from other forum software](../../../official-add-ons/importers/index.md): move a whole board, not one member
