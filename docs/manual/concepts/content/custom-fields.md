---
title: Custom fields
description: What custom user and thread fields are, their field types, and where they display.
type: explanation
covers:
  - concept:XF:custom-fields
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A custom field is an extra piece of information that you, as an administrator, ask members to fill in. A custom user field belongs to a member, such as "Favorite team" on their profile. A custom thread field belongs to a [thread](./threads-and-posts.md), such as "Price" in a marketplace forum. Because each answer has its own labeled place, readers can find it without searching through the text.

You create both kinds in the admin control panel:

- User fields: **Users > User customization > Custom user fields**
- Thread fields: **Forums > Thread properties > Custom thread fields**

## Field types

The field type decides what the member sees when they fill the field in.

| Field type | What the member does |
| --- | --- |
| **Single-line text box** | Types a short text |
| **Multi-line text box** | Types a longer text |
| **Rich text box** | Types text with formatting, in the same kind of editor as a post |
| **Drop down selection** | Picks one choice from a menu |
| **Radio buttons** | Picks one choice from a visible list |
| **Check boxes** | Picks any number of choices |
| **Multiple-choice drop down** | Picks any number of choices from a list box |
| **Star rating** | Gives a number of stars |

Text fields can have a maximum length and a required format, such as a number, a date, an email address or a URL. For the choice fields, you write the list of choices. Each choice has a value, which XenForo stores, and a text, which people see. You can reword the text at any time, but changing the value loses the answers of members who picked it.

After you create a field, you can change its type only to a similar one: between the three text boxes, between **Drop down selection** and **Radio buttons**, or between **Check boxes** and **Multiple-choice drop down**.

Every field also has a field ID, made of letters, numbers and underscores. It can't be changed after the field is created. Readers never see it, but [templates](../styles-and-languages/templates.md) use it to refer to the field.

## Where user fields appear

A user field's **Display location** decides where members fill it in and who sees it:

- **Personal details**: filled in on the member's **Account details** page and shown on the **About** tab of their profile.
- **Contact details**: filled in on the same page, under **Identities**, and shown under **Contact** on the **About** tab. The member's [privacy settings](../../using/settings/control-your-privacy.md) can hide these from other people.
- **Preferences**: filled in on the member's **Preferences** page and never shown on their profile. Use it for a choice that a template or an [add-on](../board/add-ons.md) acts on.

More settings on the field control the rest:

- **Show during registration** asks for the field when someone registers. A required field is always asked for then.
- **Viewable on profile pages** is on by default. Turn it off to keep a personal or contact field off profiles.
- **Viewable in message user info** shows the field beside the member's posts. It also needs **Custom fields** to be selected in the **Message user info elements** [style property](../styles-and-languages/style-properties.md), which it isn't by default.
- **User editable** and **Moderator editable** decide who can change the value. With **Editable only once**, a member can fill the field in but not change it afterwards. Administrators can always change it.

User fields can also be used in [user criteria](../board/criteria.md), the conditions that choose which members a notice, trophy or promotion applies to.

## Where thread fields appear

A thread field is offered only in the forums you select under **Applicable forums**. Members fill it in when they start a thread, and can change it when they edit the thread. Replies don't have fields.

Its **Display location** is one of these:

- **Before message**: in the first post, above the text
- **After message**: in the first post, below the text
- **Thread status block**: in a separate block above the posts, on every page of the thread

**Editable by user groups** limits which [user groups](../groups-and-permissions/user-groups.md) can fill the field in. Everyone who can read the thread sees the value.

Members can't filter a thread list by a custom field. If they need to list threads by a value, such as "For sale" or "Wanted", use a [thread prefix](./thread-prefixes.md) instead.

## Required fields

A field with **Field is required** selected must be filled in before a member can save the form it's on. A field you add or make required later doesn't affect existing members and threads straight away: the member is asked for it the next time they save that form. Moderators editing another member's thread, and administrators editing a member, can leave it empty.

## Fields in official add-ons

XenForo Media Gallery has its own [custom media fields](../../official-add-ons/media-gallery/running/create-media-fields.md). XenForo Resource Manager has [custom resource fields](../../official-add-ons/resource-manager/running/create-resource-fields.md) and [review fields](../../official-add-ons/resource-manager/running/create-review-fields.md). They use the same field types.

## Related

- [Add a custom user field](../../running/members/profiles-and-trophies/add-a-custom-user-field.md)
- [Add a custom thread field](../../running/forums-and-content/threads/add-a-custom-thread-field.md)
- [Edit your account details](../../using/profiles/edit-your-account-details.md): where members fill in their own fields
