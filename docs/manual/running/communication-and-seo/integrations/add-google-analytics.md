---
title: Add Google Analytics
description: Enter your Google Analytics measurement ID so visits to the board's public pages are counted.
type: how-to
covers:
  - acp-task:XF:add-google-analytics
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Google Analytics is Google's service for counting visitors to a website and showing which pages they read. Once you give XenForo your Google Analytics ID, it adds Google's tracking code to your board's pages for you, so there's no code to paste. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and a Google Analytics account.

## Before you start

- In Google Analytics, set up a property for your board and find its measurement ID, which starts with `G-`. Google explains [where to find the ID](https://support.google.com/analytics/answer/9539598).
- Check what the law requires where you and your visitors are. Many places expect you to ask visitors before you track them. See [Set up cookie consent](../../spam-and-safety/terms-and-privacy/set-up-cookie-consent.md), and mention Google Analytics in your privacy policy.

## Steps

1. In the admin control panel, go to **Setup > Options > Search engine optimization (SEO)**.
2. In **Google Analytics web property ID**, enter the measurement ID, such as `G-XXXXXXX`. Enter only the ID, not Google's code.
3. If you want XenForo to ask Google to anonymize visitors' IP addresses, select **Anonymize IP addresses for Google Analytics**.
4. Select **Save**.

XenForo also accepts older IDs that start with `UA-`. They belong to Universal Analytics, which Google has [replaced and shut down](https://support.google.com/analytics/answer/11583528), so use a `G-` ID.

The tracking code goes on the board's public pages, not in the admin control panel. If **Cookie consent**, in **Setup > Options > Basic options**, is set to **Advanced (Beta)**, the code loads only for visitors who accept third-party cookies. Google then counts fewer visitors than you have.

## Check that it worked

1. Open your board in a browser with no ad blocker, and accept all cookies if you're asked.
2. View the page's source: in most desktop browsers, right-click the page and choose the option to view its source. Search for `googletagmanager.com`. Your ID follows it.
3. Look in Google Analytics for your visit. Its reports can take a while to fill in.

If you see "Please enter your Google Analytics web property ID / UA number in the format UA-XXXXXX-Y or your Google Analytics 4 Measurement ID in the format of G-XXXXXX." when you save, check that you entered only the ID, with no spaces.

## Undo the change

Clear **Google Analytics web property ID** and select **Save**. XenForo stops adding the code. What Google has already collected stays in your Google Analytics account.

## Related

- [Search engine optimization (SEO) options](../../../reference/options/search-engine-optimization.md)
- [Manage cookie consent](../../../using/settings/manage-cookie-consent.md): what visitors see
- [Help search engines index the board](../search-engines/index.md)
