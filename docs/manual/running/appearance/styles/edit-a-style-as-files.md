---
title: Edit a style as files
description: Turn on designer mode to edit a style's templates in your own code editor and keep them under version control.
type: how-to
covers: []
replaces:
  - /devs/designing-styles
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it, and [edit templates in the admin control panel](./templates/edit-a-template.md) instead.
:::

Designer mode writes a [style's](../../../concepts/styles-and-languages/styles.md) customized [templates](../../../concepts/styles-and-languages/templates.md) and [style properties](../../../concepts/styles-and-languages/style-properties.md) to files on your server, and loads your changes to the template files back into XenForo. It's for people who design styles and can edit files and run commands on the server. You also need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

It's worth setting up if you change many templates, want to search and edit them in your own code editor, or want to record each change with a version control tool such as Git. For a few small changes, the template editor in the [admin control panel](../../system/admin-control-panel/index.md) needs no setup. See [Edit a template](./templates/edit-a-template.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md), and [export the style as an archive](./export-a-style.md). Some of the commands below replace the style or its files.
- Work on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) if you can. While designer mode is allowed, browsers can't keep a copy of the board's CSS, and XenForo checks the style's files each time a page uses a template, so pages take more work to load. A mistake in a file also reaches everyone who uses the style, as soon as you save it.
- [Create a style](./create-a-style.md) to work in, if you don't have one.
- Read [Use the command line tools](../../../installing/command-line/use-the-command-line.md) if you've never run a XenForo command. It explains how to log in to the server, and which system user to run commands as.
- Make sure that both you and the system user your website runs as can write to `src/styles`, in the folder where XenForo is installed. Create the folder if it isn't there. XenForo writes to it when you save a change in the admin control panel, and when it loads one of your files.

## Steps

You turn on designer mode once for each style. After that, you edit files.

### Turn on designer mode

1. [Edit `src/config.php`](../../../installing/config/edit-config-php.md) and add this line. It allows designer mode on the board, but doesn't turn it on for any style yet.

   ```php
   $config['designer']['enabled'] = true;
   ```

2. In the admin control panel, go to **Appearance > Styles & templates > Styles** and select the style's title. The number after the style's name in the page's address is its ID: `5` in `styles/riverside.5/edit`.

3. Choose a designer mode ID, a short name for the style that also names its folder, such as `riverside`. Start with a letter, and use only letters, numbers and underscores. Each style needs a different one.

4. On the server, in the folder where XenForo is installed, run this command with the two IDs:

   ```bash
   php cmd.php xf-designer:enable 5 riverside
   ```

5. If the command asks whether to copy assets, enter `y`. It asks this when the style's images are in XenForo's `data` folder, as they are after you install a style from an archive. It copies them to the folder the style was made with, such as `styles/riverside`. If you enter `n`, the command stops without changing anything.

   Afterward, look inside that folder. The command puts the images one level too deep, in a second copy of the path, such as `styles/riverside/styles/riverside`. Move what's in the inner folder up into `styles/riverside`, or the board can't find the images.

   :::danger
   If the folder `src/styles/riverside` already exists, the next answer overwrites either the style or the folder. This can't be undone without a backup.
   :::

6. If the command says that the designer mode path already exists, choose which version to keep:

   - `db` keeps the style as it is on the board. It deletes everything in the folder, then writes the style's files there.
   - `dir` keeps the files. It replaces the style's templates, style properties and asset locations with what's in the folder.

The output then says where the files are:

```text
Designer mode enabled for 'Riverside' in path 'src/styles/riverside'
```

### Find your way around the files

The folder contains only what's customized in this style. What the style inherits from its [parent style](../../../concepts/styles-and-languages/style-inheritance.md) or from XenForo isn't there, so a new style has almost no files.

| File or folder | What it holds | How to change it |
| --- | --- | --- |
| `templates/public`, `templates/email` | One file for each template: `thread_view.html`, for example. Names that already have an ending, such as `extra.less`, stay as they are. | Edit the files |
| `style_properties` | One `.json` file for each style property | In the admin control panel |
| `style_property_groups` | One `.json` file for each style property group that belongs to this style alone. The folder is there only if the style has any. | Don't edit it |
| `assets.json` | The style's [asset locations](./set-a-styles-asset-locations.md). The images themselves aren't in this folder. | In the admin control panel |
| `style_properties.less` | The style properties' values as LESS code, for reference. XenForo writes it again when a property changes. | Don't edit it |
| `_metadata.jsonl`, in several folders | What XenForo uses to notice that a file has changed | Don't edit it |

Don't keep notes or spare copies inside `templates/public` or `templates/email`. XenForo treats every file there as a template.

### Edit a template

1. If the template isn't in the folder yet, copy it into the style. Put `public:` or `email:` in front of its name:

   ```bash
   php cmd.php xf-designer:touch-template riverside public:thread_view
   ```

   This customizes the template, as saving it in the admin control panel does, so the copy no longer gets updates when you upgrade XenForo. To make a template that doesn't exist in any style, add `--custom` to the end of the command. The file starts empty.

2. Open the file in your editor, change it and save it. If you edit on your own computer, upload the file to the same place on the server.

3. On the board, [switch to the style](../../../using/settings/choose-a-style.md) and open a page that uses the template. XenForo sees that the file has changed, loads it and shows the page with your change. You don't need to run a command.

XenForo loads an email template when it next sends an email that uses it, if the style is your **Default email style** or a parent of it.

If a part of the page is missing, or all of it, the template probably has a syntax error. XenForo doesn't load a file with one, and leaves that template out of the page until you correct it. The [server error log](../../system/logs-and-maintenance/review-server-error-log.md) names the template and the line.

Deleting a template's file reverts the template: the next time a page needs it, XenForo deletes the style's customized copy as well.

### Make changes in the admin control panel

You can still use the admin control panel. When you save or revert a template or a style property there, XenForo writes or deletes the file straight away. This is the best way to change style properties, because XenForo doesn't notice changes to their files by itself.

:::warning
The template editor shows the version XenForo last loaded, not the file. If you've changed the file since, saving in the editor overwrites it. Open a page that uses the template first, then open the template in the editor. In your own editor, reload a file after you change it in the admin control panel.
:::

### Load all the files at once

Use this when many files have changed without you opening the pages that use them, or when you've edited a style property's `.json` file.

1. Check that the style's folder is complete. The import treats a missing file as something to remove.

   :::danger
   The import makes the style match the folder. It deletes every customized template and style property that has no file, and overwrites the rest. This can't be undone without a backup or an exported copy of the style.
   :::

2. Run the import:

   ```bash
   php cmd.php xf-designer:import riverside
   ```

   The output includes "All data imported."

If the import stops with an error that starts "Please enter a title using only" or "Please enter a value using only", look for a file in `templates/public` or `templates/email` that isn't a template. One example is the hidden `.DS_Store` file that macOS adds. Delete it and run the import again.

### Keep the files in version control

A version control tool records each change to the files, so that you can see what changed, go back, and work with other people. These steps use Git. If it's new to you, start with the [Git book](https://git-scm.com/book/en/v2).

1. Create the repository in `src/styles`, not in the style's own folder. Some commands, such as `xf-designer:enable` with the answer `db`, delete everything in the style's folder, and that would include the repository and its history.

   ```bash
   cd src/styles
   git init
   ```

2. Commit the style's folder, including the `_metadata.jsonl` files:

   ```bash
   git add riverside
   git commit -m "Add the Riverside style"
   ```

3. After Git changes the files, for example when you pull someone else's work or switch branches, go back to the folder where XenForo is installed and [load all the files](#load-all-the-files-at-once). Otherwise XenForo misses changes to style properties, and templates that were removed.

The images in the style's asset locations are outside `src/styles`, so keep those in version control separately.

## Check that it worked

- At **Appearance > Styles & templates > Styles**, the style's row says "Designer mode enabled:" and the ID you chose.
- The style's folder is in `src/styles`, with a `templates` folder in it.
- After you change a template's file and open a page that uses it, the page shows the change.

If a change doesn't show, check that you're viewing the board in the right style, and that you uploaded the file. Then look for a new entry in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md).

## Undo the change

To undo one edit, put the file's old contents back and open the page again. If you don't have them, [find the earlier version in the template's history](./templates/view-template-history.md).

To stop using designer mode:

1. If you've changed files but not opened the pages that use them, [load all the files](#load-all-the-files-at-once) first. XenForo stops reading them after the next step.

2. Turn off designer mode for the style:

   ```bash
   php cmd.php xf-designer:disable riverside
   ```

   The style keeps all the customizations that XenForo has loaded, and you go on editing it in the admin control panel. The files stay on the server, including any images copied out of the `data` folder.

3. When no style uses designer mode anymore, remove the line you added to `src/config.php`.

   :::danger
   Deleting the folder can't be undone. Any change in it that XenForo hasn't loaded is lost. Check your board in the style first.
   :::

4. If you don't need the files, delete the style's folder from `src/styles`. The `--clear` option of `xf-designer:disable` does this in the same step as turning off designer mode.

:::warning
Don't remove the line from `src/config.php` while a style still uses designer mode. XenForo then stops writing your changes in the admin control panel to the files. If you add the line back later, the older template files replace those changes as pages load.
:::

If you turn designer mode on again for the same folder, the command asks which version to keep. Choose `db` if you've changed the style since you turned it off.

## Related

- [xf-designer commands](../../../reference/commands/xf-designer.md): every designer mode command and its options
- [Development settings in config.php](../../../../devs/guides/development-tools/config-settings.md#designer-mode): keep the files somewhere other than `src/styles`
- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [CSS and LESS in styles](../../../concepts/styles-and-languages/css-and-less.md)
- [Merge outdated templates](./templates/merge-outdated-templates.md): bring your templates up to date after an upgrade
