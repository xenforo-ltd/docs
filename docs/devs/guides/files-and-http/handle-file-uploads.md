---
title: Handle file uploads
description: Accept uploaded files in a controller, validate them and store them through the abstracted file system.
type: how-to
covers:
  - extension-point:XF:file-uploads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

As an add-on developer, handle an upload yourself when a form takes a file for one purpose, such as a cover image for a category. You check the file in a controller, then store it through [the abstracted file system](../../concepts/data/file-system.md). For files that members add to a message, [add an attachment handler](../content/allow-attachments.md) instead, which gives you the upload button, limits and storage.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [a control panel page](../controllers-and-routes/add-a-control-panel-page.md) that edits it. The examples add a cover image to `Demo\Example:Category`, whose admin route is `demo-categories`.

## Steps

### Prepare the entity

1. Add a column that records when the cover was uploaded, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_category', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('cover_date', 'int')->setDefault(0);
   });
   ```

2. Add the column to the [entity's](../../concepts/data/entities-finders-repositories.md) `getStructure()` method:

   ```php
   $structure->columns['cover_date'] = ['type' => self::UINT, 'default' => 0];
   ```

3. Add methods for the file's path and URL, and delete the file with the category:

   ```php
   public function getAbstractedCoverPath(): string
   {
       return sprintf(
           'data://demo_example/covers/%d/%d.jpg',
           floor($this->category_id / 1000),
           $this->category_id
       );
   }

   public function getCoverUrl(bool $canonical = false): ?string
   {
       if (!$this->cover_date)
       {
           return null;
       }

       $path = sprintf(
           'demo_example/covers/%d/%d.jpg?%d',
           floor($this->category_id / 1000),
           $this->category_id,
           $this->cover_date
       );
       return $this->app()->applyExternalDataUrl($path, $canonical);
   }

   protected function _postDelete()
   {
       if ($this->cover_date)
       {
           \XF\Util\File::deleteFromAbstractedPath($this->getAbstractedCoverPath());
       }
   }
   ```

The date in the URL makes browsers load a new cover instead of a cached one. The name always ends in `.jpg`, whatever the type of image, as XenForo's own avatars do. Browsers still show it correctly.

### Add the form

In the admin template where administrators edit a category, add a form with `upload="true"` and an upload field:

```html
<xf:form action="{{ link('demo-categories/cover', $category) }}" upload="true" ajax="true" class="block">
    <div class="block-container">
        <div class="block-body">
            <xf:uploadrow name="cover" accept=".gif,.jpeg,.jpg,.png,.webp"
                label="{{ phrase('demo_example_cover_image') }}" />
        </div>
        <xf:submitrow icon="save" />
    </div>
</xf:form>
```

[Add the phrase](../templates/add-a-phrase.md) `demo_example_cover_image` for the field's label. The `accept` attribute only filters the file picker. The controller has to check the file.

### Check and store the file

Add an action to your admin controller, `Demo\Example\Admin\Controller\CategoryController`. The file needs `use` statements for `Demo\Example\Entity\Category` and `XF\Mvc\ParameterBag`:

```php
public function actionCover(ParameterBag $params)
{
    $this->assertPostOnly();

    $category = $this->assertRecordExists(Category::class, $params->category_id);

    $upload = $this->request->getFile('cover', false, false);
    if (!$upload)
    {
        return $this->error(\XF::phrase('uploaded_file_failed_not_found'));
    }

    $upload->requireImage();
    $upload->setMaxFileSize(2 * 1024 * 1024);
    $upload->setMaxImageDimensions(1200, 400);

    if (!$upload->isValid($errors))
    {
        return $this->error($errors);
    }

    \XF\Util\File::copyFileToAbstractedPath(
        $upload->getTempFile(),
        $category->getAbstractedCoverPath()
    );

    $category->cover_date = \XF::$time;
    $category->save();

    return $this->redirect($this->buildLink('demo-categories'));
}
```

The third argument of `getFile()` keeps failed uploads, so that `isValid()` can say what went wrong, such as a file over the server's limit. For a field that takes several files, name it `covers[]` and call `getFile('covers', true, false)`, which returns an array.

`isValid()` also prepares images. It scales a large image down to the maximum dimensions, turns photos the right way up, and converts to WebP if the board's **Image optimization** option says so.

For files that aren't images, call `setAllowedExtensions(['pdf', 'txt'])` instead of `requireImage()`. XenForo then checks the extension and the size, but not what's in the file.

:::warning
Anyone can open a file in `data://` by its URL. Never build a path there from the uploaded file's name, and never allow extensions that the web server could run, such as `php`.
:::

### Keep private files private

If only some members may see a file, store it under `internal-data://` and send it from a controller action, after a permission check:

```php
$this->setResponseType('raw');

return $this->view('Demo\Example:Category\File', '', ['category' => $category]);
```

Then create the [view class](../../concepts/architecture/renderers-and-views.md), here `Demo\Example\Pub\View\Category\File`. This example assumes that you saved the original name and size in columns, and that the entity's `getAbstractedFilePath()` method returns the file's `internal-data://` path:

```php
class File extends \XF\Mvc\View
{
    public function renderRaw()
    {
        $category = $this->params['category'];

        $this->response->setAttachmentFileParams($category->file_name);

        $resource = \XF::fs()->readStream($category->getAbstractedFilePath());
        return $this->response->responseStream($resource, $category->file_size);
    }
}
```

### Remove the files on uninstall

Add an uninstall step to your Setup class:

```php
public function uninstallStep2()
{
    \XF\Util\File::deleteAbstractedDirectory('data://demo_example');
}
```

If you stored files under `internal-data://`, delete that folder in the same step, with `\XF\Util\File::deleteAbstractedDirectory('internal-data://demo_example')`.

## Check that it worked

1. Upload an image, and show it in a template with `<img src="{$category.getCoverUrl()}" alt="" />`. The image appears.
2. Upload a text file renamed to end in `.jpg`. XenForo refuses it.

## Related

- [Resize and manipulate images](./resize-images.md): make a thumbnail of the upload
- [Make outbound HTTP requests](./make-http-requests.md): fetch a file from a URL instead
- [Make an add-on work on XenForo Cloud](../add-ons/support-xenforo-cloud.md): why files go through the abstracted file system
- [Image and upload settings in config.php](../../../manual/installing/config/images-and-uploads.md)
