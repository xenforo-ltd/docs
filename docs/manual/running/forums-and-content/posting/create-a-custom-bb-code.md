---
title: Create a custom BB code
description: Add a formatting tag of your own that XenForo replaces with HTML, give it a toolbar button, and copy tags between boards.
type: how-to
covers:
  - acp-task:XF:create-a-custom-bb-code
  - acp-navigation:XF:customBbCodes
  - route:XF:admin:bb-codes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A custom [BB code](../../../concepts/content/bb-code.md) is a formatting tag of your own, such as `[BOX]`, that members can use in their messages. XenForo replaces the tag with HTML that you write. Create one when the editor doesn't offer some formatting your members need. You need to be an administrator with the **Manage BB codes and smilies** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and to know some HTML.

## Steps

You can write a BB code yourself, or import ones that were exported from another board.

### Add a BB code

These steps create a `[BOX]` tag that puts a border around text.

1. In the admin control panel, go to **Content > BB code > Custom BB codes**, then select **Add BB code**.

2. In **BB code tag**, enter the name without brackets: `box`. Use only letters, numbers and underscores, up to 25 characters.

3. Enter a **Title** and, if you want, a **Description**.

4. Leave **Replacement mode** on **Simple replacement**. **PHP callback** runs code from an add-on instead: see [Ship a custom BB code](../../../../devs/guides/bb-code/add-a-bb-code.md).

5. In **Supports option parameter**, choose whether the tag takes an option, a value after an equals sign such as `[BOX=red]`. For this example, choose **No**. With **Yes**, the tag works only when it has an option.

6. In **HTML replacement**, enter the HTML, with `{text}` where the text between the tags should go:

   ```html
   <div style="border: 1px solid; padding: 10px">{text}</div>
   ```

   Use `{text}` only between HTML tags, never inside an attribute such as `href`. For a tag with an option, `{option}` stands for the option's value.

   :::warning
   XenForo doesn't check what a member enters as the option. If you use `{option}` as a link's address, a member could enter a script that runs when someone selects the link. Select **Advanced options** and use **Option match regular expression** to accept only safe values. For a web address, enter `#^https?://#i`.
   :::

7. To give the tag a toolbar button, choose an **Editor icon**: a **Font Awesome icon** name such as `fa-square`, or an **Image** that you upload.

8. To list the tag on the board's BB codes [help page](../../../using/getting-around/help-pages.md), fill in **Example usage**, such as `[BOX]Your text[/BOX]`.

9. To keep the tag out of [signatures](../../../using/profiles/edit-your-signature.md), clear **Allow this BB code in signatures**.

10. For a tag that makes a block, like this one, select **Advanced options** and set **Trim line breaks after** to `1`, so that a line break after the closing tag doesn't add an empty line.

11. Select **Save**.

12. If you chose an icon, [add the button to the editor's toolbars](./customize-the-editor-toolbar.md). It isn't added for you.

To change a BB code later, select it in the **Custom BB codes** list, make your changes and select **Save**.

### Import or export BB codes

To export:

1. In the admin control panel, go to **Content > BB code > Custom BB codes**, then select **Export**.
2. Select the BB codes you want.
3. Select **Export** at the bottom of the list. Your browser downloads a file called `bb_codes.xml`.

You can't export a BB code that belongs to an [add-on](../../../concepts/board/add-ons.md).

To import a file:

1. Export your own BB codes first, so you have a copy.

2. Go to **Content > BB code > Custom BB codes**, select **Import** and choose the XML file.

   :::danger
   If your board has a BB code with the same tag as one in the file, the import replaces it. This can't be undone, except by importing your own copy.
   :::

3. Select **Import**. The imported BB codes are turned on.

A BB code that uses a PHP callback works only if the board has the add-on with its code. An image used as an icon isn't part of the file.

## Check that it worked

On the board, write a post that contains `[BOX]Hello[/BOX]` and select **Preview**. The preview shows the text in a box. In the editor itself, you see the tags.

## Undo the change

Turn off the switch next to the BB code in the **Custom BB codes** list. Messages that use it show the tags as text until you turn it on again.

To remove it for good, select the delete icon next to it, then select **Delete**. Messages that use it show the tags as text, with the text between them intact. Export it first if you might want it back. A BB code that belongs to an add-on can only be turned off.

## Related

- [BB code](../../../concepts/content/bb-code.md): how tags work, and why changing one affects old messages
- [Built-in BB codes](../../../reference/bb-codes.md): check that XenForo doesn't have the tag already
- [Add a BB code media site](./add-a-media-site.md): embed videos and other media from a website
