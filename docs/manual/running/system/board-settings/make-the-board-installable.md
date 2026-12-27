---
title: Make the board installable as an app
description: Meet the requirements for people to install your board as a progressive web app (PWA), and set the app's name, icons and colors.
type: how-to
covers:
  - acp-task:XF:set-up-the-pwa
  - acp-navigation:XF:pwa
  - route:XF:admin:pwa
replaces:
  - /manual/configuration/pwa
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

People can install your [board](../../../concepts/board/index.md) on a phone, tablet or computer and open it from an icon, like an app from an app store. A website that works this way is called a progressive web app, or PWA. An administrator has to supply a few things first, such as the icon. The **PWA setup** page checks them and puts the settings in one place. To use it, you need three [admin permissions](../../../concepts/groups-and-permissions/administrators.md): **Manage options**, **Manage languages and phrases**, and **Manage styles, style properties, and templates**.

## Before you start

- **HTTPS**: the board's address must start with `https://`.
- **Icons**: prepare two square images of your icon, usually PNG files. One is 192 × 192 pixels and the other 512 × 512.

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Setup > PWA setup**. A message at the top says whether the board meets the requirements. Under **Requirements**, **HTTPS enabled** should say **Yes**.
2. Under **Options**, check **Board title**. If it's longer than 12 characters, enter a shorter name in **Board short title**. Devices may show it under the icon, where there's little room.
3. If you want members to get [alerts](../../../using/notifications/read-your-alerts.md) on their devices, select **Enable push notifications**. [Turn on push notifications](./turn-on-push-notifications.md) covers what else that needs.
4. Under **Language settings**, check that **Locale** and **Text direction** match the language of your board. They belong to the board's default [language](../../../concepts/styles-and-languages/languages.md), so a change here affects the whole board.
5. Under **Style properties**, which holds some of the [style properties](../../../concepts/styles-and-languages/style-properties.md) that control the board's look, select the upload button (labeled **Upload file** when you point to it) at the end of **Icon URL (192x192)**, and choose the smaller image. Do the same in **Icon URL (512x512)** with the larger one.
6. Select **Icons are maskable** if the important part of your icon is well inside its edges. Devices can then crop it to their own shape, such as a circle. The guide to [maskable icons](https://web.dev/maskable-icon/) shows how much room to leave.
7. Set the colors if you want to:
   - **Meta theme color** colors the installed app's frame, and the address bar in Chrome on Android.
   - **Page background color** is also the background of every page on the board. Leave it alone unless you want to change that too.
8. Select **Save**.

The icons and colors belong to the board's [default style](../../appearance/styles/set-the-default-style.md). If you make another style the default, set them again there.

## Check that it worked

The message at the top of **PWA setup** should say "Your board meets the requirements to be an installable progressive web app."

Then open the board on a phone and open the menu at the top left. If the phone's browser can install it, **Install the app** is at the bottom of the menu. On an iPhone, the button there shows instructions instead. [Install the board as an app](../../../using/getting-around/install-as-an-app.md) has the steps to share with members.

Browsers check these settings only now and then, so a change can take up to 24 hours to appear.

## Undo the change

Return to **PWA setup**, put the old values back and save. XenForo has no switch that turns the app off, but if either icon is missing, the board no longer meets the requirements.

## Related

- [Change the logo and favicon](../../appearance/styles/change-the-logo.md): the board's other images
- [Set the board title and URL](./set-the-board-title-and-url.md)
