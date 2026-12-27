---
title: Export a member's data
description: Download a file of a member's account details, to give them a copy or move them to another XenForo board.
type: how-to
covers:
  - acp-task:XF:export-a-users-data
  - acp-navigation:XF:dataPortabilityExport
  - route:XF:admin:data-portability
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Some privacy laws let people ask for a copy of the personal data they gave you, in a form they can take elsewhere. An administrator can download one member's account details as an XML file (structured text that other software can read). Another XenForo [board](../../../concepts/board/index.md) can [import the file](./import-a-members-data.md) to create an account for them. Members can't download it themselves, so they have to ask you.

You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## What the file holds

- Username, email address and time zone
- Date of birth, website and location
- Signature and **About you** text
- Answers to your [custom user fields](../../../concepts/content/custom-fields.md)
- The email address for their Gravatar, if they use that service for their profile picture

It doesn't hold their password, user groups, [posts](../../../concepts/content/threads-and-posts.md), direct messages, uploaded files or IP addresses. If the member wants those too, collect them separately.

## Steps

1. In the admin control panel, go to **Users > Data portability > Export a user**.
2. In **Username**, start typing the member's name and select it from the list.
3. Select **Export**. Your browser downloads a file named `user.xml`.

The file is personal data, and it isn't encrypted. Send it to the member in a private way, and delete your copy when you no longer need it.

## Check that it worked

Open `user.xml` in a text editor or browser. It has the member's username and email address near the top.

If you see "No matching users were found." instead of a download, the name in **Username** isn't a member's exact username. [Find a member](../../members/users/find-a-member.md) shows how to look it up.

## Related

- [Export a list of members](../../members/users/export-a-member-list.md): basic details of many members at once
- [Delete a member](../../members/users/delete-a-member.md): when someone asks you to erase their data
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md)
