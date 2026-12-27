---
title: Add a user or page criterion
description: Give notices, trophies and user group promotions another condition to choose from, with a template modification and a code event listener.
type: how-to
covers:
  - extension-point:XF:custom-criteria
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

[Criteria](../../../manual/concepts/board/criteria.md) are the conditions that administrators select on forms, such as "User has posted at least X messages". As an add-on developer, you can add your own to the two types XenForo has. XenForo uses user criteria for notices, trophies and user group promotions, and page criteria for notices only. To test something else, such as your add-on's own items, [create a criteria type](./create-a-criteria-type.md).

A criterion has two halves: a checkbox that you add to XenForo's form, and a [code event](../../concepts/architecture/code-events.md) listener that decides whether it matches.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Choose a rule: the name that identifies your criterion. Use lowercase words with underscores, and start it with something unique to your add-on, such as `demo_example_warning_points`.
- To add the [template modification](../templates/modify-a-template.md), you need the **Manage styles, style properties, and templates** admin permission. To check your criterion on a notice, you need **Manage notices**.

## Steps

The example adds the user criterion "User has at least X warning points", so that a notice can remind members who have [warnings](../../../manual/moderating/warnings/index.md) of the rules.

### Add the checkbox

1. [Add the phrase](../templates/add-a-phrase.md) `demo_example_user_has_at_least_x_warning_points`, with the text "User has at least X warning points".

2. Go to **Appearance > Styles & templates > Template modifications**, select the **Admin** tab, then select **Add template modification**.

3. Fill in the form:

   - **Template**: `helper_criteria`. This admin template holds every user and page criterion.
   - **Modification key**: a unique name, such as `demo_example_helper_criteria_user`.
   - **Search type**: **Simple replacement**.
   - **Find**: `<!--[XF:user:content_bottom]-->`. This marker is the end of the **Content and achievements** list. The template has other markers like it, for the other lists.

4. In **Replace**, enter the checkbox and its input:

   ```html
   <xf:option name="user_criteria[demo_example_warning_points][rule]" value="demo_example_warning_points"
       selected="{$criteria.demo_example_warning_points}"
       label="{{ phrase('demo_example_user_has_at_least_x_warning_points:') }}">
       <xf:numberbox name="user_criteria[demo_example_warning_points][data][points]"
           value="{$criteria.demo_example_warning_points.points}" size="5" min="0" step="1" />
   </xf:option>

   $0
   ```

   `[rule]` holds the rule, and each input under `[data]` is a value the administrator enters. `$criteria` holds the saved values. `$0` puts the marker back, so that other add-ons can use it too.

5. In **Add-on**, select your add-on, then select **Save**.

### Match the criterion

1. Create a listener for the `criteria_user` event. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:listener Demo/Example:criteria_user
   ```

   This adds a `criteriaUser()` method to your add-on's `Listener.php`, creating the file if there isn't one, and registers it as a [listener](../extending/listen-to-a-code-event.md).

2. Set `$returnValue` to `true` when the user matches:

   ```php
   public static function criteriaUser(string $rule, array $data, \XF\Entity\User $user, bool &$returnValue): void
   {
       switch ($rule)
       {
           case 'demo_example_warning_points':
               $returnValue = $user->warning_points >= (int) ($data['points'] ?? 0);
               break;
       }
   }
   ```

XenForo runs the listener for every rule it doesn't recognize, including other add-ons' rules, so change `$returnValue` only for your own. It starts as `false`: a criterion that nothing handles never matches.

Notices are checked on every page view, and `$user` can be a guest, whose `user_id` is 0. Avoid running a query here. Store the value on the user instead, as in [Extend an entity](../extending/extend-an-entity.md).

### Add a page criterion instead

The steps are the same, with these differences:

- Name the inputs `page_criteria[...]` instead of `user_criteria[...]`.
- Use a page marker, such as `<!--[XF:page:after_nodes]-->`. Page markers are between lists rather than inside one, so put your `<xf:option>` inside an `<xf:checkboxrow>`.
- Listen to `criteria_page`. Its extra argument, `$params`, describes the page. For example, `$params['template']` is the name of the content template.

This matches pages in the add-on's categories. It relies on your controller having called `$this->setContainerKey('demoExampleCategory-' . $category->category_id)`:

```php
public static function criteriaPage(string $rule, array $data, \XF\Entity\User $user, array $params, bool &$returnValue): void
{
    if ($rule === 'demo_example_categories')
    {
        [$type, $id] = array_pad(explode('-', $params['containerKey'] ?? '', 2), 2, '');

        $returnValue = $type === 'demoExampleCategory'
            && in_array($id, $data['category_ids'] ?? []);
    }
}
```

### Pass data to the form

If your input needs data, such as a list of categories, add it with a listener for the `criteria_template_data` event, created in the same way:

```php
public static function criteriaTemplateData(array &$templateData, \XF\Criteria\AbstractCriteria $criteria): void
{
    $templateData['demoExampleCategories'] = \XF::repository('Demo\Example:Category')
        ->getCategoryOptionsData(false);
}
```

Your template modification reads it as `$data.demoExampleCategories`. `getCategoryOptionsData()` comes with a [category tree](../content/build-a-category-tree.md), and returns a `value` and a `label` for each category.

## Check that it worked

1. Go to **Communication > Notices** and select **Add notice**. Your criterion is on the **User criteria** tab, under **Content and achievements**. If it isn't, [check the template modification](../../../manual/running/appearance/styles/templates/check-a-template-modification.md).
2. Enter a title and a message, select your criterion with the value 1, and save the notice. Open the notice again: the criterion is still selected.
3. View the board as a member with a warning point, then as one without. Only the first sees the notice.

## Undo the change

:::danger
Without the criterion, anything that still uses it stops matching: a notice disappears, and a promotion ends for the members it was applied to automatically. If your add-on is already in use, tell administrators to remove the criterion from their notices, trophies and promotions first.
:::

Delete the template modification, the listeners and the phrase.

## Related

- [The criteria system](../../concepts/systems/criteria.md): how criteria are stored and matched
- [Criteria](../../../manual/reference/criteria.md): the ones XenForo includes
- [Ship a template modification](../templates/modify-a-template.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of each criteria event
