---
title: Add a super moderator
description: Make a member a moderator of every forum, and choose which moderation tools they can use.
type: how-to
covers:
  - acp-task:XF:add-a-super-moderator
  - acp-navigation:XF:moderators
  - route:XF:admin:moderators
  - route:XF:admin:moderators/super
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A super moderator is a [moderator](../../../moderating/concepts/moderators.md) for the whole board: the tools you give them, such as editing and deleting other members' posts, work in every [forum](../../../concepts/forums/index.md) they can see. Add one when you want help with everything members post. For help in one place only, [add a forum moderator](./add-a-forum-moderator.md). You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

The person needs an account on your board. If they don't have one, ask them to register or [create it for them](../users/create-a-member.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > Staff > Moderators**.
2. Select **Add moderator**.
3. In **Moderator username**, enter the member's username.
4. In **Type of moderator**, leave **Super moderator** selected.
5. Select **Add moderator...**. A form opens for this moderator. They aren't added until you save it.
6. Leave **Display user as staff** selected to show the member publicly as staff, for example in the **Staff members** list on the [members page](../../../using/profiles/members-list.md), which the **Members** tab at the top of the board opens. It gives them no extra powers.
7. In **Add moderator to user groups**, you can select [user groups](../../../concepts/groups-and-permissions/user-groups.md) to put them in for as long as they're a moderator, such as **Moderating**. This is optional.
8. Select the [permissions](../../../concepts/groups-and-permissions/permissions.md) they need. None is selected for you. To give them every moderation tool, use the **Select all** checkbox that's on its own above **General moderator permissions**. Otherwise, choose from each group:
   - [**General moderator permissions**](../../../reference/permissions/general-moderator.md): dealing with members, such as banning them, giving warnings and cleaning up spam
   - [**Forum moderator permissions**](../../../reference/permissions/forum-moderator.md): threads and posts
   - [**Direct message moderator permissions**](../../../reference/permissions/direct-message-moderator.md): [direct messages](../../../using/direct-messages/index.md), such as editing other people's messages, but only in the direct messages the moderator is in
   - [**Profile post moderator permissions**](../../../reference/permissions/profile-post-moderator.md): [profile posts](../../../using/profiles/post-on-profiles.md), the posts on members' profiles
9. Select **Save**.

[Add-ons](../../../concepts/board/add-ons.md) can put more groups in the form. For example, the [Media Gallery](../../../official-add-ons/media-gallery/index.md) has its own moderator permissions.

## Check that it worked

On the **Moderators** page, the member is listed under **Super moderators**. When they next open the board, they see a **Moderator** menu in a bar at the top of the page, with links to the [approval queue](../../../moderating/approvals/index.md) and [reports](../../../moderating/reports/index.md).

If they can't see a private forum, being a moderator doesn't change that. [Give them access to the forum](../groups-and-permissions/set-node-permissions.md), on their own or through one of their groups.

## Undo the change

[Remove the moderator](./edit-or-remove-a-moderator.md#remove-a-moderator). Their account stays, as an ordinary member.

## Related

- [Edit or remove a moderator](./edit-or-remove-a-moderator.md): change these choices later
- [Moderating a board](../../../moderating/index.md): the guides to send your new moderator
- [A moderation option is missing](../../../moderating/basics/moderator-tool-missing.md)
- [Require two-step verification](../registration-and-login/require-two-step-verification.md): protect staff accounts
