---
title: Create a warning type
description: Create a ready-made warning for moderators to give, with its points, expiry and the message sent to the member.
type: how-to
covers:
  - acp-task:XF:create-a-warning-type
  - acp-navigation:XF:userWarnings
  - route:XF:admin:warnings
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [warning](../../../moderating/warnings/index.md) records that a member broke the rules, and can add points to their account. A warning type is a ready-made one, such as "Inappropriate language", with its points and message already filled in, so that every moderator treats the same offense in the same way. You need to be an administrator with the **Manage warnings** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

A new board has four types, for inappropriate content, behavior, language and advertising. Each gives 1 point for 1 month. You can edit these instead of adding your own.

## Steps

1. In the admin control panel, go to **Users > User discipline > Warnings**.
2. Select **Add warning**, or select an existing type to change it.
3. In **Title**, name the offense. Moderators choose the type by this name, and it's recorded on the member's account.
4. In **Warning points**, enter how serious the offense is. Points do nothing by themselves until you [create a warning action](./create-a-warning-action.md). Enter `0` to record a warning without points.
5. Under **Points expiry**, select **Never**, or select **After time** and enter how long the warning counts for.
6. To stop moderators changing those values, clear **Points and expiry time are editable when giving warning**.
7. To add the member to [user groups](../../../concepts/groups-and-permissions/user-groups.md) until the warning expires, select them under **Extra user groups**. For example, a group with posting permissions set to [Never](../../../concepts/groups-and-permissions/permission-values.md) stops the member posting. If the warning never expires, they stay in the group until someone expires or deletes it.
8. Under **Direct message settings**, write the [direct message](../../../using/direct-messages/index.md) to the member in **Default title** and **Default text**. If you fill in both, the option to send it is already selected when a moderator chooses this type. They can edit the message or decide not to send it.
9. Select **Save**.

### Placeholders for the message

XenForo replaces these in the title and text. You can also use [BB code](../../../concepts/content/bb-code.md) in the text.

| Placeholder | Becomes |
| --- | --- |
| `{name}` | The name of the member being warned |
| `{staff}` | The name of the person giving the warning |
| `{title}` | The title of the content, such as the [thread](../../../concepts/content/threads-and-posts.md) that a post is in |
| `{content}` | The text of the content |
| `{url}` | The address of the content |

For a warning given from a member's profile, `{title}` and `{content}` are the member's name and `{url}` is their profile.

## Check that it worked

The type is in the **Warnings** list. On the board, select **Warn** on a post by a member who isn't staff, then choose your type under **Warning type**. Its points, expiry and message fill the form. Leave the page without selecting **Warn** at the bottom, and nobody is warned.

## Undo the change

On the **Warnings** page, select the delete icon next to the type, then confirm. Warnings that members already have keep their points, expiry and groups, whether you delete the type or change it.

## Related

- [Warn a member for content](../../../moderating/warnings/warn-for-content.md)
- [Expire or delete a warning](../../../moderating/warnings/expire-or-delete-a-warning.md)
- [Create a user group](../../members/groups-and-permissions/create-a-user-group.md)
