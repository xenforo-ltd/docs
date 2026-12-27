---
title: Add a control panel page
description: Write an admin controller that checks an admin permission, then add its route and its entry in the admin control panel's navigation.
type: how-to
covers:
  - extension-point:XF:admin-controller
  - acp-navigation:XF:adminNavigation
  - route:XF:admin:admin-navigation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

To let administrators manage your add-on's data, add a page to the admin control panel: an admin controller, an admin [route](../../concepts/architecture/routing.md), a template and a navigation entry. This guide is for add-on developers. The example lists the add-on's categories. For settings, you don't need a page: [add options](../options-and-permissions/add-an-option.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- [Create an entity](../data/create-an-entity.md) for the data to show. The examples use `Demo\Example:Category`, with the columns `category_id` and `title`.
- Choose the [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) that the page requires. The examples use `demoExample`: see [Add an admin permission](../options-and-permissions/add-an-admin-permission.md).

## Steps

### Write the controller

Create `src/addons/Demo/Example/Admin/Controller/CategoryController.php`:

```php
<?php

namespace Demo\Example\Admin\Controller;

use Demo\Example\Entity\Category;
use XF\Admin\Controller\AbstractController;
use XF\Mvc\ParameterBag;

class CategoryController extends AbstractController
{
    protected function preDispatchController($action, ParameterBag $params)
    {
        $this->assertAdminPermission('demoExample');
    }

    public function actionIndex()
    {
        $viewParams = [
            'categories' => $this->finder(Category::class)->order('title')->fetch(),
        ];
        return $this->view('Demo\Example:Category\Listing', 'demo_example_category_list', $viewParams);
    }
}
```

`preDispatchController()` runs before every action. XenForo already refuses anyone who isn't logged in to the admin control panel, but without this check, every administrator could open the page.

### Add the route

1. Go to **Development > Navigation > Routes**.
2. Select **Add route...**, then **Admin**.
3. In **Route prefix**, enter `demo-categories`. A public route can have the same prefix.
4. In **Route format**, enter `:int<category_id,title>/`. The list doesn't need it, but pages for one category do.
5. In **Section context**, enter `demoExample`, the ID of the navigation entry you add below.
6. In **Controller**, enter `Demo\Example\Admin\Controller\CategoryController`.
7. In **Add-on**, select your add-on, then select **Save**.

Or run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:route Demo/Example:demo-categories --type=admin --format=':int<category_id,title>/' --context=demoExample --controller=CategoryController --no-controller
```

### Add the template

[Add a template](../templates/add-a-template.md) of the type `admin`, named `demo_example_category_list`:

```html
<xf:title>{{ phrase('demo_example_categories') }}</xf:title>

<div class="block">
    <div class="block-container">
        <div class="block-body">
            <xf:datalist>
                <xf:foreach loop="$categories" value="$category">
                    <xf:datarow label="{$category.title}" />
                </xf:foreach>
            </xf:datalist>
        </div>
    </div>
</div>
```

Then [add the phrase](../templates/add-a-phrase.md) `demo_example_categories`.

### Add the navigation entry

1. Go to **Development > Navigation > Admin navigation**, then select **Add navigation**.
2. In **Admin navigation ID**, enter `demoExample`. The page's route has the same ID in **Section context**, which is how XenForo opens the right section and builds the breadcrumbs.
3. Enter a **Title**, such as "Example categories".
4. In **Link**, enter `demo-categories`.
5. In **Parent navigation entry**, choose the section that suits your page, such as **Content**. For a section of your own, leave it blank. Directly under a top-level section, an entry that has entries under it is only a heading, and can't be selected as a link.
6. Enter a **Display order**. Lower numbers come first.
7. In **Required admin permission**, select your permission. This hides the entry from administrators who don't have it, but doesn't protect the page.
8. In **Add-on**, select your add-on, then select **Save**.

Or use the command line, with the parent's ID. The list of entries shows each one's ID, except those of the top-level sections. The ID of **Content** is `content`.

```bash
php cmd.php xf-make:admin-navigation Demo/Example:demoExample --title="Example categories" --parent=content --link=demo-categories --order=1000 --permission=demoExample
```

## Check that it worked

1. Reload the admin control panel. Your entry is in the section you chose.
2. Select it. The list appears, and the entry stays selected.
3. Log in as an administrator who doesn't have the permission. The entry is missing, and opening `admin.php?demo-categories/` shows an error.

## Undo the change

Give any entries under yours another parent.

:::danger
Deleting a navigation entry also deletes every entry under it, including those of other add-ons.
:::

Then select the entry in **Development > Navigation > Admin navigation**, select **Delete** and confirm. Delete the route in **Development > Navigation > Routes**.

## Related

- [Save a form from a controller](./save-a-form.md)
- [Create or use a controller plugin](./use-a-controller-plugin.md): add a delete button to the list
- [Add a public page](./add-a-public-page.md): how actions and route formats work
- [Security in add-ons](../../concepts/architecture/security.md)
- [Development pages in the admin control panel](../../reference/admin-control-panel-pages.md)
- [`xf-make` commands](../../reference/commands/xf-make.md)
