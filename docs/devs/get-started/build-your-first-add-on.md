---
title: Build your first add-on
description: Make a small add-on that lists featured threads on its own page, and meet the main parts of XenForo's code on the way.
type: tutorial
covers: []
replaces:
  - /devs/lets-build-an-add-on
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

In this tutorial you build **Demo - Portal**, an [add-on](../../manual/concepts/board/add-ons.md) with a page that lists featured [threads](../../manual/concepts/content/threads-and-posts.md). [Moderators](../../manual/moderating/concepts/moderators.md) choose the threads from the menu on each thread. It's for PHP developers who haven't written code for XenForo before.

On the way you create a database table, an [entity](../concepts/data/entities-finders-repositories.md), a page, a [permission](../concepts/systems/permissions.md), two [class extensions](../concepts/architecture/class-extensions.md) and a [template modification](../../manual/concepts/styles-and-languages/template-modifications.md). Most add-ons are made of these parts. XenForo has its own way to [feature a thread](../../manual/moderating/threads/feature-a-thread.md), so use this add-on to learn from, not on a live board.

## Before you start

- [Set up a development environment](./set-up-a-development-environment.md), and [turn on development mode](./turn-on-development-mode.md).
- [Log in to the admin control panel](../../manual/running/system/admin-control-panel/log-in.md) with your administrator account.
- Post a thread in any forum, so that you have something to feature.
- Open a terminal in the board's root directory, where `cmd.php` is. Run every command in this tutorial there. If you use the XenForo CLI, type `xf` in place of `php cmd.php`. On Windows, use [WSL or Git Bash](./set-up-a-development-environment.md#run-commands-on-windows), because some commands use Bash's quotes and line breaks.

## Create the add-on

Run this command:

```bash
php cmd.php xf-addon:create
```

Answer its questions:

| Question | Answer |
| --- | --- |
| Enter an ID for this add-on | `Demo/Portal` |
| Enter a title | `Demo - Portal` |
| Enter a version ID | `1000010` |
| Does this add-on supersede a XenForo 1 add-on? | `n` |
| Does your add-on need a Setup file? | `y` |
| Does your Setup need to support running multiple steps? | `y` |

The add-on ID has two parts: a name for you or your company, and a name for the add-on. XenForo works out the version name, 1.0.0 Alpha, from the version ID.

The command creates the directory `src/addons/Demo/Portal` with two files:

- `addon.json` has the add-on's title, version and [other details](../guides/add-ons/addon-json.md).
- `Setup.php` has the code that runs when someone installs, upgrades or uninstalls the add-on.

In the admin control panel, go to **Add-ons > Add-ons**. **Demo - Portal** is in the list, already installed.

## Create the database table

The add-on needs to remember which threads are featured. Replace the contents of `src/addons/Demo/Portal/Setup.php` with this:

```php
<?php

namespace Demo\Portal;

use XF\AddOn\AbstractSetup;
use XF\AddOn\StepRunnerInstallTrait;
use XF\AddOn\StepRunnerUninstallTrait;
use XF\AddOn\StepRunnerUpgradeTrait;
use XF\Db\Schema\Create;

class Setup extends AbstractSetup
{
    use StepRunnerInstallTrait;
    use StepRunnerUpgradeTrait;
    use StepRunnerUninstallTrait;

    public function installStep1(): void
    {
        $this->schemaManager()->createTable('demo_portal_featured_thread', function (Create $table)
        {
            $table->addColumn('thread_id', 'int');
            $table->addColumn('feature_date', 'int');
            $table->addPrimaryKey('thread_id');
        });
    }

    public function uninstallStep1(): void
    {
        $this->schemaManager()->dropTable('demo_portal_featured_thread');
    }
}
```

XenForo runs the `installStep` methods in order when someone installs the add-on, and the `uninstallStep` methods when they uninstall it. Your add-on is already installed on this board, so run the step yourself:

```bash
php cmd.php xf-addon:install-step Demo/Portal 1
```

The output is `Running Setup class method installStep1()... done.` The table now exists. To learn more, see [Write a Setup class](../guides/add-ons/write-a-setup-class.md).

## Describe the data

XenForo code rarely uses SQL. An [entity](../concepts/data/entities-finders-repositories.md) is a class for one kind of record, and each object is one row of its table.

Create `src/addons/Demo/Portal/Entity/FeaturedThread.php`:

```php
<?php

namespace Demo\Portal\Entity;

use XF\Mvc\Entity\Entity;
use XF\Mvc\Entity\Structure;

class FeaturedThread extends Entity
{
    public static function getStructure(Structure $structure): Structure
    {
        $structure->table = 'demo_portal_featured_thread';
        $structure->shortName = 'Demo\Portal:FeaturedThread';
        $structure->primaryKey = 'thread_id';
        $structure->columns = [
            'thread_id' => ['type' => self::UINT, 'required' => true],
            'feature_date' => ['type' => self::UINT, 'default' => \XF::$time],
        ];
        $structure->relations = [
            'Thread' => [
                'entity' => 'XF:Thread',
                'type' => self::TO_ONE,
                'conditions' => 'thread_id',
                'primary' => true,
            ],
        ];

        return $structure;
    }
}
```

The columns match the table. The `Thread` relation connects each record to XenForo's own thread entity, so `$featuredThread->Thread` is the thread itself.

Next, add a repository, which is a class for the queries that an add-on makes. Create `src/addons/Demo/Portal/Repository/FeaturedThreadRepository.php`:

```php
<?php

namespace Demo\Portal\Repository;

use Demo\Portal\Entity\FeaturedThread;
use XF\Mvc\Entity\Finder;
use XF\Mvc\Entity\Repository;

class FeaturedThreadRepository extends Repository
{
    public function findFeaturedThreadsForPortal(): Finder
    {
        $visitor = \XF::visitor();

        return $this->finder(FeaturedThread::class)
            ->with('Thread', true)
            ->with('Thread.fullForum')
            ->with('Thread.Forum.Node.Permissions|' . $visitor->permission_combination_id)
            ->where('Thread.discussion_state', 'visible')
            ->order('feature_date', 'DESC');
    }
}
```

A finder builds a query. Here, `with()` loads each thread, its forum and the visitor's permissions in the same query, and `where()` leaves out deleted threads and those waiting for approval.

Check the entity with this command, which also adds comments to the class that help your editor complete its property names:

```bash
php cmd.php xf-dev:entity-class-properties Demo/Portal
```

The output includes `Written out class properties for entity Demo\Portal:FeaturedThread`.

## Add the portal page

A page needs four things: a controller (the class that handles the request), a route that gives it an address, a template for its HTML, and phrases for its text.

1. Create the controller, `src/addons/Demo/Portal/Pub/Controller/PortalController.php`:

   ```php
   <?php

   namespace Demo\Portal\Pub\Controller;

   use Demo\Portal\Repository\FeaturedThreadRepository;
   use XF\Mvc\Reply\AbstractReply;
   use XF\Pub\Controller\AbstractController;

   class PortalController extends AbstractController
   {
       public function actionIndex(): AbstractReply
       {
           $featuredThreads = $this->repository(FeaturedThreadRepository::class)
               ->findFeaturedThreadsForPortal()
               ->limit(50)
               ->fetch();

           $threads = $featuredThreads
               ->pluckNamed('Thread', 'thread_id')
               ->filterViewable()
               ->slice(0, 10);

           return $this->view('Demo\Portal:Portal\Index', 'demo_portal_index', [
               'threads' => $threads,
           ]);
       }
   }
   ```

   `filterViewable()` removes threads that the visitor isn't allowed to see. Always do this when you list content. The controller fetches 50 threads and shows the first 10 that remain.

2. Create the [route](../concepts/architecture/routing.md), which connects the address `portal/` to the controller:

   ```bash
   php cmd.php xf-make:route Demo/Portal:portal --controller=PortalController --context=demoPortal --no-controller
   ```

   `--no-controller` tells the command that you've written the controller yourself.

3. Add the tab to the board's navigation:

   ```bash
   php cmd.php xf-make:navigation Demo/Portal:demoPortal --title="Portal" --link="{{ link('portal') }}" --order=250
   ```

   The route's context and the navigation ID are both `demoPortal`, so XenForo highlights the tab when you're on the page.

4. Create the [phrases](../concepts/systems/phrases.md). XenForo keeps text out of code and templates so that it can be translated:

   ```bash
   php cmd.php xf-make:phrase Demo/Portal:demo_portal_portal --text="Portal"
   php cmd.php xf-make:phrase Demo/Portal:demo_portal_no_threads --text="No threads have been featured yet."
   php cmd.php xf-make:phrase Demo/Portal:demo_portal_feature --text="Feature on portal"
   php cmd.php xf-make:phrase Demo/Portal:demo_portal_unfeature --text="Remove from portal"
   ```

5. Create an empty [template](../concepts/systems/templates.md):

   ```bash
   php cmd.php xf-make:template Demo/Portal:public:demo_portal_index
   ```

6. Development mode also saves each template as a file. Open `src/addons/Demo/Portal/_output/templates/public/demo_portal_index.html`, and add this:

   ```html
   <xf:title>{{ phrase('demo_portal_portal') }}</xf:title>

   <xf:if is="$threads is not empty">
     <div class="block">
       <div class="block-container">
         <div class="block-body">
           <div class="structItemContainer">
             <xf:foreach loop="$threads" value="$thread">
               <xf:macro
                 id="thread_list_macros::item"
                 arg-thread="{$thread}"
                 arg-allowInlineMod="{{ false }}"
               />
             </xf:foreach>
           </div>
         </div>
       </div>
     </div>
   <xf:else />
     <div class="blockMessage">{{ phrase('demo_portal_no_threads') }}</div>
   </xf:if>
   ```

   A macro is a named block of template code, and this one is XenForo's own. It draws a thread as it appears in a forum, so your page matches the rest of the board. For the tags, see [Template syntax](../../manual/concepts/styles-and-languages/template-syntax.md).

Open the board in your browser. There's a **Portal** tab in the navigation. Select it, and the page says "No threads have been featured yet."

## Add a permission

Not everyone should be able to feature threads. Create a [permission](../concepts/systems/permissions.md):

```bash
php cmd.php xf-make:permission Demo/Portal:forum demoPortalFeature --title="Feature threads on the portal" --interface-group=forumModeratorPermissions --order=500
```

The permission is in the `forum` group, so administrators can set it for each forum. Nobody has it yet. Give it to yourself:

1. In the admin control panel, go to **Groups & permissions > Permissions > User group permissions**.
2. Select **Administrative**, the [user group](../../manual/concepts/groups-and-permissions/user-groups.md) for administrators.
3. Open **Forum moderator permissions**, and set **Feature threads on the portal** to **Yes**.
4. Select **Save**.

Open **Administrative** again. The permission is still set to **Yes**.

## Feature a thread

Your add-on now has to change XenForo's own thread page. It does this with [class extensions](../concepts/architecture/class-extensions.md) and a template modification, so XenForo's files stay as they are.

### Extend the thread entity

Run this command:

```bash
php cmd.php xf-make:extension Demo/Portal:XF/Entity/Thread
```

It creates a class in your add-on and tells XenForo to add it to the thread entity. Replace the contents of the new file, `src/addons/Demo/Portal/XF/Entity/Thread.php`:

```php
<?php

namespace Demo\Portal\XF\Entity;

use XF\Mvc\Entity\Structure;

class Thread extends XFCP_Thread
{
    public function canFeatureOnDemoPortal(): bool
    {
        $visitor = \XF::visitor();

        return $visitor->user_id
            && $this->discussion_state == 'visible'
            && $visitor->hasNodePermission($this->node_id, 'demoPortalFeature');
    }

    public static function getStructure(Structure $structure)
    {
        $structure = parent::getStructure($structure);

        $structure->relations['DemoPortalFeature'] = [
            'entity' => 'Demo\Portal:FeaturedThread',
            'type' => self::TO_ONE,
            'conditions' => 'thread_id',
            'primary' => true,
            'cascadeDelete' => true,
        ];

        return $structure;
    }
}
```

`XFCP_Thread` stands for the class you're extending, whichever other add-ons extend it too. Always call the parent method, as `getStructure()` does here, so that XenForo's code and other add-ons' code still runs.

The new relation finds the thread's record in your table. With `cascadeDelete`, permanently deleting a thread deletes that record too.

### Extend the thread controller

```bash
php cmd.php xf-make:extension Demo/Portal:XF/Pub/Controller/ThreadController
```

Replace the contents of `src/addons/Demo/Portal/XF/Pub/Controller/ThreadController.php`:

```php
<?php

namespace Demo\Portal\XF\Pub\Controller;

use XF\Mvc\ParameterBag;
use XF\Mvc\Reply\AbstractReply;

class ThreadController extends XFCP_ThreadController
{
    public function actionDemoPortalFeature(ParameterBag $params): AbstractReply
    {
        $this->assertPostOnly();

        $thread = $this->assertViewableThread($params->thread_id);
        if (!$thread->canFeatureOnDemoPortal())
        {
            return $this->noPermission();
        }

        $feature = $thread->getRelationOrDefault('DemoPortalFeature', false);

        if ($feature->exists())
        {
            $feature->delete();
            $text = \XF::phrase('demo_portal_feature');
        }
        else
        {
            $feature->save();
            $text = \XF::phrase('demo_portal_unfeature');
        }

        $reply = $this->redirect($this->getDynamicRedirect());
        $reply->setJsonParams(['text' => $text]);

        return $reply;
    }
}
```

The method's name gives the action its address: `actionDemoPortalFeature` runs for `threads/<thread>/demo-portal-feature`. Before it changes anything, it checks three things: that the request is a POST, that the visitor can see the thread, and that they have the permission. Check permissions in the controller even when the page hides the link, because anyone can send the request.

### Add the link to the thread page

1. Create a template for the link:

   ```bash
   php cmd.php xf-make:template Demo/Portal:public:demo_portal_thread_link
   ```

2. Add this to `src/addons/Demo/Portal/_output/templates/public/demo_portal_thread_link.html`:

   ```html
   <xf:if is="$thread.canFeatureOnDemoPortal()">
     <a
       href="{{ link('threads/demo-portal-feature', $thread) }}"
       class="menu-linkRow"
       data-xf-click="switch"
       data-menu-closer="true"
     >
       {{ $thread.DemoPortalFeature ? phrase('demo_portal_unfeature') : phrase('demo_portal_feature') }}
     </a>
   </xf:if>
   ```

   `data-xf-click="switch"` makes XenForo's JavaScript send a POST request, then change the link's text to the one your controller returns.

3. Insert your template into XenForo's `thread_view` template with a [template modification](../guides/templates/modify-a-template.md):

   ```bash
   php cmd.php xf-make:template-modification Demo/Portal:demo_portal_thread_link \
     --type=public --template=thread_view \
     --description="Add the portal link to the thread menu" \
     --find='<!--[XF:thread_tools_menu:top]-->' \
     --replace='$0 <xf:include template="demo_portal_thread_link" />'
   ```

   XenForo's templates have marker comments like this one for add-ons to find. `$0` puts the marker back, so that other add-ons can find it too.

Open your thread, and select the **•••** button above the posts. Select **Feature on portal**, then open the **Portal** tab. Your thread is listed. If you select **Remove from portal** in the same menu, the thread disappears from the page.

## Build a release

To give the add-on to someone else, build a ZIP file:

```bash
php cmd.php xf-addon:build-release Demo/Portal
```

The output ends with `Release written successfully.` The file is `src/addons/Demo/Portal/_releases/Demo-Portal-1.0.0 Alpha.zip`. It contains your code, along with the routes, phrases, templates and other data you created. An administrator can [install it](../../manual/running/system/add-ons/install-an-add-on.md) on another board.

## Remove what you built

:::danger
Uninstalling the add-on permanently deletes its table and the list of featured threads. The threads themselves aren't affected.
:::

1. Uninstall the add-on, and confirm when the command asks:

   ```bash
   php cmd.php xf:addon-uninstall Demo/Portal
   ```

   This runs `uninstallStep1()`, and removes the route, phrases, templates, permission and the rest of the add-on's data. The **Portal** tab disappears.

2. Delete the directory `src/addons/Demo/Portal`. If you want to keep the code, copy it somewhere else first.

## Next steps

- [Add an option](../guides/options-and-permissions/add-an-option.md), so that administrators can choose how many threads the page lists.
- [Create a widget](../guides/widgets/create-a-widget.md) that shows featured threads on other pages.
- [Listen to a code event](../guides/extending/listen-to-a-code-event.md), the other way to run your code inside XenForo's.
- [Declare requirements](../guides/add-ons/declare-requirements.md), so that the add-on can't be installed on a version of XenForo it doesn't support.

## Related

- [Guides](../guides/index.md): the steps for everything else an add-on can do
- [Generate code with xf-make](../guides/development-tools/generate-code-with-xf-make.md): the commands this tutorial uses, and the rest of them
- [Add-on directory structure](../concepts/add-ons/add-on-structure.md): what each file in your add-on is for
