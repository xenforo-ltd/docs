---
title: Discourage a member
description: Make your board slow and unreliable for one member, without telling them, so that they lose interest and leave.
type: how-to
covers:
  - acp-task:XF:discourage-a-user
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Discouraging a member makes your board work badly for them: pages load slowly, and some come up blank or send them somewhere else. XenForo doesn't tell them why. Use it for a troublemaker who would register again if you banned them. [Ban, discourage and warn members](./index.md) lists the effects. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- **They can still post.** If you need to stop them now, [ban them](./ban-a-member.md).
- **It only works while they're logged in.** To affect them as a guest too, [discourage their IP address](./discourage-an-ip-address.md).
- **The settings are the same for everyone you discourage.** To make the effects stronger or weaker, go to **Setup > Options > User discouragement and discipline** before you start.

## Steps

1. In the admin control panel, [find the member](../../members/users/find-a-member.md) and open their account.
2. On the **User details** tab, select **Discouraged**.
3. Select **Save**.

## Check that it worked

Open the member's account again. **Discouraged** is shown at the top, above the tabs. You won't notice anything on the board yourself, because only that member is affected.

To list everyone you've discouraged, go to **Users > Search for users**. Under **Discouragement state**, clear **Not discouraged**, then search.

## Undo the change

Clear **Discouraged** on the member's account, then save. The board works normally for them from the next page they open.

## Related

- [User discouragement and discipline options](../../../reference/options/user-discouragement-and-discipline.md): every setting and its default
- [Create a warning action](./create-a-warning-action.md): discourage members automatically when they reach a number of warning points
- [Batch update members](../../members/users/batch-update-members.md): discourage many members at once
