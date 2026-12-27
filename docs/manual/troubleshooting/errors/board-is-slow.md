---
title: The board is slow
description: Find out whether an add-on, the server, the database or background jobs make pages load slowly, and fix each cause.
type: troubleshooting
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Pages on your [board](../../concepts/board/index.md) take several seconds to open, for everyone or at certain times of day. This is for the board's [administrators](../../concepts/groups-and-permissions/administrators.md). If only one person has the problem, their device or connection is the likelier cause, so try another device or connection first.

:::note[XenForo Cloud]
On XenForo Cloud, XenForo looks after the server, the database and caching. Look for a [Cloud status alert](../../xenforo-cloud/subscription/read-status-alerts.md), then check your add-ons, background work, bots and longest lists, below. If neither helps, [contact support](../../account/customer-area/contact-support.md).
:::

## Before you start

- Note which pages are slow, when it started, and what changed around then.
- Choose one slow page, and time how long it takes to open. Time the same page after each fix, and make one change at a time.
- For the server and caching, you need access to the server, or your host's help.

## Check for an add-on

[Add-ons](../../concepts/board/add-ons.md) can run their own code on every page. Start here if the board became slow after you installed or upgraded one. You need the **Manage add-ons** admin permission.

1. At a quiet time, [disable all add-ons](../../running/system/add-ons/disable-all-add-ons.md). Their features stop working for everyone until you enable them again.
2. Time the slow page. If it isn't any faster, add-ons aren't the cause: turn them all back on.
3. If it's faster, enable the add-ons one at a time, and time the page after each.
4. When the page slows down again, the last add-on you enabled is involved. [Upgrade it](../../running/system/add-ons/upgrade-an-add-on.md), or [disable it](../../running/system/add-ons/enable-or-disable-an-add-on.md) and ask its developer.
5. Enable the add-ons that you haven't turned back on yet.

To undo the fix, enable the add-on that you disabled.

## Check for background work

Rebuilding data, importing content and sending email to every member all give the server more to do until they finish.

1. Look at the dashboard, the first page of the [admin control panel](../../running/system/admin-control-panel/index.md), for a message about [background jobs](../../concepts/system/background-jobs.md), the slow or scheduled work that XenForo does.
2. If a rebuild or import is running, let it finish, then time the page again. Run the next one at a quiet time.

If the message is "There are manual rebuild jobs awaiting completion.", see [Rebuild jobs are waiting or stuck](./rebuild-jobs-waiting.md). If it says that scheduled jobs are outstanding, see [Scheduled jobs aren't running](./jobs-not-running.md).

## Check the server

1. On the dashboard, look at **Server environment report**. If it says "Your current version of PHP is outdated.", ask your host for the version it recommends. Check first that your add-ons support it.
2. Give your host the times when the board was slow. Ask whether the server ran short of processor time, memory or disk speed, and whether the database had slow queries. If the server is at its limit, use caching to reduce its work, or move to a larger one.

## Set up caching

A [cache](../../concepts/system/caching.md) keeps data ready to use, so XenForo asks the database for less. It helps most on a busy board.

- [Set up a cache with Redis or Memcached](../../installing/server/set-up-a-cache.md): for the data that XenForo reads on every page. Do this first.
- [Set up guest page caching](../../installing/server/set-up-guest-page-caching.md): for boards with many visitors who aren't logged in.

## If most of your visitors are bots

Bots are programs that read websites automatically, for search engines, AI companies and others. Thousands of guests on a board that normally has a few hundred are probably bots.

1. Open [**Current visitors**](../../using/profiles/whos-online.md). The **Robots** tab lists the bots that XenForo recognizes, by the name they send with each request. The rest are under **Guests**. XenForo counts guests by IP address, so 70,000 guests means 70,000 addresses.
2. On a self-hosted board, [set up guest page caching](../../installing/server/set-up-guest-page-caching.md), so that repeat visits to a page cost less.
3. If guests don't need to search, set **Search** to **No** for the **Unregistered / Unconfirmed** [user group](../../running/members/groups-and-permissions/set-user-group-permissions.md).
4. Block the bots before they reach XenForo. Ask your host, or use a service in front of your server. Cloudflare, for example, has [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/), [AI crawler controls](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) and [rate limiting](https://developers.cloudflare.com/waf/rate-limiting-rules/).
5. Afterward, check that search engines, payment notifications and anything that uses your board's API still get through. These are automatic visits too.

XenForo can't stop a flood by itself:

- A [CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md) protects forms such as registration. It doesn't stop a bot reading pages.
- A `robots.txt` file only asks bots to stay away, and [they can ignore it](https://developers.google.com/search/docs/crawling-indexing/robots/intro).
- [Banning IP addresses](../../running/spam-and-safety/bans-and-warnings/ban-an-ip-address.md) helps if the visits come from a few networks, but XenForo still has to answer each one.

To undo the fix, set **Search** back to **Yes**, or turn off the rule that blocks too much.

## Shorten long lists and searches

Try these if only forum pages, the member list or searches are slow.

- **A forum with a very long thread list:** [edit the forum](../../running/forums-and-content/nodes/edit-a-node.md) and set **Thread list date limit**. The forum then lists only recently updated threads by default.
- **The list of all members:** turn off **Enable 'Registered members' list** in [User options](../../reference/options/user.md). It's off unless someone turned it on, and you see it only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown.
- **Search:** [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md) moves searches from the database to Elasticsearch, a separate program made for searching.

To undo the fix, change the setting back.

## Measure where the time goes

If you still don't know the cause, a self-hosted board can show how much of a page's time the database takes.

:::warning
While debug mode is on, every visitor can see these figures, and the technical details of any error. Turn it off as soon as you finish.
:::

1. Add this line to the end of [`src/config.php`](../../installing/config/edit-config-php.md):

   ```php
   $config['debug'] = true;
   ```

2. Open the slow page, and select the number beside **Time** at the bottom.

3. Copy the page that opens. It shows the total time, the share spent on database queries, and the time of each query.

4. Remove the line from `config.php`.

If most of the time is spent on queries, give the slowest ones to your host. If not, the time goes to PHP, so look again at add-ons and the server's processor.

## If none of these fixed it

Collect your XenForo version, a list of add-ons, the slow pages, your timings and what your host found. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Performance settings in config.php](../../installing/config/performance.md)
- [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md)
- [Move your board to a new server](../../installing/back-up-and-move/move-server.md)
- [Search and the search index](../../concepts/system/search.md)
