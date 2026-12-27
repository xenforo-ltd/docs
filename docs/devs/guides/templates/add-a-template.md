---
title: Ship a template
description: Create a public, admin or email template that belongs to your add-on, then show it from a controller or inside another template.
type: how-to
covers:
  - extension-point:XF:template
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [template](../../../manual/concepts/styles-and-languages/templates.md) holds the HTML for a page, an email or part of either, and gets its data from your PHP code. As an add-on developer, add one for each page you create, and for any HTML you want to use in several places. To change a template that belongs to XenForo or another add-on, [ship a template modification](./modify-a-template.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To render the template from a controller, you need the controller and its route: see [Add a public page](../controllers-and-routes/add-a-public-page.md). The example also loads a category [entity](../../concepts/data/entities-finders-repositories.md), `Demo\Example:Category`: see [Create an entity](../data/create-an-entity.md).
- Know the basics of [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md).
- To use the admin control panel, you need the **Manage styles, style properties, and templates** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

Create the template, either from the command line or in the admin control panel. Then render it from a [controller](../../concepts/architecture/controller-replies.md) or include it in another template.

### Choose a type and a name

The type decides where the template can be used: `public` for the board, `admin` for the admin control panel and `email` for emails.

A name can have up to 100 letters, numbers, underscores and dots. It can't start with a dot, contain two dots in a row or end in `.html`. Names are shared by every add-on on the board, so start yours with something unique, such as `demo_example_`. A name that ends in `.less` holds CSS: see [Add CSS and LESS to an add-on](./add-css-and-less.md).

### Create the template from the command line

1. Run this in the board's root directory, where `cmd.php` is. The argument is the add-on ID, the type and the name:

   ```bash
   php cmd.php xf-make:template Demo/Example:public:demo_example_category_view
   ```

   The output includes `Template 'public:demo_example_category_view' created.`

2. Open the file that XenForo created, `src/addons/Demo/Example/_output/templates/public/demo_example_category_view.html`, and add the code:

   ```html
   <xf:title>{$category.title}</xf:title>

   <div class="block">
       <div class="block-container">
           <div class="block-body block-row">
               {{ phrase('demo_example_items_in_category:') }} {$category.item_count|number}
           </div>
       </div>
   </div>
   ```

   The label is a phrase, so that it can be translated. You [add the phrase](./add-a-phrase.md) separately, without the colon: XenForo adds that itself.

In development mode, XenForo checks the file each time it renders the template, and loads your changes. You don't need to import it.

### Create the template in the admin control panel

1. Go to **Appearance > Styles & templates > Templates**, then select **Add template**.
2. In the **Style:** menu at the top of the form, choose **Master style**. The master style holds the originals, and an add-on is released with templates from there only.
3. Next to **Type:**, choose the type. You can't change it later.
4. Enter the **Template name** and the code.
5. In **Add-on**, select your add-on.
6. Select **Save and exit**. XenForo writes the same file as the command does.

### Render the template from a controller

Return a view reply from the controller action. The arguments are a view class, the template name and the data. This example loads a category, one of the add-on's own entities, and passes it to the template:

```php
public function actionView(\XF\Mvc\ParameterBag $params)
{
    $category = $this->assertRecordExists('Demo\Example:Category', $params->category_id);

    return $this->view('Demo\Example:Category\View', 'demo_example_category_view', [
        'category' => $category,
    ]);
}
```

Each key in the array becomes a variable in the template, such as `$category`. Leave the type out of the name: a public controller uses the public template, and an admin controller the admin one. The [view class](../../concepts/architecture/renderers-and-views.md) doesn't have to exist.

### Render the template to a string in PHP

For a page, return a view reply, as above. XenForo then adds the board's header and footer, and can also answer an AJAX request. When your code needs the HTML itself, such as in a content type handler, call `renderTemplate()`:

```php
$html = \XF::app()->templater()->renderTemplate('public:demo_example_category_info', [
    'category' => $category,
]);
```

- The type before the name is required here.
- `$xf` is empty until XenForo starts to render a page or an email. In a job, a command or a controller action, pass the template everything it needs.
- The result is HTML. If you pass it to another template, print it with `{$html|raw}`, or it's escaped.

For an email template, see [Send an email](../alerts-and-email/send-an-email.md).

### Include the template in another template

```html
<xf:include template="demo_example_category_info" />
```

XenForo looks for an included template of the same type, unless you put another type before the name, as in `public:demo_example_category_info`. It can use every variable of the template that includes it. To give it another one, put `<xf:set>` inside the tag:

```html
<xf:include template="demo_example_category_info">
    <xf:set var="$showDescription" value="{{ true }}" />
</xf:include>
```

## Check that it worked

Check the syntax of all your add-on's templates:

```bash
php cmd.php xf-dev:lint-templates --addon=Demo/Example
```

The output ends with a line such as `Done. 1 template(s) linted successfully. (0.02s)`. If there are mistakes, it lists each template with its error.

Then open a page that uses the template. If the name is wrong, XenForo shows nothing in its place and adds "Template public:demo_example_category_view is unknown", with the name you used, to the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md).

## Undo the change

1. Remove the code that renders or includes the template.
2. Go to **Appearance > Styles & templates > Templates**, choose **Master style** in the **Style:** menu, and select the template.
3. Select **Delete**, then confirm. XenForo deletes the file too, so get it from version control if you want it back.

Deleting only the file leaves the template in the database.

## Related

- [Add a public page](../controllers-and-routes/add-a-public-page.md): the controller and route that lead to a template
- [Template functions, filters and tags](../../../manual/reference/templates/index.md)
- [Outdated templates and phrases](../../../manual/concepts/styles-and-languages/outdated-templates-and-phrases.md): what administrators see when you change a template they've customized
- [Import and export development output](../development-tools/import-and-export-development-output.md)
