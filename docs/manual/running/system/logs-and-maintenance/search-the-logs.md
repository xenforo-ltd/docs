---
title: Search the logs
description: Look for a word, username or web address in several of XenForo's logs at once, and choose which logs to include.
type: how-to
covers:
  - acp-task:XF:search-logs
  - acp-navigation:XF:logSearch
  - route:XF:admin:logs
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

XenForo keeps separate [logs](../../../concepts/system/logs.md) of errors, staff actions, emails and more. **Search logs** looks through most of them together, which helps when you know a name or part of a message but not which log it's in. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Logs > Search logs**.
2. In **Search**, enter the text to look for, such as a username, a web address or part of an error message.
3. Leave **Log date between** empty. The dates don't limit the results in XenForo 2.3.
4. Under the second **Search logs** label, clear the logs you don't want. They all start selected. **Error logs** is the server error log, and **Change logs** is the user change log.
5. Select **Search logs**. The matches appear under **Search results**, grouped by log.
6. Select a result to open its entry.

Three kinds of result don't open their own entry:

- **Change logs** and **Email bounce logs** open the whole log. Use the date shown in the result to find the entry.
- **Spam cleaner logs** open the user change log, which is the wrong one. Go to **Logs > Spam > Spam cleaner log** instead. [Undo a spam cleaner action](../../spam-and-safety/spam/undo-a-spam-cleaner-action.md) explains that log.

## If you don't find what you expect

If nothing matches, the page shows the form again with no message. A missing result doesn't always mean there's no entry:

- **You see at most five results from each log**, and they aren't always the newest. Use a more specific word, or open the log itself.
- **A username means different things in different logs.** In **Admin logs** it finds what that person did, and forms that contain the name. In **Moderator logs**, which cover [moderators](../../../moderating/concepts/moderators.md), it finds what was done to that member or their content.
- **IP addresses can't be searched.** An entry can show the address it came from, but a search for it doesn't find the entry. To look into an address, [find members by IP address](../../members/users/find-members-by-ip-address.md).
- **Admin logs** are searched only if you're a super administrator, an administrator with access to everything.
- The cookie consent log and the sitemap log aren't included. Open them from the **Logs** menu.
- XenForo deletes old entries from most logs. [Logs](../../../concepts/system/logs.md) says how long each is kept.

## Related

- [Review the server error log](./review-server-error-log.md)
- [View the admin log](./view-the-admin-log.md)
- [View the moderator log](./view-the-moderator-log.md): filter by the moderator who acted
- [Check logs and maintain the board](./index.md): the other logs and tools
