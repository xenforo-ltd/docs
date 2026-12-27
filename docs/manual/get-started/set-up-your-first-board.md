---
title: Set up your first board
description: Turn a fresh XenForo install into a working board with forums, a member account and a moderator, one step at a time.
type: tutorial
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

In this tutorial you turn a new, empty [board](../concepts/board/index.md) into one that's ready for its first visitors. At the end it has a name, two places for discussions, a welcome message, a member and a moderator. It's for someone who has never run a board, or never used one. You don't need to know anything about XenForo.

The example is a board about gardening. Use the names given here or your own.

## Before you start

- You need a new XenForo board that you haven't changed yet. [Sign up for XenForo Cloud](../xenforo-cloud/subscription/sign-up.md), or [install XenForo](../installing/install/index.md) on your own server. You can also practice on a [demo](./try-a-demo.md), but it's temporary, so don't invite people to it.
- You need the username and password of the administrator account that came with it. An [administrator](../concepts/groups-and-permissions/administrators.md) is a person who can change how the board works. If you installed XenForo yourself, you chose these details in the installer. On XenForo Cloud, they're in the email with the subject "XenForo - Cloud site ready". For a demo, they're in the email with the subject "Your XenForo demo is ready".
- Use a computer rather than a phone, so that the menus are where these steps say.
- Leave the board open to visitors while you work. If you [close it](../running/system/logs-and-maintenance/close-the-board.md), only administrators can use it, and one stage needs an ordinary member.

## Look around your board

:::warning[Unconfirmed]
The names "Main category" and "Main forum" haven't been confirmed for a new board on XenForo Cloud, or for a demo. If your board shows other names, use its first heading and the first entry below it in their place.
:::

A board has two sides: the pages that visitors see, and a private area where you set things up. Start with the first. A [forum](../concepts/forums/index.md) is a place for discussions on one subject, and a category is a heading that groups forums.

1. Open your board's address in your web browser.
2. If you see **Log in** at the top of the page, select it. Enter your administrator username and password, then select **Log in**.
3. Look at the middle of the page. This is the forum list. It has a heading, "Main category", with one entry below it, "Main forum".
4. Select **Main forum**. It's empty, because nobody has written anything yet.

Your username is at the top of the page, which shows that you're logged in.

## Name your board

Next, open the private area, called the [admin control panel](../running/system/admin-control-panel/index.md), and give the board its name.

1. Select **Admin** in the bar at the very top of the page. The admin control panel opens in a new tab.
2. If it asks you to log in, enter the same username and password, then select **Administrator login**. It has a separate login to protect it.
3. In the menu on the left, select **Setup**, then **Options**. A list of groups of [options](../concepts/board/options.md), which are settings for the whole board, opens.
4. Select **Basic options**.
5. In **Board title**, enter the name of your board, such as `Green Thumbs`.
6. In **Board meta description**, replace the text with a sentence about your board, such as `A friendly place to talk about growing things.` Search engines can show it in their results.
7. Select **Save** at the bottom of the page.

Go back to the browser tab with your board and reload the page. The browser tab now shows the board's name.

From here on, a path such as **Setup > Options** means: open **Setup** in the menu on the left of the admin control panel, then select **Options**.

## Rename the first forum

"Main category" and "Main forum" don't tell a visitor much. Turn them into a place where people say hello.

1. In the admin control panel, go to **Forums > Nodes**. A [node](../concepts/forums/index.md) is XenForo's name for any entry in the forum list, so this page lists your category and your forum.
2. Select **Main category**.
3. Change **Title** to `Welcome`, then select **Save**. You return to the list.
4. Select **Main forum**.
5. Change **Title** to `Introductions`.
6. In **Description**, enter `Say hello and tell us what you grow.`
7. Select **Save**.

Reload your board. The heading is now "Welcome", with "Introductions" below it.

## Add a category and a forum

Now add the part of the board that's about your subject: a second heading, with a forum inside it.

1. In the admin control panel, go to **Forums > Nodes**, then select **Add node**.
2. Under **Node type**, select **Category**, then select **Proceed...**.
3. In **Title**, enter `Gardening`.
4. Leave **Parent node** set to **(none)**, which makes it a main heading.
5. Set **Display order** to `2`. [Lower numbers come first](../concepts/board/display-order.md), so this puts it below "Welcome", which is number 1.
6. Select **Save**.
7. Select **Add node** again.
8. Under **Node type**, select **Forum**.
9. Under **Forum type**, which decides [how a forum works](../concepts/forums/forum-types.md), select **General discussion**, then select **Proceed...**.
10. In **Title**, enter `Fruit and vegetables`.
11. In **Parent node**, select **Gardening**. This puts the forum under that heading.
12. Leave everything else as it is and select **Save**.

Reload your board. Below "Welcome" there's a second heading, "Gardening", with "Fruit and vegetables" under it.

## Write the first thread

People are more likely to write on a board where somebody has already started. A discussion is called a [thread](../concepts/content/threads-and-posts.md), and each message in it is a post.

1. On your board, select **Forums** at the top of the page, then select **Introductions** in the forum list.
2. Select **Post thread** at the top of the page.
3. In the title box, where it says "Thread title", enter `Welcome! Introduce yourself here`.
4. If there's a row with **Discussion** and **Poll** below the title, leave **Discussion** selected.
5. In the large box, write a short message. Say who you are, what the board is for, and what you'd like people to post.
6. Select **Post thread** below the message.

Your thread opens, with your message as its first post. On the forum list, "Introductions" now shows one thread.

## Create a member

A member is a person with an account on your board. Visitors can create their own accounts, but for now create one yourself. You'll use it to see the board as other people see it.

1. In the admin control panel, go to **Users > Create new user**.
2. In **Username**, enter `Sam`.
3. Leave **Email** empty, because this account is only for practice.
4. In **Password**, enter a password you don't use anywhere else, and write it down.
5. Leave everything else as it is and select **Save** at the bottom of the page.

The **Search for users** page opens, with **Changes saved** at the top.

## See the board as a member

A private window, which some browsers call an incognito window, doesn't know that you're logged in as the administrator. That lets you be Sam in one window and yourself in the other.

1. Open a private window from your browser's menu, and go to your board's address in it.
2. Select **Log in**, enter `Sam` and the password you chose, then select **Log in** in the form.
3. Look at the very top of the page. The bar with the **Admin** link isn't there, because Sam isn't an administrator.
4. Select **Introductions**, then select your welcome thread.
5. In the box that says "Write your reply...", write a short message, then select **Post reply**.

Sam's reply appears below your post. Leave the private window open.

## Make the member a moderator

As a board grows, you need people to help look after what's posted. They're called [moderators](../moderating/concepts/moderators.md). Make Sam a moderator of one forum, with one extra power: keeping a thread at the top of the list.

1. In your normal window, go to **Groups & permissions > Staff > Moderators** in the admin control panel. "Staff" is a heading in the menu, and **Moderators** is below it.
2. Select **Add moderator**.
3. In **Moderator username**, enter `Sam`.
4. In **Type of moderator**, select **Forum moderator**, then choose **Introductions** from the list next to it.
5. Select **Add moderator...**. A page of checkboxes opens. Each one is a [permission](../concepts/groups-and-permissions/permissions.md): one thing that Sam would be allowed to do.
6. Find **Forum moderator permissions** near the end of the page, and select **Stick / unstick thread**. Leave the other permissions clear.
7. Select **Save**.

Now try it as Sam:

1. In the private window, reload the page with the welcome thread. A bar with a **Moderator** menu is now at the very top.
2. Select the **•••** button above the posts, then select **Stick thread**.
3. Select **Introductions** in the row of links above the thread's title.

The welcome thread has a **Sticky** icon, a pin, beside it. It stays at the top of the list, however many threads people start after it.

Your board now has everything it needs for people to start talking.

## Remove what you built

Keep the forums and the welcome thread if you like them. You can rename the forums at any time. Remove Sam before you invite people, so that there's no spare account with extra powers.

### Remove the practice member

1. In the admin control panel, go to **Groups & permissions > Staff > Moderators**.

2. Under **Content moderators**, select the delete icon beside the forum below Sam's name, then select **Delete**. Sam is an ordinary member again.

3. Go to **Users > Search for users**, enter `Sam` in **Username**, and select **Search**. If a list opens, select **Sam** in it.

4. Select **Delete** at the top of the page.

   :::danger
   This permanently deletes the account. Check that the name shown is Sam, and not a real member of your board.
   :::

5. Leave **Do not rename this user** selected, and select **Delete**.

Sam's reply stays in the welcome thread.

### Remove the practice forum

1. In the admin control panel, go to **Forums > Nodes**.

2. Select the delete icon at the end of the **Gardening** row.

3. Select **Delete this node's children**. "Children" are the forums inside the category.

   :::danger
   This permanently deletes the "Fruit and vegetables" forum and every thread in it, including any that other people have written.
   :::

4. Select **Delete**.

You return to the list, and **Gardening** and its forum are gone.

## Next steps

- [Change the logo and favicon](../running/appearance/styles/change-the-logo.md): replace the XenForo logo with your own
- [Send a test email](../installing/email/test-outbound-email.md): people need the board's emails to confirm new accounts, so check that they arrive
- [Set up spam checks](../running/spam-and-safety/spam/set-up-spam-checks.md): do this before you tell many people about the board
- [Configure registration](../running/members/registration-and-login/configure-registration.md): choose who can create an account

## Related

- [Running your board](../running/index.md): every task for administrators
- [Using a board](../using/index.md): guides you can share with your members
- [Moderation basics](../moderating/basics/index.md): where a new moderator starts
- [XenForo terms](./glossary.md)
