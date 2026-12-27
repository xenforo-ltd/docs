---
title: Add-on approval on XenForo Cloud
description: Why XenForo Cloud checks each add-on you upload, what the possible results mean, and how you hear about a review.
type: explanation
covers:
  - concept:XF:cloud-add-on-approval
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

An [add-on](../concepts/board/add-ons.md) is a package of code that extends XenForo. On XenForo Cloud, XenForo's hosted service, every add-on you upload is checked before you can install it, and some have to be reviewed by XenForo first. If you're an [administrator](../concepts/groups-and-permissions/administrators.md) who installs add-ons on a Cloud board, this explains why an upload may not go through straight away.

## When an add-on is checked

On XenForo Cloud, you install and upgrade add-ons only through the admin control panel, by uploading the add-on's `.zip` file. The check happens when you upload it, whether you're installing the add-on or upgrading it. The result is for the version you uploaded, so a later version is checked again.

XenForo reviews some add-ons to protect the security of your board. The check isn't a promise that an add-on works well. You're still responsible for choosing add-ons that are compatible with XenForo Cloud, and for having a license to use them.

## The possible results

- **Allowed.** XenForo goes on to the next step of the installation. You don't see a message about the check.
- **Must be approved.** XenForo needs to review the add-on. Nothing is installed yet.
- **Not compatible.** You can't use that version of the add-on on XenForo Cloud.

If you upload several add-ons together and one isn't allowed, none of them is installed. Upload the allowed ones again without it.

[An add-on upload is refused](./add-on-upload-refused.md) lists the exact messages and what to do about each one.

## What happens during a review

Uploading the add-on is what asks for the review, so there's no form to fill in. When the review is finished, XenForo sends an email to the address of the xenforo.com customer account that holds the Cloud subscription. If someone else holds that account, ask them to watch for it.

- **If the add-on is approved**, upload it again and install it in the usual way. XenForo doesn't install it for you.
- **If it isn't compatible**, the email may give the reason. Take questions about it to the add-on's developer, who can contact XenForo.

You can also get this email about an add-on that's already installed, if a review finds that it isn't compatible. XenForo then recommends that you [uninstall it](../running/system/add-ons/uninstall-an-add-on.md) and delete its files as soon as possible. After you uninstall it, look for **Delete files** beside it at **Add-ons > Add-ons**.

## Official add-ons

XenForo Media Gallery, XenForo Resource Manager and XenForo Enhanced Search don't go through approval. XenForo Cloud updates them for you, and refuses them if you upload them yourself. See [Automatic updates on XenForo Cloud](./software-xenforo-cloud-updates.md).

## Related

- [Install an add-on on XenForo Cloud](../running/system/add-ons/install-on-xenforo-cloud.md)
- [View and update your account details](../account/customer-area/update-account-details.md): including the email address reviews are sent to
- [Make an add-on work on XenForo Cloud](../../devs/guides/add-ons/support-xenforo-cloud.md): for developers
