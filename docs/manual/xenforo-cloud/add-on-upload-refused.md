---
title: An add-on upload is refused
description: What to do when XenForo Cloud says an add-on must be approved, isn't compatible, is managed for you or couldn't be checked.
type: troubleshooting
covers:
  - troubleshooting:XF:cloud-add-on-upload-refused
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

You upload an [add-on](../concepts/board/add-ons.md) to your board on XenForo Cloud, XenForo's hosted service, and see "Oops! We ran into some problems." instead of the page where you confirm the installation. XenForo Cloud [checks every add-on](./add-on-approval.md) you upload, and the message says why this one was refused. You need to be an [administrator](../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** permission.

Each message starts with "Could not process" and the name of the file. Find the words that follow in the sections below.

If you uploaded several files together, none of them was installed. You can upload the others again without the refused one: go to **Add-ons > Add-ons** and select **Install/upgrade from archive**.

## Wait for an add-on to be approved

The message says that the add-on "must be approved before it can be used with XenForo Cloud." XenForo needs to review it, and your upload has already asked for that.

1. Wait for an email from XenForo. It goes to the address of the xenforo.com customer account that holds the Cloud subscription, which may belong to someone else.
2. If the email says the add-on is approved, [upload it again](../running/system/add-ons/install-on-xenforo-cloud.md). Use the same file, because a different version is checked separately.

The upload has worked when you see a list of add-ons with **Install**, **Upgrade** or **Rebuild** beside each one.

## Replace an add-on that isn't compatible

The message says that the add-on "is not compatible with XenForo Cloud. Please try a different add-on." Uploading the same file again won't help.

1. If you had an email from XenForo about this add-on, check whether it gives a reason.
2. Ask the add-on's developer whether there's a version that works on XenForo Cloud. If they have questions, they can contact XenForo.
3. If there isn't one, look for a different add-on that does the same job.

## Leave official add-ons to XenForo Cloud

The message is "This add-on is managed by XenForo cloud and will be updated automatically." You uploaded XenForo Media Gallery, XenForo Resource Manager or XenForo Enhanced Search. You don't need to: [XenForo Cloud updates them for you](./software-xenforo-cloud-updates.md).

To see which version you have, find the add-on at **Add-ons > Add-ons**. If it isn't there, [contact support](../account/customer-area/contact-support.md).

## Try again when the add-on couldn't be checked

The message says that the add-on "may not be compatible with XenForo Cloud:", followed by a problem such as "An unexpected failure occurred. Please try again later." Despite the wording, this isn't a decision about the add-on. The check itself failed.

1. Wait a while, then upload the same file again.
2. If you keep getting this message, contact support and include its full text.

## If none of these fixed it

A message about something else, such as an invalid archive, an older version or requirements that aren't met, is about the file or the add-on rather than XenForo Cloud. See [An add-on archive won't install](../troubleshooting/add-ons/archive-install-fails.md).

Otherwise, [contact support](../account/customer-area/contact-support.md) with the add-on's name and version, the developer's website and the exact message.

## Related

- [Add-on approval on XenForo Cloud](./add-on-approval.md): why add-ons are checked, and what a review involves
- [Make an add-on work on XenForo Cloud](../../devs/guides/add-ons/support-xenforo-cloud.md): for developers
