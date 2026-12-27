---
title: Change how BB code is parsed or rendered
description: Change BB code rules, renderers or processor actions from code event listeners, for example to add a tag to one renderer.
type: how-to
covers:
  - extension-point:XF:bb-code-parsing-rendering
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo decides which [BB code](../../../manual/concepts/content/bb-code.md) tags are valid, turns them into output, and processes messages before saving them. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, you can change each part from a [code event](../../concepts/architecture/code-events.md) listener. Do this to change a built-in tag, limit a tag to one kind of content or one kind of output, or change messages as they're saved. To add a tag that works everywhere, [ship a custom BB code](./add-a-bb-code.md) instead.

## Before you start

- If you try the processor action on a board whose messages matter, [back up the board](../../../manual/installing/back-up-and-move/back-up.md) first, because it changes saved messages.
- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`, and their classes go under `src/addons/Demo/Example`, in folders that [match their namespaces](../../concepts/architecture/class-names.md#full-names-and-files).
- Know how to [listen to a code event](../extending/listen-to-a-code-event.md).
- Run the commands on this page in the board's root directory, where `cmd.php` is.

## Steps

The first two sections work together: a tag needs a rule to be recognized and a renderer entry to be shown. The third is a separate task.

### Change which tags are valid

A rule set lists the valid tags for one context, usually a [content type](../../../manual/concepts/content/content-types.md) such as `post`. This example makes an `[ASIDE]` tag valid in posts only.

1. Add a listener for `bb_code_rules`. The hint is the context:

   ```bash
   php cmd.php xf-make:listener Demo/Example:bb_code_rules --hint=post
   ```

2. Fill in the method in your `Listener` class:

   ```php
   public static function bbCodeRules(\XF\BbCode\RuleSet $ruleSet, $context, $subContext)
   {
       $ruleSet->addTag('aside', ['hasOption' => false]);
   }
   ```

To change a built-in tag, use `$ruleSet->modifyTag('<tag>', [...])`, which changes only the settings you pass. `$ruleSet->removeTag('<tag>')` makes XenForo show the tag as text. Tag names are lowercase.

Some contexts have a second part, `$subContext`. For example, a signature has the context `user` and the subcontext `signature`. The hint matches only the first part, so check `$subContext` in your method. The rich text editor has its own context, `editor`.

These are the most useful settings:

| Setting | Effect |
| --- | --- |
| `hasOption` | `true`: the tag needs an option, as in `[SIZE=5]`. `false`: it can't have one. Leave it out to allow both. |
| `optionMatch` | A regular expression that the option must match |
| `plain` | `true`: BB code inside the tag isn't parsed |
| `stopSmilies` | `true`: smilies inside the tag stay as text |
| `stopAutoLink` | `true`: addresses inside the tag aren't turned into links |
| `validParents` | An array of the tags that this tag must be directly inside |

### Change how a tag is rendered

A renderer turns the parsed tags into one kind of output:

| Renderer type | Used for |
| --- | --- |
| `html` | Pages on the board |
| `editorHtml` | A message loaded into the rich text editor |
| `emailHtml` | Emails |
| `simpleHtml` | Basic HTML, for example to check that a message isn't empty |
| `apiHtml` | The REST API and webhooks |
| `bbCodeClean` | BB code again, for example for excerpts. It returns each tag as written, so tag settings have no effect. |

1. Add a listener for `bb_code_renderer`. The hint is the renderer type:

   ```bash
   php cmd.php xf-make:listener Demo/Example:bb_code_renderer --hint=html
   ```

2. Fill in the method:

   ```php
   public static function bbCodeRenderer(\XF\BbCode\Renderer\AbstractRenderer $renderer, $type)
   {
       $renderer->addTag('aside', [
           'replace' => ['<aside>', '</aside>'],
           'trimAfter' => 1,
       ]);
   }
   ```

`[ASIDE]` now works on the board's pages. A valid tag that a renderer has no entry for is shown as text, so emails show `[ASIDE]` until you add a listener with the hint `emailHtml` too.

`modifyTag()` and `removeTag()` work here as well. These are the settings:

| Setting | Effect |
| --- | --- |
| `replace` | An array of the HTML before and after the content, where `%s` stands for the option and `%%` for a percent sign. Or a string with `{text}` and `{option}`. |
| `callback` | A method that returns the HTML, used in place of `replace` if both are set. An array such as `[Aside::class, 'renderTag']` is a static method with the [same parameters as a custom BB code's callback](./add-a-bb-code.md#with-a-php-callback). A string is a method of the renderer. |
| `trimAfter` | How many line breaks after the tag to remove |
| `stopBreakConversion` | `true`: line breaks inside the tag don't become `<br />` |
| `keepEmpty` | `true`: `replace` applies even when the tag is empty |

To add a renderer type of your own, listen to `bb_code_renderer_map` and add its class: `$rendererMap['demoHtml'] = 'Demo\Example:DemoHtml'` stands for `Demo\Example\BbCode\Renderer\DemoHtml`. Extend an existing renderer such as `XF\BbCode\Renderer\Html`, then use yours with `\XF::app()->bbCode()->render($message, 'demoHtml', 'post', $post)`.

### Process messages as they're saved

A processor action reads or changes a message's BB code. XenForo's own actions add links and find mentions, for example. This one turns headings into bold text.

1. Create the action. A class that changes the message implements `FiltererInterface`. One that only reads it implements `AnalyzerInterface`.

   ```php
   <?php

   namespace Demo\Example\BbCode\ProcessorAction;

   use XF\BbCode\Processor;
   use XF\BbCode\ProcessorAction\FiltererHooks;
   use XF\BbCode\ProcessorAction\FiltererInterface;

   class HeadingToBold implements FiltererInterface
   {
       public function addFiltererHooks(FiltererHooks $hooks)
       {
           $hooks->addTagHook('heading', 'filterHeading');
       }

       public function filterHeading(array $tag, array $options, Processor $processor)
       {
           return '[B]' . $processor->renderSubTree($tag['children'], $options) . '[/B]';
       }
   }
   ```

   Return a string to replace the tag, `false` to remove the tag but keep its content, or `null` to leave it alone. `addStringHook()` filters the text between tags, and its method must always return the text, changed or not.

2. Listen to `bb_code_processor_action_map`, which has no hint, and give the action a name:

   ```php
   public static function bbCodeProcessorActionMap(array &$processorActionMap)
   {
       $processorActionMap['demoHeading'] = 'Demo\Example:HeadingToBold';
   }
   ```

3. Run the action. Being in the map isn't enough: the code that saves a message chooses which actions to use. For posts, profile posts, direct messages and most other messages, that's `XF\Service\Message\PreparerService`, so [extend the class](../extending/extend-a-class.md).

   :::danger
   XenForo saves the changed message, not what the member wrote. Removing your add-on later doesn't bring the original text back.
   :::

   Create the extension, then add the action in it:

   ```bash
   php cmd.php xf-make:extension Demo/Example:XF/Service/Message/PreparerService
   ```

   ```php
   <?php

   namespace Demo\Example\XF\Service\Message;

   class PreparerService extends XFCP_PreparerService
   {
       protected function getBbCodeProcessor()
       {
           $processor = parent::getBbCodeProcessor();
           $processor->addProcessorAction(
               'demoHeading',
               $this->app->bbCode()->processorAction('demoHeading')
           );

           return $processor;
       }
   }
   ```

To replace one of XenForo's actions, change its entry in the map, such as `$processorActionMap['autolink']`. That needs no class extension, because XenForo already uses the name.

## Check that it worked

Write a post that contains `[ASIDE]Hello[/ASIDE]` and select **Preview**: the tags are gone, and the page's HTML has an `<aside>` element. In a profile post, the same text shows its tags.

For the processor action, post a message with a heading, then edit it. The editor shows bold text in place of the heading. Messages that were saved before don't change until someone edits them.

## Undo the change

Delete the listeners at **Development > Execution manipulation > Code event listeners** and the class extension at **Development > Execution manipulation > Class extensions**, then delete the classes. Old messages show their tags by XenForo's own rules again, except for text that a processor action already changed.

## Related

- [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md): how a message is parsed
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of each event
- [Ship a custom BB code](./add-a-bb-code.md)
