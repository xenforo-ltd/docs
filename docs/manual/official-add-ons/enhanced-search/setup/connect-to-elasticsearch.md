---
title: Connect XenForo to Elasticsearch
description: Enter the server address, sign-in details and index name, test them and turn on Enhanced Search.
type: how-to
covers:
  - acp-task:XFES:configure-server
  - route:XFES:admin:enhanced-search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Tell [XenForo Enhanced Search](../index.md) where your Elasticsearch server is, so that your board can use it for searches. Do this once after you install the [add-on](../../../concepts/board/add-ons.md), and again if the server's address or password changes. OpenSearch works in the same way. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and **Rebuild caches** to fill the index afterward.

## Before you start

- [Install the add-on](../../../running/system/add-ons/install-official-add-ons.md).
- Have a server that meets the [Elasticsearch requirements](./elasticsearch-requirements.md), and know its host name or IP address, its port, and its username and password if it has them.
- Choose a quiet time. Searches switch to the new index as soon as you turn Enhanced Search on, and find little until you've built it.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**. If XenForo has been connected to a server before, select **Reconfigure**. The form doesn't show your earlier details, so fill in all of it again.

2. In **Elasticsearch server**, enter the host name or IP address, without `http://`, and the port. The form suggests `localhost` (the same machine as your board) and `9200`, the usual port.

3. If the server needs them, enter the **Username** and **Password**.

4. If the server's address starts with `https://`, select **Use HTTPS connection** and choose how to [check its certificate](./connect-over-https.md).

5. In **Index name**, enter a name in lowercase letters, such as `my_board`. The index is where the server keeps your board's text. If you leave this blank, XenForo uses the name of your MySQL database, in lowercase.

   :::warning
   Give each board its own index name. Two boards with the same name on one server, such as a live board and a test copy, overwrite each other's index.
   :::

6. Select **Test settings**. If XenForo can connect, it opens **Confirm enhanced search configuration**. If not, it shows [an error](./connection-and-indexing-errors.md) and saves nothing.

7. Read the note under **Index name**:
   - "This index does not exist yet." means that XenForo will create it. Under **Index configuration**, you can choose [how text is indexed](../tuning/configure-text-indexing.md), or leave it and change it later.
   - "This index already exists. It will be used as is." is right only if the index is this board's own. If you didn't expect it, go back and choose another name.

8. Leave **Enable enhanced search now** selected. Under it, leave **Empty the MySQL search index** clear for now. Keeping the MySQL index makes it quicker to go back to MySQL searches.

9. Select **Save**. XenForo says "Your changes have been saved. To finish this action, you must now rebuild the search index."

10. [Build the index](./build-the-search-index.md), so that searches find what's already on your board.

## Check that it worked

Go to **Setup > Enhanced search**. **Enabled** says "Yes", **Version** shows the server's version, and there's no error at the top.

## Undo the change

[Turn Enhanced Search off](./turn-enhanced-search-on-or-off.md) to go back to MySQL searches. To use a different server or index, select **Reconfigure**, enter its details, and build its index. XenForo doesn't delete the old index from the server.

## Related

- [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md)
- [Check the Elasticsearch server status](../tuning/check-server-status.md): what the rest of the **Enhanced search** page shows
- [Create a test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md)
