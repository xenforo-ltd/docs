---
title: Add or edit a navigation entry
description: Add, edit, disable or delete a tab or link in the public navigation, including entries that link to a node.
type: how-to
covers:
  - acp-task:XF:add-a-navigation-tab
  - acp-navigation:XF:navigation
  - route:XF:admin:navigation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The [public navigation](../../../concepts/board/public-navigation.md) is the row of tabs near the top of every page of your board, and the links under each tab. Each tab or link is a navigation entry. Add one to send visitors to your shop, your rules or a busy [forum](../../../concepts/forums/index.md), or turn off one you don't need. This is a task for an administrator with the **Manage navigation** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

Every task starts at **Setup > Navigation > Public navigation** in the [admin control panel](../../../concepts/board/index.md).

### Add an entry

1. Select **Add navigation**.
2. In **Navigation ID**, enter a unique name of up to 50 letters, numbers and underscores, such as `ourShop`. XenForo uses it to tell entries apart.
3. In **Title**, enter the text visitors see.
4. Choose a **Parent navigation entry**. Leave it blank to make a tab, or choose a tab to put the link under it.
5. Set **Display order**. Among entries with the same parent, [lower numbers come first](../../../concepts/board/display-order.md).
6. Choose a **Type**, and fill in its settings:
   - **Basic** links to any address. Enter it in **Link**, including `https://`.
   - **Node** links to a [node](../../../concepts/forums/index.md), such as a forum. Choose it from the **Node** list. Only visitors who can view the node see the entry. Select **Display children in navigation** to list the nodes inside it as well.
   - **Callback** runs PHP code, and is for developers.
7. To limit who sees a **Basic** entry, enter a **Display condition** in XenForo's [template syntax](../../../concepts/styles-and-languages/template-syntax.md). `$xf.visitor.user_id` shows it only to logged-in members, and `!$xf.visitor.user_id` only to guests. Leave it empty to show the entry to everyone. Hiding an entry doesn't stop anyone from opening the page it leads to: [permissions](../../../concepts/groups-and-permissions/permissions.md) do that.
8. To open the link in a new browser tab, add an attribute under **Extra attributes**: enter `target` as the name and `_blank` as the value.
9. Leave **Enabled** selected, then select **Save**.

If you made a tab for a node, also [edit the node](../../forums-and-content/nodes/edit-a-node.md) and set its **Navigation section** to your tab. Otherwise a different tab, normally **Forums**, is selected while people are in it.

### Edit or turn off an entry

1. Find the entry in the list. The links under a tab are listed below it.
2. To turn it off or on, use the switch next to it. This takes effect straight away. Turning off an entry also hides everything under it.
3. To change it, select its title, make your changes, and select **Save**.

You can't change the **Navigation ID** or **Title** of an entry that came with XenForo or an [add-on](../../../concepts/board/add-ons.md). To change its title, follow the next section.

### Rename an entry that came with XenForo

The title of an entry that came with XenForo or an add-on is a [phrase](../../../concepts/styles-and-languages/phrases.md), a piece of text that you change separately. For example, to change the name of the **Forums** tab:

1. Go to **Appearance > Languages & phrases > Phrases**. You need the **Manage languages and phrases** admin permission.
2. Type `nav.forums` in the **Filter...** box, then select the phrase.
3. Enter the new name in **Phrase text**, then select **Save**.

For any other entry, the phrase is `nav.` followed by its navigation ID, such as `nav.whatsNew` for **What's new**. If your board has more than one language, or to go back to the original name, see [Customize a phrase](../languages/customize-a-phrase.md).

### Delete an entry

You can delete only entries you added. Turn off the others instead.

1. Check what's listed under the entry. To keep any of it, edit each of those entries and choose a different **Parent navigation entry**.

2. Select the delete icon next to the entry.

   :::danger
   Deleting an entry also deletes every entry under it, including any that came with XenForo or an add-on. This can't be undone.
   :::

3. Select **Delete** to confirm.

## Check that it worked

Open your board and look at the tabs. For a link under a tab, select the tab or open its menu with the arrow beside it. On a narrow screen, such as a phone, the tabs and links are in a menu opened by the button at the left of the navigation bar. If the entry has a display condition, or links to a private forum, also check it as someone who shouldn't see it. For a guest's view, open the board in a private browser window.

## Undo the change

To hide an entry you added, turn it off. To put back the original settings of one that came with XenForo or an add-on, [revert it](./revert-a-navigation-entry.md).

## Related

- [Reorder the navigation](./reorder-the-navigation.md): move several entries at once
- [Create a link forum](../../forums-and-content/nodes/create-a-link-forum.md): put a link in the forum list instead
- [Create a page](../../forums-and-content/nodes/create-a-page.md): make a page of your own to link to
