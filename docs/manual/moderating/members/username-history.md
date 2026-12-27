---
title: See a member's previous usernames
description: View the history of a member's username changes and reasons.
type: how-to
covers:
  - mod-action:XF:username-history
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When a member changes their username, XenForo keeps the old name, the date and any reason they gave. Look at this history when you don't recognize a name, or when you want to check whether a member has changed names to avoid being noticed. To see all of it, you need the **Bypass user privacy** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

Without that permission, you see what other members see: the old names from recent changes (30 days by default), with no dates or reasons.

## Steps

1. Open the [member's profile](../../using/profiles/view-a-profile.md), or open their member card: point to their name or avatar with a mouse, or tap it on a touch screen.
2. Select the clock icon beside their name. Its label, **Username changed**, appears when you point to it. A menu lists up to five **Previous usernames**, the most recent first. If there's no icon, there's no change you can see.
3. Select **See more** to open the full list. This link appears only if you have **Bypass user privacy**. Each row has the **Old username**, the **New username** and the **Date**.
4. If a row has an information icon beside the new username, point to it or select it to read the reason for the change. No icon means that no reason was recorded.

## Read the history

- **A shaded row** is a change that's hidden from other members, so don't mention that name in public.
- **Requests that are waiting or were rejected** aren't listed. You can see the waiting ones in the [approval queue](../approvals/approve-username-changes.md) if you're allowed to approve them.
- **A name you don't expect** may come from a second account. When an administrator [merges two accounts](../../running/members/users/merge-two-members.md), the deleted account's username is added to the history of the one that's kept.

## Related

- [View the username change log](../../running/system/logs-and-maintenance/view-the-username-change-log.md): how administrators see every member's changes, and hide one
- [Moderators and member privacy](../concepts/bypassing-member-privacy.md): what else the **Bypass user privacy** permission shows you
- [Change your username](../../using/account/change-your-username.md): how members do it
- [Find accounts that share IP addresses](./shared-ip-addresses.md): look for a second account
