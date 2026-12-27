---
title: Ship a phrase
description: Add phrases for an add-on's text and use them from PHP with `\XF::phrase()` and from templates with `phrase()`.
type: how-to
covers:
  - extension-point:XF:phrase
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [phrase](../../../manual/concepts/styles-and-languages/phrases.md) is a named piece of text that administrators can reword and translate. As an add-on developer, use one for all the text your add-on shows, such as labels, buttons and error messages, instead of writing the text in your PHP code or [templates](../../../manual/concepts/styles-and-languages/templates.md). An add-on ships its phrases in the master language, which holds the original text that every other language starts from. You don't need to add the titles and descriptions of records such as [options](../../../manual/concepts/board/options.md), [permissions](../../../manual/concepts/groups-and-permissions/permissions.md) and [style properties](../../../manual/concepts/styles-and-languages/style-properties.md): XenForo creates those phrases when you save the record.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md). The master language can't be edited without it.
- [Create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use the admin control panel, you need the **Manage languages and phrases** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

Choose a title: up to 100 letters, numbers and underscores. Titles are shared by every add-on, so start yours with your add-on's ID in lowercase, as in `demo_example_item_count`. Then add the phrase in the admin control panel or from the command line.

### In the admin control panel

1. Go to **Appearance > Languages & phrases > Phrases**.
2. Check that **Master language** is shown after **Language:** above the list. If another language is shown, select its name, then choose **Master language**.
3. Select **Add phrase**.
4. Enter the **Title** and the **Phrase text**. For a value that changes, put a name in braces, such as `{count} items by {name}`.
5. In **Add-on**, select your add-on.
6. Leave **Cache this phrase globally** off, unless nearly every page shows the phrase. The setting loads the phrase on every page.
7. Select **Save and exit**.

### From the command line

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:phrase Demo/Example:demo_example_item_count \
  --text="{count} items by {name}"
```

The output includes `Phrase 'demo_example_item_count' created.`

## Use the phrase

In a template, pass the values as the second argument of `phrase()`:

```html
{{ phrase('demo_example_item_count', {'count': $total|number, 'name': $user.username}) }}
```

The title must be written out in full. To use a title held in a variable, call `phrase_dynamic($title)` instead.

In PHP, `\XF::phrase()` returns an `XF\Phrase` object, which turns into text when it's shown:

```php
$message = \XF::phrase('demo_example_item_count', [
	'count' => \XF::language()->numberFormat($total),
	'name' => $user->username,
]);
```

XenForo escapes the values for HTML, but not the phrase's own text, which can contain HTML. Where you need plain text, such as in a log, use `$message->render('raw')`, which escapes nothing.

Leave a final colon, comma or ellipsis out of the phrase, and add it to the title where you use it, as in `phrase('demo_example_items:')`. XenForo then adds the punctuation in the form that the reader's language uses. Treat parentheses around text the same way: leave them out of the phrase and put them around the title.

For text shown by a script, see [Use phrases in JavaScript](../javascript/use-phrases-in-javascript.md).

## Turn existing text into phrases

You can write the text first and let XenForo create the phrases. In PHP, put `~~` inside the quotation marks on each side of the text, as in `'~~No items found~~'`. In templates, XenForo finds most text by itself. Mark any it misses with `~~` on each side. Then, in the board's root directory, run the first command for your templates and the second for your PHP files:

```bash
php cmd.php xf-dev:template-phraser --addon=Demo/Example
php cmd.php xf-dev:file-phraser --addon=Demo/Example
```

Each command shows the replacements it found and asks which to apply. The example becomes the phrase `demo_example_no_items_found`. Add `--dry-run` to see the replacements without applying them.

## Check that it worked

Open the page that uses the phrase. If you see the title instead of the text, the title is misspelled or the phrase doesn't exist. If you see a name in braces, no value was passed for it.

XenForo also writes the text to your add-on's [development output](../../concepts/add-ons/development-output.md), in `_output/phrases/demo_example_item_count.txt`.

## Undo the change

1. Remove the code that uses the phrase. Otherwise the page shows its title.
2. Go to **Appearance > Languages & phrases > Phrases** and check that **Master language** is shown.
3. Select the phrase, then select **Delete** and confirm. Any translations of it stay in the board's other languages.

To find phrases you no longer use, run `php cmd.php xf-dev:unused-phrase-finder --addon=Demo/Example`. Check its list before you delete anything: it can't recognize a title that your code builds while it runs.

## Related

- [The phrase system](../../concepts/systems/phrases.md): how XenForo loads and renders phrases
- [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md)
- [Ship a template](./add-a-template.md)
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:phrase`
- [Other xf-dev commands](../../reference/commands/xf-dev/other.md): the options of the phraser commands
