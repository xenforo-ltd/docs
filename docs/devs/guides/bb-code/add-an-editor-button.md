---
title: Add an editor button or dialog
description: Add a button or dialog to the rich text editor and make it available in the BB code button manager.
type: how-to
covers:
  - extension-point:XF:editor-button
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

The [editor](../../../manual/using/editor/index.md) is the box where members write messages, and its toolbar can hold buttons from your add-on. As an add-on developer, add a button to run your own JavaScript, or to open a dialog: a window that asks the member for something before it inserts anything. If your button only has to put tags around the selected text, [give a custom BB code an icon](./add-a-bb-code.md#add-an-editor-button) instead. That needs no code.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Read [Add JavaScript to an add-on](../javascript/add-javascript.md): where your files go, and how XenForo loads them while you develop.
- To put the button on a toolbar, you need the **Manage BB codes and smilies** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

XenForo's editor is built on the Froala editor. A button is a Froala command with a unique ID, here `demoExampleDate`. The ID has to be the same in PHP and JavaScript.

### Add a button

This button inserts today's date.

1. [Add a phrase](../templates/add-a-phrase.md) called `demo_example_insert_date` with the text `Insert date`.

2. Add a [code event](../../concepts/architecture/code-events.md) listener for `editor_button_data`, which makes the button available in the admin control panel, at **Content > BB code > BB code button manager**. Run this in the board's root directory:

   ```bash
   php cmd.php xf-make:listener Demo/Example:editor_button_data
   ```

   Then fill in the method in your `Listener` class:

   ```php
   public static function editorButtonData(array &$buttons, \XF\Data\Editor $editorData)
   {
       $buttons['demoExampleDate'] = [
           'fa' => 'fa-calendar',
           'title' => \XF::phrase('demo_example_insert_date'),
       ];
   }
   ```

   In place of `fa`, a Font Awesome icon, you can use `image` (an image's address), `svg` (path data for a 24 by 24 icon) or `text`.

3. Create `src/addons/Demo/Example/_files/js/demo/example/editor.js`, which defines the command:

   ```js
   ((window, document) =>
   {
       'use strict'

       XF.on(document, 'editor:first-start', () =>
       {
           FroalaEditor.DefineIcon('demoExampleDate', { NAME: 'calendar' })
           FroalaEditor.RegisterCommand('demoExampleDate', {
               title: 'Insert date',
               icon: 'demoExampleDate',
               undo: true,
               focus: true,
               callback ()
               {
                   this.html.insert(XF.htmlspecialchars(new Date().toLocaleDateString()))
               },
           })
       })
   })(window, document)
   ```

   XenForo triggers `editor:first-start` once on each page, after it registers its own commands and before the first editor appears. In the callback, `this` is the Froala editor. To translate the title, see [Use phrases in JavaScript](../javascript/use-phrases-in-javascript.md).

4. Load the file with the editor. [Add a template modification](../templates/modify-a-template.md) to the public template `editor`, with **Search type** set to **Simple replacement**. In **Find**, enter:

   ```html
   <!--[XF:include_js]-->
   ```

   In **Replace**, enter:

   ```html
   <xf:js src="demo/example/editor.js" addon="Demo/Example" />
   $0
   ```

   Keep `$0`, which puts the comment back so that other add-ons can find it.

5. Build the icon. XenForo loads only the icons it has found in use, so run this to make it look again:

   ```bash
   php cmd.php xf-dev:analyze-icons
   ```

   Installing your add-on on another board doesn't look for editor icons by itself. Start the search in the `postInstall()` method of your [Setup class](../add-ons/write-a-setup-class.md), and in `postUpgrade()` if an upgrade adds the button:

   ```php
   $iconRepo = \XF::repository(\XF\Repository\IconRepository::class);
   $iconRepo->enqueueUsageAnalyzer('editor');
   ```

6. In the admin control panel, go to **Content > BB code > BB code button manager** and [add the button to each toolbar](../../../manual/running/forums-and-content/posting/customize-the-editor-toolbar.md) that needs it. Tell your users to do the same, because installing an add-on doesn't change their toolbars.

### Open a dialog

This example opens a window that asks for a category ID, then inserts `[DEMO_CATEGORY]5[/DEMO_CATEGORY]`. It has its own ID, `demoExampleCategory`. Add a button with that ID as above, then:

1. [Add a public template](../templates/add-a-template.md) called `demo_example_editor_dialog_category`. The form needs at least one text box or other input, because XenForo moves the cursor to the first one:

   ```html
   <xf:title>{{ phrase('demo_example_insert_category') }}</xf:title>

   <form class="block" id="demo_example_category_form">
       <div class="block-container">
           <div class="block-body">
               <xf:textboxrow id="demo_example_category_id" type="number"
                   label="{{ phrase('demo_example_category_id') }}" />
           </div>
           <xf:submitrow submit="{{ phrase('continue') }}" />
       </div>
   </form>
   ```

   Add the phrases `demo_example_insert_category` and `demo_example_category_id` too.

2. Add a listener for `editor_dialog`, with the dialog's name as the hint:

   ```bash
   php cmd.php xf-make:listener Demo/Example:editor_dialog --hint=demoExampleCategory
   ```

   ```php
   public static function editorDialog(array &$data, \XF\Mvc\Controller $controller)
   {
       $data['template'] = 'demo_example_editor_dialog_category';
   }
   ```

   To pass variables to the template, set `$data['params']`. A dialog name can contain only letters, numbers and underscores.

3. Add the dialog's class to `editor.js`, inside the `editor:first-start` function:

   ```js
   const CategoryDialog = XF.extend(XF.EditorDialog, {
       _init (overlay)
       {
           const form = document.querySelector('#demo_example_category_form')
           XF.on(form, 'submit', this.submit.bind(this))
       },

       _beforeShow (overlay)
       {
           document.querySelector('#demo_example_category_id').value = ''
       },

       submit (e)
       {
           e.preventDefault()

           const ed = this.ed
           const id = parseInt(document.querySelector('#demo_example_category_id').value, 10)

           ed.selection.restore()

           if (id)
           {
               ed.undo.saveStep()
               ed.html.insert(XF.htmlspecialchars(`[DEMO_CATEGORY]${id}[/DEMO_CATEGORY]`))
               ed.undo.saveStep()
               XF.EditorHelpers.normalizeAfterInsert(ed)
           }

           this.overlay.hide()
       },
   })

   XF.EditorHelpers.dialogs.demoExampleCategory = new CategoryDialog('demoExampleCategory')
   ```

   XenForo loads the window once and reuses it, so `_beforeShow()` clears the last value.

4. In the `RegisterCommand()` call for `demoExampleCategory`, open the dialog from `callback()`:

   ```js
   XF.EditorHelpers.loadDialog(this, 'demoExampleCategory')
   ```

A custom BB code's button can open a dialog too. Its command is `xfCustom_` followed by the tag, so check that `FroalaEditor.COMMANDS.xfCustom_demo_category` exists, then set its `callback` to a function that opens yours. The BB code supplies the button and its icon, so you need no `editor_button_data` listener, no `RegisterCommand()` call and no icon step.

## Check that it worked

On the board, start a thread and select your button. The date appears where the cursor was, or your window opens. If the button isn't there, check that it's on the toolbar for the editor's width, then look for errors in the browser's console. If it's there without a picture, build the icon again.

## Undo the change

1. In the **BB code button manager**, drag the button off each toolbar and select **Save**.
2. Go to **Development > Execution manipulation > Code event listeners** and delete the listeners.
3. Delete the template modification, then the JavaScript file, the dialog's template and the phrases.

## Related

- [Ship a custom BB code](./add-a-bb-code.md)
- [Customize the editor toolbar](../../../manual/running/forums-and-content/posting/customize-the-editor-toolbar.md): what administrators do with your button
- [Use icons in an add-on](../templates/use-icons.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md)
