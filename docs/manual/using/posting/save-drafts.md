---
title: Save and restore drafts
description: Let XenForo save what you write as you type, get it back later, and save or delete a draft yourself.
type: how-to
covers:
  - feature:XF:drafts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A draft is a copy of a message you haven't posted yet. XenForo saves one as you write, so you can close the page, or lose your connection, and carry on later. Drafts are stored on the board with your account, so you can start on your phone and finish on your computer. Any logged-in member can use them, unless an administrator has [turned drafts off](../../reference/options/message.md).

## Before you start

- You need to be logged in.
- A draft doesn't last forever. By default, XenForo keeps one for at least 24 hours after its last change, then deletes it in a daily clean-up. An administrator can change the time. For something you'll work on for longer, keep a copy elsewhere.

XenForo saves drafts when you:

- start a [thread](../../concepts/content/threads-and-posts.md) or reply to one;
- start or reply to a [direct message](../direct-messages/index.md);
- fill in forms from some [add-ons](../../concepts/board/add-ons.md), such as [adding a resource](../../official-add-ons/resource-manager/publishing/save-a-draft.md) in XenForo Resource Manager.

It doesn't save drafts of [profile posts](../profiles/post-on-profiles.md), or of changes to a message you've already posted.

## Steps

### Save a draft

You don't need to do anything. XenForo saves a draft a few seconds after you stop typing, and checks for other changes every 60 seconds by default.

To save one straight away:

1. In the toolbar above your message, select **Drafts** (the floppy disk icon). If you can't see it, select **More options...** (the three vertical dots) at the right end of the toolbar first.
2. Select **Save draft**. If anything has changed since the last save, a green dot appears briefly on the **Drafts** icon.

For a new thread, the draft also keeps the title, [prefix](../../concepts/content/thread-prefixes.md), [tags](./tag-a-thread.md), attached files and [poll](./add-a-poll.md). XenForo saves it only once the message itself has some text.

### Restore a draft

Go back to where you were writing:

- **A reply:** open the thread or direct message. Your text is in the reply box.
- **A new thread:** go to the forum and select **Post thread**, or the button in its place. The form is filled in for you. If you start from the box above the list of threads instead, select "You have a saved draft. Click here to load it."
- **A new direct message:** [start a direct message](../direct-messages/send-a-direct-message.md) again.

You have one draft for each thread you reply to, one for new threads in each forum, and one for new direct messages. If you begin a different thread in the same forum, it replaces the draft that was there.

### Delete a draft

Posting the message deletes its draft. To delete one without posting:

1. Restore the draft, as above.
2. In the toolbar, select **Drafts**, then **Delete draft**.
3. Leave the page without typing anything else. Your text stays in the box until you do, and changing it saves a new draft.

You can't get a deleted draft back.

## Check that it worked

Reload the page. A saved draft comes back, and a deleted one doesn't.

## Related

- [Start a new thread](./start-a-thread.md)
- [Reply to a thread](./reply-to-a-thread.md)
- [Message options](../../reference/options/message.md): for administrators, the setting that controls drafts
