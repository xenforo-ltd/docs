---
title: Post a resource update
description: Tell people who follow your resource what's changed, with a titled message on its page.
type: how-to
covers:
  - feature:XFRM:post-update
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

An update is a message with its own title that you add to a resource in [XenForo Resource Manager](../index.md), such as a list of changes or an answer to a common question. It appears on the resource's page, and people who [watch the resource](../using/watch-resources.md) hear about it. If you also have a new file, link or price, [release a new version](./release-a-new-version.md) on the same form.

The author can post updates, and so can members of the resource's [team](../concepts/resource-teams.md). Both need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

## Before you start

A resource that's still [waiting for approval](../concepts/hidden-resources.md) can't have updates, so the button isn't there until a moderator approves it.

## Steps

1. Open the resource. The [**Your resources**](../using/view-an-authors-resources.md) page lists yours.
2. Select **Post an update**, above the description. The **Update resource** form opens.
3. If the form starts with a **Release a new version** or **Replace download** checkbox, leave it clear unless you have something new for people to get. Leave the **Post an update** checkbox selected.
4. Enter an **Update title**, up to 100 characters. Say what's changed, such as "Three new maps".
5. Write the **Update message**. By default, it can have up to 50,000 characters. XenForo saves [a draft](./save-a-draft.md) as you type.
6. To add pictures, select **Attach files** below the message. It's for images, and also for video and audio if you have permission to upload them. If the button isn't there, you don't have the **Upload images with updates/resources** permission.
7. Select **Save**.

## Check that it worked

The resource's **Updates** tab opens, with your update at the top.

If the update says "This message is awaiting moderator approval, and is invisible to normal visitors.", a moderator has to approve it before anyone is told about it.

Otherwise, XenForo now:

- sends an [alert](../../../using/notifications/read-your-alerts.md) to members watching the resource, and an email to those who chose one. Members who watch the [category](../concepts/categories.md) hear about it too, if they asked for updates;
- changes the resource's **Last update** date. By default, the list of resources is in order of that date, so yours moves to the top;
- posts a reply in the resource's [discussion thread](../concepts/discussion-threads.md), if it has one. The reply is in the author's name, even if a team member posted the update. It has the update's title, the start of its message and a link.

## Undo the change

[Edit or delete the update](./edit-or-delete-an-update.md). Deleting it hides the alerts from members, but doesn't take back emails already sent or the reply in the discussion thread.

## Related

- [Versions and updates](../concepts/versions-and-updates.md): choose between an update, a new version and an edit
- [Edit your resource](./edit-a-resource.md): change the description without telling anyone
- [Read updates and version history](../using/read-updates-and-versions.md): what readers see
