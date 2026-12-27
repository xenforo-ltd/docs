---
title: Write option callbacks
description: Render an option with a custom template or callback and validate submitted values with a validation callback, using `AbstractOption`.
type: how-to
covers:
  - extension-point:XF:option-callbacks
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An [option](./add-an-option.md) can be drawn by your own [template](../../../manual/concepts/styles-and-languages/templates.md) or PHP method instead of one of XenForo's standard controls, and checked by your own PHP method before it's saved. As an add-on developer, use these when an option needs several fields together, choices that come from the database, or a rule that its data type can't express.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Know how to [add an option](./add-an-option.md). The steps here fill in the **Edit format**, **Format parameters** and **Validation callback** fields of its form.
- To use the admin control panel, you need the **Manage options** admin permission.

## Steps

Each heading is a separate task. An option can have a custom control, a validation callback, or both.

### Render an option with a template

This example stores a width and a height in one array option, `demoExampleImageSize`.

1. [Add an admin template](../templates/add-a-template.md) called `option_template_demoExampleImageSize`:

   ```html
   <xf:formrow rowtype="input"
       label="{$option.title}"
       hint="{$hintHtml}"
       explain="{$explainHtml}"
       html="{$listedHtml}"
       rowclass="{$rowClass}">

       <div class="inputGroup inputGroup--numbers">
           <xf:numberbox name="{$inputName}[width]" min="0" value="{$option.option_value.width}" />
           <span class="inputGroup-text">x</span>
           <xf:numberbox name="{$inputName}[height]" min="0" value="{$option.option_value.height}" />
       </div>
   </xf:formrow>
   ```

   XenForo provides these variables. Always output `$listedHtml`: it holds the hidden field that tells XenForo to save the option. `$hintHtml` holds the **Edit** link.

2. Add the option. Set **Edit format** to **Named template**, **Format parameters** to `option_template_demoExampleImageSize` and **Data type** to **Array**. In **Array sub-options**, enter `width` and `height` on separate lines.

### Render an option with a PHP callback

Use a callback when the control needs data that a template doesn't have. This example lists the add-on's own categories in a menu. The categories are an [entity](../../concepts/data/entities-finders-repositories.md), read with a finder.

1. Create a class in your add-on that extends `XF\Option\AbstractOption`, with a public static method that returns the HTML of the row:

   ```php
   <?php

   namespace Demo\Example\Option;

   use XF\Entity\Option;
   use XF\Option\AbstractOption;

   class Category extends AbstractOption
   {
       public static function renderSelect(Option $option, array $htmlParams)
       {
           $choices = [0 => \XF::phrase('none')];

           $categories = \XF::finder('Demo\Example:Category')->order('title')->fetch();
           foreach ($categories AS $category)
           {
               $choices[$category->category_id] = $category->title;
           }

           return static::getSelectRow($option, $htmlParams, $choices);
       }
   }
   ```

2. Add the option. Set **Edit format** to **PHP callback**, **Format parameters** to `Demo\Example\Option\Category::renderSelect` and **Data type** to the type of the value, here **Unsigned integer**.

`AbstractOption` has a method for each common control: `getTextboxRow()`, `getNumberBoxRow()`, `getSelectRow()`, `getRadioRow()` and `getCheckboxRow()`. They add the hidden field and the **Edit** link for you. To pass your own data to a template, return `static::getTemplate('admin:<template-name>', $option, $htmlParams, $extraParams)`.

XenForo's own callbacks work for your options too. For example, `XF\Option\UserGroup::renderSelect` lists user groups, and `XF\Option\Forum::renderSelect` lists forums.

### Validate the submitted value

1. Add a public static method that returns `true` to accept the value. To reject it, set an error and return `false`:

   ```php
   <?php

   namespace Demo\Example\Option;

   use XF\Entity\Option;
   use XF\Option\AbstractOption;

   class ImageSize extends AbstractOption
   {
       public static function verifyOption(array &$value, Option $option)
       {
           $value['width'] = intval($value['width'] ?? 0);
           $value['height'] = intval($value['height'] ?? 0);

           if ($value['width'] > 2000 || $value['height'] > 2000)
           {
               $option->error(\XF::phrase('demo_example_image_size_too_large'), $option->option_id);
               return false;
           }

           return true;
       }
   }
   ```

   XenForo converts the value to the option's data type first, then calls your method. Take the value by reference (`&$value`) to change it before it's saved. For other data types, drop `array` from the parameter.

2. [Add the phrase](../templates/add-a-phrase.md) for the error message.

3. Edit the option: go to **Setup > Options**, select the option's group, then select **Edit** beside the option. In **Validation callback**, enter the class, `Demo\Example\Option\ImageSize`, and the method, `verifyOption`. XenForo refuses to save the option's definition if the method doesn't exist or isn't public and static.

The callback runs each time the option's value is saved. It doesn't run on the default value when your add-on is installed, so make sure the default is valid.

## Check that it worked

Go to **Setup > Options** and select the option's group. Your control is shown in place of a standard one. A row that starts with "DEBUG:" means that XenForo couldn't use the template or callback, and says why.

Save a valid value, and confirm that it's still there when you reload the page. Then save an invalid one, and confirm that your error message appears.

## Undo the change

Edit the option, choose a standard **Edit format**, and clear **Format parameters** and **Validation callback**. Then delete the class and template. Do it in that order, so that the option never points at a method that's gone.

## Related

- [Add an option](./add-an-option.md): the standard edit formats and data types
- [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md)
- [Create an entity](../data/create-an-entity.md): where the categories in the example come from
