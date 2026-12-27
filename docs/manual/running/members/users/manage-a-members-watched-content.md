---
title: Manage a member's watched content
description: Turn off the emails a member gets about every thread they watch, or stop them watching all of those threads.
type: how-to
covers:
  - acp-task:XF:manage-a-users-watched-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Members can [watch a thread](../../../using/notifications/watch-a-thread.md) to be told about new replies, with or without an email each time. If a member gets too many emails and can't change this themselves, you can turn off the emails for all their watched threads, or stop them watching those threads. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

This covers threads only. The admin control panel can't change the forums a member watches, so for those, send them the steps in [Manage watched threads and forums](../../../using/notifications/manage-watched-content.md).

## Steps

1. In the admin control panel, go to **Users > Search for users**, then [find the member](./find-a-member.md) and open their edit page.

2. At the top of the page, select **Actions**, then **Manage watched threads**. The option isn't there for a super administrator.

3. Choose an **Action**:
   - **Disable email notification** stops the emails. The member still watches the threads and still gets [alerts](../../../using/notifications/index.md), notices on the board, about replies.
   - **Stop watching threads** stops both the emails and the alerts, by clearing the member's whole list of watched threads.

   :::danger
   **Stop watching threads** can't be undone. XenForo doesn't keep a copy of the list.
   :::

4. Select **Save**.

Either choice affects only the threads the member watches now. XenForo can still add threads they start or reply to later, and send emails about them. To stop that too, open the **Preferences** section of the member's edit page, set **Watch content on creation** and **Watch content on interaction** to **No**, or to **Yes** for alerts without emails, then select **Save**.

## Check that it worked

The member's edit page shows "Your changes have been saved." You can't see the member's list from the admin control panel, but they can check it themselves on their **Watched threads** page.

## Undo the change

There's no way to reverse this for all the threads at once from the admin control panel. After **Disable email notification**, the member can turn emails back on for the threads they choose, on their **Watched threads** page. After **Stop watching threads**, they have to watch each thread again.

## Related

- [Watch content automatically](../../../using/notifications/watch-content-automatically.md): how members choose what they watch
- [Choose which emails you receive](../../../using/notifications/email-preferences.md): the member's other email settings
- [Edit a member](./edit-a-member.md)
