---
title: Edit your resource
description: Change a resource's title, description, links and other details without releasing anything new.
type: how-to
covers:
  - feature:XFRM:edit-resource
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

You can correct or improve the page of a resource you added to [XenForo Resource Manager](../index.md) at any time. An edit is quiet: nobody gets an alert, and the resource doesn't move up the list. To tell people about a change, [post an update](./post-an-update.md). To replace the files, [release a new version](./release-a-new-version.md).

You need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default. Members of the resource's [team](../concepts/resource-teams.md) who have it can edit the resource too.

## Steps

1. Open the resource. The [**Your resources**](../using/view-an-authors-resources.md) page lists yours.

2. Select the **•••** (**More options**) button above the description, then **Edit resource**.

3. Change what you need to. You see only the fields that apply to your resource:

   | Field | What it's for |
   | --- | --- |
   | **Title** | The name, with an optional [prefix](./choose-a-prefix.md) in front |
   | **Tag line** | The one-line description shown in lists |
   | **Version number** | The name of the latest version. You can correct it only in the first 24 hours after you release that version |
   | **External download URL** | Where the download is, if it's on another site |
   | **External purchase URL** and **Price** | Where to [buy the resource](./sell-a-resource.md), and for how much |
   | **Description** | The main text. **Attach files** adds pictures to it |
   | **Additional information URL** and **Alternative support URL** | [Links to your own pages](./add-support-links.md) |
   | **Upload a new icon**, or **Upload a custom icon** if it has one | The [resource's icon](./set-a-resource-icon.md) |

   Any other field is a [custom field](../../../concepts/content/custom-fields.md) that the board's administrators added.

4. Select **Save**. XenForo doesn't keep a draft of this form, so save before you leave the page.

Some things aren't on the form:

- **Tags:** see [Tag a resource](./tag-a-resource.md).
- **The type,** such as uploaded files or a link: see [Change a resource's type](./change-a-resource-type.md).
- **The category:** ask a [moderator](../../../moderating/concepts/moderators.md) to [move the resource](../moderating/move-resources.md).

## Check that it worked

The resource's page opens with your changes. If you changed the title, the title of its [discussion thread](../concepts/discussion-threads.md) normally changes too.

If you changed the **External download URL**, select **Go to download** to test it. XenForo drops an address it can't read, such as one with a space in it, without an error message. If the button is gone or doesn't work, [release a new version](./release-a-new-version.md) with the right address.

If the page says "Awaiting approval before being displayed publicly.", the board's spam checks held your edit. Other members can't see the resource until a moderator [approves it](../concepts/hidden-resources.md).

## Undo the change

Edit the resource again and put the old details back. If you no longer have the old description, a moderator may be able to find it in the [edit history](../../../moderating/posts/edit-history.md). XenForo doesn't keep old versions of the other fields there.

## Related

- [Versions and updates](../concepts/versions-and-updates.md): choose between an edit, an update and a new version
- [Delete your resource](./delete-a-resource.md)
- [Edit members' resources and updates](../moderating/edit-members-resources.md): for moderators
