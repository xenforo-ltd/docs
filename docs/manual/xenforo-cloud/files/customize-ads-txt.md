---
title: Customize ads.txt
description: Publish an ads.txt file on your XenForo Cloud board, from your ad provider's URL or with contents you enter yourself.
type: how-to
covers:
  - acp-task:XF:cloud-set-ads-txt
  - acp-navigation:XF:advertising
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

`ads.txt` is a public text file that lists the companies allowed to sell advertising space on your board. Advertising companies read it to check that an ad sold for your board is genuine. Set one up if an ad provider, such as an advertising network you've joined, asks you to. You need to be an administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

The file doesn't show any ads. You add those at **Setup > Advertising**, which needs the **Manage advertising** admin permission. See [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md).

## Before you start

If you've already set up `ads.txt` and want to change to the other kind, copy the old URL or lines somewhere safe first. XenForo keeps only the choice you save.

Get one of these from your ad provider:

- the URL of an `ads.txt` file that the provider looks after for you
- the lines to put in your own file. If you use several providers, collect the lines from all of them.

The [IAB Tech Lab](https://iabtechlab.com/ads-txt/), which publishes the standard, explains what the lines mean.

## Steps

1. In the admin control panel, go to **Setup > Options > Basic options** and find **Customize ads.txt**.

2. Choose where the contents come from:

   - **Use remote ads.txt**: enter the provider's URL. Your board then shows whatever is at that URL, so you don't need to change anything when the provider updates it.
   - **Use custom ads.txt**: enter the lines yourself, one for each entry.

   A new board is set to **Do not use ads.txt**.

3. Select **Save**.

## Check that it worked

Open `<board-url>/ads.txt` in your browser, with your board's address in place of `<board-url>`. You should see the lines from your provider.

If you chose **Use remote ads.txt** and see an error or an empty page, open the provider's URL in your browser. If it doesn't open there either, ask the provider for the right one.

## Undo the change

Go back to the option, select **Do not use ads.txt**, and select **Save**. This discards the URL or lines you entered, and `<board-url>/ads.txt` stops working.

## Related

- [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md)
- [Customize robots.txt](./customize-robots-txt.md)
