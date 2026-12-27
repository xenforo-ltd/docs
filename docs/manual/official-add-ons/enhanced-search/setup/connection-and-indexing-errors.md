---
title: Elasticsearch connection and indexing errors
description: What to check when XenForo can't reach the search server, members' searches fail, or content isn't being indexed.
type: troubleshooting
covers:
  - troubleshooting:XFES:connection-and-indexing-errors
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Your board uses [XenForo Enhanced Search](../index.md), and searches fail, new posts can't be found, or the [admin control panel](../../../running/system/admin-control-panel/index.md) shows an error about Elasticsearch, the separate program that does the searching. Members can still post. An administrator can fix this, often with help from whoever runs the search server.

Start with the section that matches what you see:

| Message | Go to |
| --- | --- |
| "The Elasticsearch server could not be reached. Please check that the server is running.", or "A connection could not be made to the Elasticsearch server." | [Check that your board can reach the server](#check-that-your-board-can-reach-the-server) |
| "This does not appear to be an Elasticsearch server." | [Check that your board can reach the server](#check-that-your-board-can-reach-the-server): another program answered at that address |
| "The search could not be completed. Please try again later.", or "An unexpected error occurred. Please try again later.", when someone searches. Administrators may see technical details instead. | [Read the error log](#read-the-error-log) |
| "An error was triggered while indexing. See the XenForo error log for details." | [Read the error log](#read-the-error-log) |
| No message, but searches miss posts | [Index what was missed](#index-what-was-missed) |

If the message says that your version doesn't meet the requirements, see [Your Elasticsearch version is too old](./elasticsearch-version-too-old.md).

## Before you start

You need the **Manage options**, **View logs** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md), and [command line access](../../../installing/command-line/use-the-command-line.md) to the server that runs your board.

If the repair will take a while, [turn Enhanced Search off](./turn-enhanced-search-on-or-off.md) so that members can search with MySQL.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is set up for you. If you see one of these errors, [contact support](../../../account/customer-area/contact-support.md).
:::

## Check that your board can reach the server

XenForo shows the same message whether the server is stopped, blocked, or refusing the username and password. To find out which, connect to it yourself.

1. Go to **Setup > Enhanced search**, and note the address next to **Elasticsearch server**.

2. On the server that runs your board, request that address. Leave out `-u <username>` if there's no username. Otherwise, `curl` asks for the password. If the address starts with `https://`, use that instead of `http://`.

   ```bash
   curl -u <username> http://<host>:<port>/
   ```

3. Compare the result:

   | Result | What to do |
   | --- | --- |
   | Details that include `"version"` and a `"number"` | The server works. The details saved in XenForo are probably wrong: go to step 4. |
   | "Could not resolve host" | Correct the host name. |
   | "Failed to connect", straight away | Start the search server, and check the port. |
   | "Failed to connect", after a long wait | Check for a firewall between the two servers. |
   | "Empty reply from server" | The server may expect `https://`. Try the command with it. |
   | A certificate error | See [Connect to Elasticsearch over HTTPS](./connect-over-https.md). |
   | An error with the status `401` or `403` | The username or password is wrong, or the account lacks [a privilege it needs](./elasticsearch-requirements.md#account-privileges). |

4. If any details were wrong, select **Reconfigure**, and [enter them all again](./connect-to-elasticsearch.md), including the index name.

Reload the **Enhanced search** page. The error is gone, and **Version** shows a number. Then [index what was missed](#index-what-was-missed). To undo the fix, select **Reconfigure** and enter the earlier details.

## Read the error log

When the server answers but refuses a request, XenForo records the server's own reason.

1. Go to **Logs > Errors > Server error log** (see [Review the server error log](../../../running/system/logs-and-maintenance/review-server-error-log.md)), and look for these entries:

   | Entry contains | What failed |
   | --- | --- |
   | "Elasticsearch error:" | A search |
   | "Elasticsearch indexing error (queued):" | Adding one item, or removing one or more. XenForo will try again. |
   | "Elasticsearch indexing error:" | A rebuild, or an update to many items at once |
   | `ConnectException` | XenForo couldn't reach the server at all. [Check the connection](#check-that-your-board-can-reach-the-server). |
   | "failed 5 times (skipping)" | Every retry for the item named. XenForo has given up on it. |

2. Read the text after that, and fix what it describes on the search server. For example, a missing privilege, a full disk or a missing index is reported there.

3. If the index is missing or was set up wrongly, look at **Optimization required** on the **Enhanced search** page. If it says "Yes", [optimize the index](../tuning/optimize-the-index.md). This leaves the index empty, so [build it again](./build-the-search-index.md) afterward.

Search the board, or run the rebuild again. No new entry appears in the log.

## Index what was missed

After a failure, XenForo tries a new or edited post again within about 10 minutes, and then after waits of 1, 2, 4, 8 and 16 hours. After that, about 31 hours in all, it gives up. Retries need the board's [scheduled jobs](../../../troubleshooting/errors/jobs-not-running.md) to be running.

After a short failure, you can wait. If the server was away for more than a day, or a moderator changed many items while it was, [build the index again](./build-the-search-index.md).

Search for a word from a post that was missing. It's in the results.

## If none of these fixed it

Note the exact message, the server error log entry, your XenForo and Enhanced Search versions, and the search server's version. Then see [Get help with XenForo](../../../get-started/get-help.md). Remove usernames, passwords and private addresses first.

## Related

- [Check the Elasticsearch server status](../tuning/check-server-status.md)
- [Search returns missing or no results](../../../troubleshooting/features/search-results-missing.md): other reasons for a missing result
