---
title: Create a help page
description: Add your own page to the board's Help section, and hide or reorder the pages that came with XenForo.
type: how-to
covers:
  - acp-task:XF:create-a-help-page
  - acp-navigation:XF:helpPages
  - route:XF:admin:help-pages
replaces:
  - /manual/communication/help
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Help pages are the pages behind the **Help** link at the bottom of your [board](../../../concepts/board/index.md). XenForo comes with several, such as **Smilies**, **BB codes** and **Cookie usage**. An administrator can add others, for example to explain how to get started. You write them in HTML, the language web pages are made of. You need the **Manage help** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Anyone can read a help page, including guests and banned members, and even while the board is closed. Don't put private information on one.

## Steps

### Add a help page

1. In the [admin control panel](../admin-control-panel/index.md), go to **Communication > Help > Help pages**, then select **Add help page**.

2. In **URL portion**, enter the end of the page's address. For example, `getting-started` gives an address ending in `help/getting-started/`. Use only letters, numbers, `_` and `-`, and not only numbers. No other help page can have the same one.

3. Enter a **Title** and a **Description**. Both appear in the list of help pages.

4. In **Display order**, enter a number. Pages with lower numbers come first. XenForo's own pages use 10 to 60.

5. In **Page content**, enter the HTML. For example:

   ```html
   <p>New here? Start with these:</p>
   <ul>
   	<li>Add a picture to your profile.</li>
   	<li>Introduce yourself in the Welcome forum.</li>
   </ul>
   ```

   You can also use [template syntax](../../../concepts/styles-and-languages/template-syntax.md), for example to show the visitor's name.

6. Leave **Enabled** selected, then select **Save**.

Two settings are for special cases:

- **Advanced mode** removes the box XenForo puts around the content, so your HTML controls the whole layout.
- **PHP callback** runs a developer's PHP code when someone opens the page, to supply data for it.

### Hide or reorder a built-in page

Start in **Communication > Help > Help pages**, which lists the pages.

- **To hide a page**, clear its toggle in the list.
- **To move a page**, select it, change **Display order**, and save. You can't edit the other fields of a page that came with XenForo or an [add-on](../../../concepts/board/add-ons.md).

Don't hide **Terms and rules** or **Privacy policy** this way: the links at the bottom of the board would lead to an error. [Set the terms and privacy policy](../../spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md) explains how to change or remove them.

## Check that it worked

Open the board and select **Help** at the bottom of the page. The page you added is in the list, in the position you chose. Select it to read it.

## Undo the change

To hide a page and keep its text, clear its toggle. To show it again, select the toggle. To move a page back, enter its earlier **Display order** and save. To delete one of your own pages, open it and select **Delete**. Its text can't be brought back, so copy it first if you might want it again.

## Related

- [Create a page](../../forums-and-content/nodes/create-a-page.md): a page that can appear in the forum list, with its own permissions
- [Create a notice](../../communication-and-seo/communication/create-a-notice.md): show a message without waiting for people to look for it
- [Read the help pages](../../../using/getting-around/help-pages.md): what members see
