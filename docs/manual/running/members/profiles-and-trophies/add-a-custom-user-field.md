---
title: Add a custom user field
description: Add a field to member profiles, registration or preferences, such as a location or a choice list.
type: how-to
covers:
  - acp-task:XF:add-a-custom-user-field
  - acp-navigation:XF:userFields
  - route:XF:admin:custom-user-fields
replaces:
  - /manual/users/user-fields
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [custom user field](../../../concepts/content/custom-fields.md) asks members for something XenForo doesn't ask for itself, such as their favorite team. Members fill it in with their account details, in their preferences or when they register, and you decide whether other people see the answer. You need to be an administrator with the **Manage custom user fields** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Users > User customization > Custom user fields**.

2. Select **Add field**.

3. In **Field ID**, enter a short name, such as `favorite_team`. Use only letters, numbers and underscores, up to 25 characters. Members don't see it, and you can't change it later.

4. Enter a **Title**, which is the label members see, and, if you want, a **Description** to help them answer.

5. In **Display location**, choose where members fill the field in:

   - **Personal details**: their **Account details** page.
   - **Contact details**: the same page, under **Identities**. Members' [privacy settings](../../../using/settings/control-your-privacy.md) can hide these answers.
   - **Preferences**: their **Preferences** page. The answer never appears on their profile or posts.

6. Set **Display order**. Fields with lower numbers come first in their location.

7. In **Field type**, choose how members answer, such as **Single-line text box** or **Drop down selection**. After you save, you can switch only between similar types, such as **Drop down selection** and **Radio buttons**.

8. Fill in the section for that kind of field. **Star rating** has no settings here.

   - **Options for text fields**: in **Value match requirements**, choose a format the answer must have, such as **Number** or **URL**. **Maximum length** limits the number of characters, and 0 means no limit.
   - **Options for choice fields**: in **Possible choices**, enter a value and a text for each choice, such as `red_team` and "Red Team". XenForo stores the value, and members see the text. You can reword the text later, but changing the value loses the answers of members who picked it.

9. Under **General options**, choose who can fill the field in and who sees it:

   - **Field is required**: members must answer when they register, and when they next save the page the field is on.
   - **User editable**: members can answer the field themselves. With **Editable only once**, they can't change their answer afterwards. Clear **User editable** for a field that only staff fill in. Members are then never asked for it, even if it's required.
   - **Moderator editable**: [moderators](../../../moderating/concepts/moderators.md) who can edit members can change the answer.
   - **Show during registration**: the field is on the registration form even if it isn't required.
   - **Viewable on profile pages**: the answer is on the member's profile.
   - **Viewable in message user info**: the answer is beside the member's posts. For this, also select **Custom fields** in the **Message user info elements** [style property](../../appearance/styles/customize-style-properties.md).

10. Leave **Value display HTML** and **Wrapper display HTML** empty, unless you want to add HTML around the answer, for example to make it a link. In that HTML, `{$value}` stands for the member's answer.

11. Select **Save**.

To use the answer in a [template](../../../concepts/styles-and-languages/template-syntax.md), write `{$xf.visitor.Profile.custom_fields.favorite_team}` with your own field ID. This gives the answer of the person viewing the page.

## Check that it worked

On the board, select your username (on a narrow screen, your avatar) at the top of the page, then **Account details**, or **Preferences** for a preferences field. If the field is **User editable**, it's on that page. Fill it in and save. If it's viewable on profile pages, your answer is on the **About** tab of your profile.

## Undo the change

To hide a field but keep the answers, edit it and clear **User editable**, **Moderator editable**, **Viewable on profile pages** and **Viewable in message user info**. Administrators still see it when they edit a member.

To remove the field completely:

1. Go to **Users > User customization > Custom user fields**.

   :::danger
   Deleting a field also deletes every member's answer to it. This can't be undone.
   :::

2. Select the delete icon next to the field, then select **Delete**.

## Related

- [Add a custom thread field](../../forums-and-content/threads/add-a-custom-thread-field.md): ask for details on a thread instead
- [Configure registration](../registration-and-login/configure-registration.md): what else the registration form asks for
- [Edit your account details](../../../using/profiles/edit-your-account-details.md): what members see
- [User and page criteria](../../../concepts/board/criteria.md): use members' answers to choose who gets a trophy, notice or promotion
