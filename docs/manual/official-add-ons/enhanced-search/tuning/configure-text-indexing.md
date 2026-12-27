---
title: Configure how text is indexed
description: Choose whether searches match other forms of a word, ignore accents or leave out common words.
type: how-to
covers:
  - acp-task:XFES:index-options
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[XenForo Enhanced Search](../index.md) can treat words differently as it adds them to the [Elasticsearch index](./elasticsearch-index.md), the copy of your board's text that searches look in. With these settings, a search can match other forms of a word, match words with or without accents, or ignore common words. All three are off by default.

You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and with **Rebuild caches** to rebuild the index afterward.

## Before you start

- [Turn Enhanced Search on](../setup/turn-enhanced-search-on-or-off.md), so that the rebuild fills the right index.
- Choose a quiet time. Searches can fail for a moment as you save. After that, they can miss older content until the rebuild finishes, which can take hours on a large board.
- Note the current settings, in case you want to go back to them.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is set up for you when your board is created.
:::

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**, then find **Index configuration** at the bottom of the page.

2. If it says that the current configuration isn't supported by XenForo, someone set up the index outside XenForo. Select **Continue...** to show the settings. Saving them removes the existing configuration.

3. In **Stop words**, choose which common words to leave out of the index. Leaving words out saves space, but makes some searches harder, such as a search for a title made up of common words.
   - **None** indexes every word.
   - **Use language defaults** leaves out the common words of the language you select.
   - **Use custom list** leaves out the words you enter. Separate them with spaces or new lines, not commas, and use lowercase. If you turn on accent removal in step 5, enter them without accents.

4. In **Word stemming**, choose whether different forms of a word match each other. With stemming, a search for "test" also finds "tests", "testing" and "tested".
   - **None** matches only the word as typed.
   - **Enable stemming for language** matches word forms in the language you select. There's one language for the whole board, so choose the one most members write in.

5. Select **Enable accent removal and character simplification** to match words with and without accents, so that "esta" also finds "está". Words that differ only by an accent then can't be told apart.

   :::danger
   If you selected **Continue...** in step 2, saving removes the index configuration that was set up outside XenForo, and the settings on this page don't bring it back.
   :::

6. Select **Save**. The page shows "Your changes have been saved. To finish this action, you must now rebuild the search index."

7. In that message, select **rebuild the search index**. On the page that opens, under **Rebuild search index**, leave **Content type** on **(All)** and **Delete the index before rebuilding** clear.

8. Select **Rebuild now**, and keep the page open until it says "Cache rebuilt successfully." [Build the Elasticsearch index](../setup/build-the-search-index.md) has more about rebuilding.

If there's no **Index configuration** section, XenForo can't reach or use the server, or the index doesn't exist. [Check the server status](./check-server-status.md).

## Check that it worked

[Search the board](../../../using/finding-content/search-the-board.md) for something the new setting affects. For example, with English stemming, search for "testing" and look for an old post that has only the word "test". Members who repeat a search within an hour can still get their earlier results. Administrators and moderators always get fresh ones.

## Undo the change

Put the settings back to the ones you noted, select **Save**, and rebuild the index again. This doesn't restore a configuration that was set up outside XenForo.

## Related

- [The Elasticsearch index](./elasticsearch-index.md): which other changes need a rebuild
- [Search by relevance](./search-by-relevance.md): how members see the difference
- [Favor newer content in search results](./favor-newer-content.md)
- [Search returns missing or no results](../../../troubleshooting/features/search-results-missing.md)
