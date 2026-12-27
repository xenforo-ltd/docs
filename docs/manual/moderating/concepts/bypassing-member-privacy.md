---
title: Moderators and member privacy
description: What the bypass user privacy permission lets a moderator see.
type: explanation
covers:
  - concept:XF:bypass-user-privacy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Members can limit who sees their profile, their activity and their online status, and who can contact them. **Bypass user privacy** is a [permission](../../concepts/groups-and-permissions/permissions.md) that ignores those choices, so that a [moderator](./moderators.md) can look into a problem with any account. This page is for moderators who have it, administrators deciding whether to give it, and members who want to know what staff can see.

Being a moderator or an administrator doesn't include this permission. An administrator has to select it for [the moderator](../../running/members/staff/add-a-super-moderator.md), under **General moderator permissions**, or set it for a [user group](../../concepts/groups-and-permissions/user-groups.md).

## What it lets a moderator see

- **Profiles that members have limited.** They can open the profile and see the contact details under **Identities** and the **Latest activity** tab, whatever the member chose in [their privacy settings](../../using/settings/control-your-privacy.md). They still need the ordinary **View member profiles** permission.
- **Profiles that are closed to everyone else.** These belong to members who are permanently banned, rejected, or waiting for approval or email confirmation.
- **Who is online.** Members who [hide their online status](../../using/settings/hide-your-online-status.md) or current activity are shown as if they didn't. In [**Current visitors**](../../using/profiles/whos-online.md), a warning icon also marks visitors who are looking at an error page.
- **All past usernames.** They see the member's [full username history](../members/username-history.md), not only recent changes.
- **Who is banned.** The names of banned members are crossed out. Moderators who can ban members see this even without **Bypass user privacy**.
- **The email address of a new member**, while the account is waiting in the [approval queue](../approvals/approve-new-members.md).

If the board has the XenForo Resource Manager [add-on](../../concepts/board/add-ons.md), they can also see who wrote an anonymous review.

## What it lets a moderator do

A moderator with this permission can post and comment on any profile, and send a [direct message](../../using/direct-messages/index.md) to a member who has limited who may contact them. They still need the ordinary permissions to post on profiles and start direct messages. Nobody can send a direct message to a banned or disabled account, or start a new profile post on a disabled one.

## What stays private

The permission doesn't open everything:

- **Direct messages.** Moderators can read only the ones they're in, and [messages that somebody reports](../profile-posts-and-messages/moderate-direct-messages.md).
- **A hidden date of birth.** It stays hidden on the profile.
- **Email addresses**, apart from the one case above. Administrators who can manage members see them in the admin control panel.
- **IP addresses.** These need [**View IP addresses**](../members/member-ip-addresses.md).
- **Private forums.** These depend on [node permissions](../../concepts/groups-and-permissions/node-permissions.md).
- **Private albums in the XenForo Media Gallery.** These have [a permission of their own](../../official-add-ons/media-gallery/concepts/album-privacy.md).

## Deciding who gets it

XenForo doesn't tell a member when somebody uses this permission, and doesn't record it. Give it to moderators who investigate accounts, such as those who handle bans, spam and new registrations. A moderator who only looks after threads and posts doesn't need it.

If your board has a [privacy policy](../../concepts/members/privacy-tools.md), it's a good place to say that some staff can see details members have hidden.

## Related

- [General moderator permissions](../../reference/permissions/general-moderator.md)
- [Control your privacy](../../using/settings/control-your-privacy.md): the choices that members have
- [Add a super moderator](../../running/members/staff/add-a-super-moderator.md)
