---
title: Options
description: What options are, how they're grouped, and how add-ons add their own.
type: explanation
covers:
  - concept:XF:options
replaces:
  - /manual/configuration/options
  - /manual/configuration/options-list
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Options are the settings that apply to your whole [board](./index.md), such as its title, whether people can register, and how many posts appear on a page. Administrators with the **Manage options** admin permission change them in the [admin control panel](../../running/system/admin-control-panel/index.md), at **Setup > Options**.

Every option has a default value, so a new board works before you change anything.

## Option groups

Options are sorted into groups by subject, such as **Basic options**, **Email options** and **User registration**. Selecting a group opens one page with all of its options, and one **Save** button for the page.

An option can appear in more than one group. **Forums default page**, for example, is in both **Basic options** and **Node & forum list**. It's still one option: change it in either place and it changes in both.

## Advanced options

Some options are hidden until you turn on advanced mode, because most boards never need them. If these docs mention an option you can't find, it's probably one of these. A page with hidden options says "This list contains advanced options which may be hidden."

Advanced mode changes only what you see. It applies to your own administrator account, and a hidden option keeps working with whatever value it has. See [Show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

:::note[XenForo Cloud]
On XenForo Cloud, some options are managed for you, so you can't change them. See [The control panel on XenForo Cloud](../../xenforo-cloud/how-cloud-changes-the-admin-control-panel.md).
:::

## Options from add-ons

An [add-on](./add-ons.md) can bring its own options. They appear in the same place as XenForo's, in one of two ways:

- **In a group of their own.** [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md) adds a group called **XenForo Media Gallery**.
- **Inside an existing group.** The add-on's name is shown beside each of its options there.

You can also open all of one add-on's options together. See [Find an add-on's options](../../running/system/add-ons/find-an-add-ons-options.md). When an add-on is disabled, its options aren't listed.

## Settings that aren't options

Options apply to the board as a whole. A setting with a narrower reach is somewhere else:

| What you want to change | Where it's set |
| --- | --- |
| What a group of members can do | [Permissions](../groups-and-permissions/permissions.md) |
| Colors, spacing and other parts of the board's look | [Style properties](../styles-and-languages/style-properties.md) |
| How one forum behaves | [That forum's own settings](../../running/forums-and-content/nodes/edit-a-node.md) |
| What a member sees or is told about | The member's [own preferences](../../using/settings/index.md) |
| How XenForo connects to the database and server (self-hosted boards only) | [The `config.php` file](../../installing/config/index.md) |

## Related

- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](../../reference/options/index.md): every option, with its default value
- [Add an option](../../../devs/guides/options-and-permissions/add-an-option.md): for add-on developers
