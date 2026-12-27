---
title: Export a list of members
description: Download your members' names, email addresses, user groups and activity as a CSV file, for all members or only those you search for.
type: how-to
covers:
  - acp-task:XF:export-a-user-list
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

You can download a list of your board's members as a CSV file, a plain table that opens in any spreadsheet app. Use it to analyze your membership or to move the list to another service. Export everyone, or search first and export only the members who match. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

To save everything about one member instead, see [Export a member's data](../../spam-and-safety/terms-and-privacy/export-a-members-data.md).

## Steps

1. In the admin control panel, open the list of members you want:
   - For every member, go to **Users > List all users**.
   - For some of them, go to **Users > Search for users**, fill in the details to look for, and select **Search**. [Find a member](./find-a-member.md) covers the search form.
2. At the top of the list, select **Export user list**. Your browser downloads a file with a name like `XenForo Users 2026-01-31.csv`.

The file has every member the search found, not only those on the page you're looking at. It ignores anything you type in the **Filter...** box above the list. If the search finds only one member, XenForo opens that member's edit page, which has no export button.

The file holds personal data, including email addresses. Store it somewhere private, and delete it when you've finished with it.

## Check that it worked

Open the file. The first row has the column names, and each row after it is one member:

| Column | What it holds |
| --- | --- |
| `email` | Email address |
| `username` | Username |
| `last_activity` | Date of their last visit, as year-month-day, in UTC |
| `register_date` | Date they joined, in the same format |
| `user_state` | Their [user state](../../../concepts/members/user-states.md), such as `valid` or `email_confirm` (awaiting email confirmation) |
| `message_count` | Number of messages |
| `receive_admin_email` | `1` if they chose **Receive news and update emails** |
| `is_banned` | `1` if they're banned |
| `is_staff` | `1` if they're displayed as staff |
| `user_group_id` | ID number of their main [user group](../../../concepts/groups-and-permissions/user-groups.md) |
| `[3] Administrative` and similar | One column for each user group, with its ID and title. `1` means it's one of the member's secondary user groups |

A blank cell in a column that uses `1` means no.

Before you use the addresses for a mailing, leave out members whose `receive_admin_email` is blank. To write to members from XenForo itself, see [Email members](../../communication-and-seo/communication/email-members.md).

## Related

- [Find a member](./find-a-member.md)
- [Batch update members](./batch-update-members.md): change many members at once
- [Email members](../../communication-and-seo/communication/email-members.md)
