---
title: Add a resource
description: Choose a category and type, and supply the title, tag line, version, files or links and description.
type: how-to
covers:
  - feature:XFRM:add-resource
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A resource is something you share in [XenForo Resource Manager](../index.md), such as a file to download or a guide, with a page of its own. You can add one if you're logged in and have the **Create resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in at least one [category](../concepts/categories.md) of resources. Registered members have it by default.

## Before you start

- Decide how people will get your resource. The form offers up to four [types](../concepts/resource-types.md), depending on the category.
- If you're uploading files, check them against the board's limits. By default, a resource can have up to five files of 2,048 KB (2 MB) each: ZIP, TXT, PDF, PSD or image files. Administrators can [change this](../running/control-file-uploads.md).

## Steps

1. Select **Resources** in the navigation at the top of the page. On a narrow screen, it's in the [menu](../../../using/getting-around/get-around-the-board.md).
2. Select **Add resource...**, then choose a category in the **Post resource in...** window. If you're already in the right category, select **Add resource** there instead.
3. Enter a **Title**. If there's a menu in front of the box, you can [choose a prefix](./choose-a-prefix.md), a label shown before the title.
4. In **Tag line**, describe the resource in one short line. It's required. The title and the tag line can each have up to 100 characters.
5. Under **Type**, choose one:
   - **Uploaded files**: select **Attach files** and choose your files.
   - **External download URL**: enter the address of the file on another site.
   - **External purchase**: enter a price and where to buy it. See [Sell a resource through another site](./sell-a-resource.md).
   - **Does not have a file**: the description is the whole resource, which suits a guide or an article.
6. Enter a **Version number**, such as `1.0`, if the form has the box. If you leave it empty, XenForo uses today's date, such as `2026-01-31`. XenForo doesn't show a version for a resource of the type **Does not have a file**.
7. Write the **Description**. [The message editor](../../../using/editor/index.md) covers formatting. To add pictures, select the **Attach files** button below the description. This one is for images, not for the files people download.
8. Fill in the rest of the form, if you need to. You see only the fields that the category uses:
   - **Tags**: keywords, separated by commas. The form says if there's a minimum. See [Tag a resource](./tag-a-resource.md).
   - **Additional information URL** and **Alternative support URL**: see [Add support and more information links](./add-support-links.md).
   - **Upload a new icon**: see [Set a resource icon](./set-a-resource-icon.md).
   - Any other field is a [custom field](../../../concepts/content/custom-fields.md) that the board's administrators added.
9. Select **Save**. If something is missing, a message says what.

## Check that it worked

Your resource's page opens. It has a **Download** button if you uploaded files, **Go to download** if you gave a download link, or **Buy for** and the price if it's for sale. A resource without a file has no button.

If the page says "Awaiting approval before being displayed publicly.", other members can't see the resource until a moderator [approves it](../concepts/hidden-resources.md).

## Undo the change

[Edit the resource](./edit-a-resource.md) to correct it, or [delete it](./delete-a-resource.md).

## Related

- [Save a resource draft](./save-a-draft.md): stop partway and finish later
- [Release a new version](./release-a-new-version.md): replace the files later
- [Add or remove resource team members](./manage-a-resource-team.md): let others help you maintain it
- [Resource discussion threads](../concepts/discussion-threads.md): why a thread about your resource may appear in a forum
