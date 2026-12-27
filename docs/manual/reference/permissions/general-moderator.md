---
title: General moderator permissions
description: The permissions in the General moderator permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:general.approveRejectUser
  - permission:XF:general.approveUsernameChange
  - permission:XF:general.banUser
  - permission:XF:general.bypassUserPrivacy
  - permission:XF:general.cleanSpam
  - permission:XF:general.editBasicProfile
  - permission:XF:general.manageWarning
  - permission:XF:general.viewIps
  - permission:XF:general.viewWarning
  - permission:XF:general.warn
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **General moderator permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set them for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View IP addresses | Yes, No or Never | `general.viewIps` | [Find accounts that share IP addresses](../../moderating/members/shared-ip-addresses.md), [List a member's IP addresses](../../moderating/members/member-ip-addresses.md) |
| Bypass user privacy | Yes, No or Never | `general.bypassUserPrivacy` | [Moderators and member privacy](../../moderating/concepts/bypassing-member-privacy.md), [Control your privacy](../../using/settings/control-your-privacy.md) |
| Use the spam cleaner | Yes, No or Never | `general.cleanSpam` | [Clean up gallery spam](../../official-add-ons/media-gallery/moderating/check-ips-and-clean-spam.md), [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md) |
| View warning details | Yes, No or Never | `general.viewWarning` | [View a member's warnings](../../moderating/warnings/view-warnings.md), [Removed or edited posts and warnings](../../using/posting/warnings-and-moderator-changes.md) |
| Give users warnings directly | Yes, No or Never | `general.warn` | [Warn a member from their profile](../../moderating/warnings/warn-a-member.md), [Warnings](../../moderating/warnings/index.md) |
| Delete all warnings | Yes, No or Never | `general.manageWarning` | [Expire or delete a warning](../../moderating/warnings/expire-or-delete-a-warning.md), [Create a warning type](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md) |
| Edit basic user profiles | Yes, No or Never | `general.editBasicProfile` | [Edit a member's profile](../../moderating/members/edit-a-members-profile.md), [Edit your account details](../../using/profiles/edit-your-account-details.md) |
| Approve / reject users | Yes, No or Never | `general.approveRejectUser` | [Approve or reject new members](../../moderating/approvals/approve-new-members.md), [Approvals](../../moderating/approvals/index.md) |
| Approve / reject username change | Yes, No or Never | `general.approveUsernameChange` | [Approve or reject username changes](../../moderating/approvals/approve-username-changes.md), [View the username change log](../../running/system/logs-and-maintenance/view-the-username-change-log.md) |
| Ban users | Yes, No or Never | `general.banUser` | [Ban a member from their profile](../../moderating/members/ban-a-member.md), [Edit or lift a ban](../../moderating/members/lift-a-ban.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Create a warning type](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md)
- [Warnings](../../moderating/warnings/index.md)
- [Clean up gallery spam](../../official-add-ons/media-gallery/moderating/check-ips-and-clean-spam.md)
- [Find members by IP address](../../running/members/users/find-members-by-ip-address.md)
- [Stop spam](../../running/spam-and-safety/spam/index.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
