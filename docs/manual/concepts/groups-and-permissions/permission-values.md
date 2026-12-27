---
title: "Permission values: Yes, No and Never"
description: What Yes, No, Never and Inherit mean, why Never overrides Yes from any other group, and when to use each.
type: explanation
covers:
  - concept:XF:permission-values
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

When you set a [permission](./permissions.md) for a [user group](./user-groups.md) or a member, you choose **Yes**, **No** or **Never**. In a forum or other [node](../forums/index.md) there's a fourth choice, **Inherit**. If you're an administrator who sets permissions, the difference between them matters because most members are in several groups, and the groups may not agree.

## What each value means

| Value | Meaning | Where you can set it |
| --- | --- | --- |
| **Yes** | Allowed, unless another value is **Never**. | Everywhere |
| **No** | Not allowed by this group. Another group can still allow it. | Everywhere |
| **Never** | Not allowed, whatever any other group says. | Everywhere |
| **Inherit** | No change here: use the result from the level above. | Nodes, and add-on categories |

**No** means "this group doesn't give it", so it's the normal value for anything a group has nothing to say about. It's also what every permission in a new group starts as.

## How the values combine

For a member in two groups, permissions that apply to the whole board combine like this:

| One group | The other group | Result |
| --- | --- | --- |
| **No** | **No** | Not allowed |
| **Yes** | **No** | Allowed |
| **Yes** | **Never** | Not allowed |
| **No** | **Never** | Not allowed |

A value set for the member alone counts in the same way as one more group. It doesn't override **Never** either.

## Why Never is different

XenForo checks for **Never** first. Once it finds one, no **Yes** from another group, the member's own settings or a single forum can bring the permission back. The only way to restore it is to remove the **Never**, or take the member out of the group that has it.

That makes **Never** the right value for a restriction that must hold whatever else the member has. An example is a "Restricted" group for members who break the rules, with **Post new thread** set to **Never**. [Adding a member to it](../../running/members/groups-and-permissions/promote-or-demote-a-member.md) stops them starting threads, even if they're also a supporter.

:::warning
Don't use **Never** in the **Registered** group. Everyone with an account is normally in it, including you, so nobody could have that permission.
:::

## When to use each

- To give a group something, use **Yes**.
- To hold something back from most members and give it to some, use **No** in **Registered** and **Yes** in the smaller group.
- To take something away regardless of a member's other groups, use **Never** in a group made for that purpose.
- In a node, leave everything at **Inherit** except the permissions that need to differ there. **No** in a node does more than it does elsewhere: see [Node permissions](./node-permissions.md).

## Related

- [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md)
- [Analyze a member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md): find which group a **Never** comes from
- [The built-in user groups](./built-in-user-groups.md)
