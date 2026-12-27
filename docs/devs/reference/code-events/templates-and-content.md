---
title: Template, BB code and content code events
description: Code events for templates, BB code, the editor, criteria, email, search, spam checks and other content services.
type: reference
covers:
  - code-event:XF:activity_summary_global_display_values
  - code-event:XF:activity_summary_instance_display_values
  - code-event:XF:bb_code_processor_action_map
  - code-event:XF:bb_code_renderer
  - code-event:XF:bb_code_renderer_map
  - code-event:XF:bb_code_rules
  - code-event:XF:code_languages
  - code-event:XF:criteria_page
  - code-event:XF:criteria_template_data
  - code-event:XF:criteria_user
  - code-event:XF:criteria_webhook
  - code-event:XF:editor_button_data
  - code-event:XF:editor_dialog
  - code-event:XF:icon_usage_analyzer_extra
  - code-event:XF:icon_usage_analyzer_steps
  - code-event:XF:inline_mod_actions
  - code-event:XF:mailer_setup
  - code-event:XF:mailer_transport_setup
  - code-event:XF:search_source_setup_22
  - code-event:XF:spam_content_providers
  - code-event:XF:spam_content_submitter
  - code-event:XF:spam_content_submitter_ham
  - code-event:XF:spam_user_providers
  - code-event:XF:spam_user_submitter
  - code-event:XF:string_data_lower_accents
  - code-event:XF:string_data_romanization
  - code-event:XF:string_data_upper_accents
  - code-event:XF:string_formatter_setup
  - code-event:XF:templater_extension_post_render
  - code-event:XF:templater_extension_pre_render
  - code-event:XF:templater_global_data
  - code-event:XF:templater_macro_post_render
  - code-event:XF:templater_macro_pre_render
  - code-event:XF:templater_setup
  - code-event:XF:templater_template_post_render
  - code-event:XF:templater_template_pre_render
  - code-event:XFMG:xfmg_embed_data_handler_prepare
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Add-on developers use a [code event](../../concepts/architecture/code-events.md) to run their own code at a set point in XenForo. In the admin control panel, the events are at **Development > Execution manipulation > Code events** when development mode is on. An argument with `&` before its name is passed by reference, so a listener can change it. The event hint is what a listener can be limited to.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `activity_summary_global_display_values`

Called before a set of activity summary emails are sent.

This can be used to set global display values to be displayed at the top of the activity summary email.

Global display values are useful for displaying stats that are relevant to all users, such as the number of users who have registered recently.

Example:

```php
public static function activitySummaryGlobalDisplayValues(array &$globalDisplayValues): void
{
	$globalDisplayValues[] = [
		'label' => 'some_phrase_title', // can be phrase title or phrase object
		'value' => 1000 // value to display
	];
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$globalDisplayValues` | `array` | an array containing global display values |

**Read more:** [Ship an activity summary section](../../guides/alerts-and-email/add-an-activity-summary-section.md)

## `activity_summary_instance_display_values`

Called before a specific activity summary email is sent to a user.

This can be used to set per-instance (per-user) display values to be set at the top of the activity summary email.

Instance specific display values are useful for displaying stats that are relevant to a specific user, such as their reaction score or alerts count.

Example:

```php
public static function activitySummaryInstanceDisplayValues(\XF\ActivitySummary\Instance &$instance): void
{
	$instance->addDisplayValue(
		'some_phrase_title', // can be phrase title or phrase object
		1000 // value to display
	);
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$instance` | `\XF\ActivitySummary\Instance` | the Instance object for the activity summary email we are about to send |

**Read more:** [Ship an activity summary section](../../guides/alerts-and-email/add-an-activity-summary-section.md)

## `bb_code_processor_action_map`

Called when the BB code processor action map is accessed.

| Argument | Type | Description |
| --- | --- | --- |
| `&$processorActionMap` | `array` | The current processor action map |

**Read more:** [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md), [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)

## `bb_code_renderer`

Called when a BB code renderer object is created.

**Event hint:** The type of renderer being created.

| Argument | Type | Description |
| --- | --- | --- |
| `$renderer` | `\XF\BbCode\Renderer\AbstractRenderer` | The renderer object being created |
| `$type` | `string` | A string representing the type of renderer that is being created (such as "html" or "editorHtml") |

**Read more:** [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md), [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)

## `bb_code_renderer_map`

Called when the BB code renderer map is accessed.

| Argument | Type | Description |
| --- | --- | --- |
| `&$rendererMap` | `array` | The current renderer map |

**Read more:** [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md), [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)

## `bb_code_rules`

Called when a BB code rule set object is created.

**Event hint:** The context for the rule set (not including the sub-context).

| Argument | Type | Description |
| --- | --- | --- |
| `$ruleSet` | `\XF\BbCode\RuleSet` | The ruleset object being created |
| `$context` | `string` | A string representing the context of the rule set, usually representing the content type |
| `$subContext` | `string\|null` | A string representing the sub-context of the rule set. This may not always be provided, but can represent a specific situation (such as "rss") |

**Read more:** [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md), [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)

## `code_languages`

Allows the modification of the list of supported code languages as defined in `XF\Data\CodeLanguage`. This allows you to modify the CodeMirror "mode" which is enabled when that language is selected in the code editor, whether it is "common" (so it appears at the top of the list) and which CodeMirror add-ons are enabled when that mode is selected.

| Argument | Type | Description |
| --- | --- | --- |
| `&$languages` | `array` | Array of languages which can be modified |

## `criteria_page`

Called while testing a page against various criteria in `\XF\Criteria\Page::isMatch()` for notices etc.

Example:

```php
public static function criteriaPage($rule, array $data, \XF\Entity\User $user, array $params, &$returnValue)
{
	switch ($rule)
	{
		case 'p_field':
		if ($params['p'] == $data['p_value'])
		{
			$returnValue = true;
		}
		break;
		
		case 'c_check':
		if ($params['c'] == $data['c'])
		{
			$returnValue = true;
		}
		break;
	}
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `$rule` | `string` | text identifying the criteria that should be checked |
| `$data` | `array` | data defining the conditions of the criteria |
| `$user` | `\XF\Entity\User` | user entity object to be used in the criteria checks |
| `$params` | `array` | container and template parameters to use in the criteria checks |
| `&$returnValue` | `bool` | the event code should set this to true if a criteria check succeeds |

**Read more:** [The criteria system](../../concepts/systems/criteria.md), [Add a user or page criterion](../../guides/widgets/add-a-criterion.md)

## `criteria_template_data`

Called before rendering the `helper_criteria` template to allow adding additional view params to the criteria form.

| Argument | Type | Description |
| --- | --- | --- |
| `&$templateData` | `array` | the array of data passed to the `helper_criteria_template` |
| `$criteria` | `\XF\Criteria\AbstractCriteria` | the criteria object rendering the `helper_criteria_template` |

**Read more:** [The criteria system](../../concepts/systems/criteria.md), [Add a user or page criterion](../../guides/widgets/add-a-criterion.md)

## `criteria_user`

Called while testing a user against user criteria in `\XF\Criteria\User::isMatch()` for trophies, notices etc.

Example:

```php
public static function criteriaUser($rule, array $data, \XF\Entity\User $user, &$returnValue)
{
	switch ($rule)
	{
		case 'foo_field':
		if ($user['foo_field'] == $data['foo'])
		{
			$returnValue = true;
		}
		break;
		
		case 'bar_field':
		if ($user['bar_field'] == $data['bar_value'])
		{
			$returnValue = true;
		}
		break;
	}
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `$rule` | `string` | text identifying the criteria that should be checked |
| `$data` | `array` | data defining the conditions of the criteria |
| `$user` | `\XF\Entity\User` | user entity object to be used in the criteria checks |
| `&$returnValue` | `bool` | the event code should set this to true if a criteria check matches |

**Read more:** [The criteria system](../../concepts/systems/criteria.md), [Add a user or page criterion](../../guides/widgets/add-a-criterion.md)

## `criteria_webhook`

Called while testing a webhook against additional criteria to see if it should be sent in extensions of `\XF\Webhook\Criteria\AbstractCriteria::isUnknownMatched()`.

Example:

```php
public static function criteriaWebhook(string $rule, array $criteria, array $data, string $contentType, &$returnValue)
{
	switch ($rule)
	{
		case 'foo_field':
		if ($data['foo_field'] == $criteria['foo'])
		{
			$returnValue = true;
		}
		break;
		
		case 'bar_field':
		if ($data['bar_field'] == $criteria['bar_value'])
		{
			$returnValue = true;
		}
		break;
	}
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `$rule` | `string` | text identifying the criteria that should be checked |
| `$criteria` | `array` | data defining the conditions of the criteria |
| `$data` | `array` | the payload data being sent and which criteria should be checked against |
| `$contentType` | `string` | text identifying the content type of the payload data |
| `&$returnValue` | `bool` | the event code should set this to true if a criteria check matches |

**Read more:** [Add webhook criteria](../../guides/api-and-webhooks/add-webhook-criteria.md)

## `editor_button_data`

Fired when loading editor button data for customization in the control panel. This is called before separators or custom dropdowns are added.

| Argument | Type | Description |
| --- | --- | --- |
| `&$buttons` | `array` | List of buttons that people can customize their editor toolbar with |
| `$editorData` | `\XF\Data\Editor` | The editor data object triggering the event |

**Read more:** [Add an editor button or dialog](../../guides/bb-code/add-an-editor-button.md)

## `editor_dialog`

Fired when loading a dialog for the rich text editor.

**Event hint:** The name of the dialog as passed into the `XF\Pub\Controller\Editor::loadDialog` method. Note the event hint will be an alphanumeric version of the dialog name.

| Argument | Type | Description |
| --- | --- | --- |
| `&$data` | `array` | The data for the dialog view. Contains 3 keys: view (view class to be loaded), template (name of template to be displayed), and params (array of data to be passed to the view/template) |
| `$controller` | `\XF\Mvc\Controller` | The controller triggering this event |

**Read more:** [Add an editor button or dialog](../../guides/bb-code/add-an-editor-button.md)

## `icon_usage_analyzer_extra`

Called when determining which extra icons are currently in use. These icons will be included in the generated sprites.

**This is a simple event for adding a static set of icons. For more advanced cases, extend `\XF\Service\Icon\UsageAnalyzerService` instead.**

| Argument | Type | Description |
| --- | --- | --- |
| `&$icons` | `array` | An array of strings containing icon classes, for example 'fas fa-acorn' |

**Read more:** [Use icons in an add-on](../../guides/templates/use-icons.md)

## `icon_usage_analyzer_steps`

Called when determining the icon usage analyzer steps.

Example:

```php
public static function iconUsageAnalyzerSteps(
	array &$steps,
	\XF\Service\Icon\UsageAnalyzerService $usageAnalyzer
): void
{
	$steps['my_content_type'][] = function (?int $lastOffset, float $maxRunTime) use ($usageAnalyzer): ?int
	{
		// your icon usage analyzer logic
		return null;
	};
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$steps` | `array` | Array of content types to a list of step callables or method names |
| `$usageAnalyzer` | `\XF\Service\Icon\UsageAnalyzerService` | Icon usage analyzer service |

**Read more:** [Use icons in an add-on](../../guides/templates/use-icons.md)

## `inline_mod_actions`

Fires when an inline moderation handler is being instantiated. Allows direct modification of the possible actions, allowing additional simple actions and action handlers to be defined for an existing content type.

**Event hint:** The content type for the desired handler.

| Argument | Type | Description |
| --- | --- | --- |
| `$handler` | `\XF\InlineMod\AbstractHandler` | Inline moderation handler |
| `$app` | `\XF\App` | Global App object |
| `&$actions` | `array` | Array of actions already defined for this handler |

**Read more:** [Add inline moderation](../../guides/moderation/add-inline-moderation.md)

## `mailer_setup`

Fires after the initial setup of the Mailer object inside the global App's "mailer" container.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$mailer` | `\XF\Mail\Mailer` | Mailer object |

**Read more:** [Send an email](../../guides/alerts-and-email/send-an-email.md)

## `mailer_transport_setup`

This allows you to override the mail transport object with your own approach.

Fires only if the config flag `enableMail` is true.

See `\XF\Mail\Mailer::getTransportFromOption()` for more info on transport objects.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$transport` | `\Symfony\Component\Mailer\Transport\TransportInterface\|null` | This argument allows you to return the mail transport object override |

**Read more:** [Send an email](../../guides/alerts-and-email/send-an-email.md)

## `search_source_setup_22`

This allows you to override the search source object.

Fires when the `search.source` container is called.

_Note:_ This event has been renamed in XenForo 2.2 due to backwards compatibility breaks with the search source system.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$source` | `\XF\Search\Source\AbstractSource\|null` | This argument allows you to return the search source object override. If set, this must be an instance of `\XF\Search\Source\AbstractSource` |

**Read more:** [Add a search source](../../guides/search/add-a-search-source.md)

## `spam_content_providers`

Fired inside the `contentProviders` container in the Spam sub-container.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Spam` | Spam sub-container object |
| `$parentContainer` | `\XF\Container` | Parent container |
| `&$providers` | `array` | Array of content checker providers |

**Read more:** [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)

## `spam_content_submitter`

Fired inside the `contentSubmitter` container in the Spam sub-container. The `$checker` object allows you to add additional providers which will be used to submit details of users and their content when spam is cleaned.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Spam` | Spam sub-container object |
| `$parentContainer` | `\XF\Container` | Parent container |
| `&$checker` | `\XF\Spam\ContentChecker` | Spam checker object |

**Read more:** [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)

## `spam_content_submitter_ham`

Fired inside the `contentHamSubmitter` container in the Spam sub-container. The `$checker` object allows you to add additional providers which will be used to re-submit details of users and their content when previously detected spam content is approved.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Spam` | Spam sub-container object |
| `$parentContainer` | `\XF\Container` | Parent container |
| `&$checker` | `\XF\Spam\ContentChecker` | Spam checker object |

**Read more:** [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)

## `spam_user_providers`

Fired inside the `userProviders` container in the Spam sub-container.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Spam` | Spam sub-container object |
| `$parentContainer` | `\XF\Container` | Parent container |
| `&$providers` | `array` | Array of user checker providers |

**Read more:** [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)

## `spam_user_submitter`

Fired inside the `userSubmitter` container in the Spam sub-container. The `$checker` object allows you to add additional providers which will be used to submit details of spam users.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Spam` | Spam sub-container object |
| `$parentContainer` | `\XF\Container` | Parent container |
| `&$checker` | `\XF\Spam\UserChecker` | Spam checker object |

**Read more:** [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)

## `string_data_lower_accents`

Allows the modification of the map of lower cased accent conversions as defined in `XF\Data\Str`. This allows you to map any accented lower case character to any ASCII character.

| Argument | Type | Description |
| --- | --- | --- |
| `&$lowerAccents` | `array` | Map of lower case accented characters to their lower case ASCII replacement |

## `string_data_romanization`

Allows the modification of the map of romanization conversions as defined in `XF\Data\Str`. This allows you to map any character to any ASCII character.

| Argument | Type | Description |
| --- | --- | --- |
| `&$romanization` | `array` | Map of characters to their ASCII replacement |

## `string_data_upper_accents`

Allows the modification of the map of upper cased accent conversions as defined in `XF\Data\Str`. This allows you to map any accented upper case character to any ASCII character.

| Argument | Type | Description |
| --- | --- | --- |
| `&$upperAccents` | `array` | Map of upper case accented characters to their upper case ASCII replacement |

## `string_formatter_setup`

Fired when the String formatter object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$formatter` | `\XF\Str\Formatter` | The String formatter object |

## `templater_extension_post_render`

Allows the modification of the rendered extension output.

**Event hint:** A string representing the template type, template name and extension name, e.g. `public:template_name:name`. Note that the name value takes the same format as the name argument.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `$type` | `string` | Template type |
| `$template` | `string` | Template name |
| `$name` | `string` | Extension name. Note that if the extension is within a macro, this name will be `macro_id`:`extension_id` |
| `&$output` | `string` | Rendered output |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_extension_pre_render`

Allows the modification of various properties for template extensions before they are rendered.

**Event hint:** A string representing the template type, template name and extension name, e.g. `public:template_name:name`. Note that the name value takes the same format as the name argument.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `$type` | `string` | Template type |
| `$template` | `string` | Template name |
| `$name` | `string` | Extension name. Note that if the extension is within a macro, this name will be `macro_id`:`extension_id` |
| `&$params` | `array` | Array of parameters available to this extension |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_global_data`

Allows the global template data to be manipulated. This is the data available to templates under the `{$xf}` param.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\App` | Global App object |
| `&$data` | `array` | Global template data |
| `$reply` | `\XF\Mvc\Reply\AbstractReply\|null` | This may contain the `\XF\Mvc\Reply\AbstractReply` object from the controller. It may not be available; null will be provided instead |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_macro_post_render`

Allows the modification of the rendered macro output.

**Event hint:** A string representing the template type, template name and macro ID, e.g. `public:template_name:macro_id`.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `$type` | `string` | Template type |
| `$template` | `string` | Template name |
| `$name` | `string` | Macro ID |
| `&$output` | `string` | Rendered output |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_macro_pre_render`

Allows the modification of various properties for template macros before they are rendered.

**Event hint:** A string representing the template type, template name and macro ID, e.g. `public:template_name:macro_id`.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `&$type` | `string` | Template type |
| `&$template` | `string` | Template name |
| `&$name` | `string` | Macro ID |
| `&$arguments` | `array` | Array of arguments passed to this macro |
| `&$globalVars` | `array` | Array of global vars available to this macro |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_setup`

Fired when the Templater object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$templater` | `\XF\Template\Templater` | The Templater object. Note: This could also be the Mailer templater |

**Read more:** [Add a template function or filter](../../guides/templates/add-a-template-function.md), [The template system](../../concepts/systems/templates.md)

## `templater_template_post_render`

Allows the modification of the rendered template output.

**Event hint:** A string representing the template type and name, e.g. `public:template_name`.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `$type` | `string` | Template type |
| `$template` | `string` | Template name |
| `&$output` | `string` | Rendered output |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `templater_template_pre_render`

Allows the modification of various properties for templates before they are rendered.

**Event hint:** A string representing the template type and name, e.g. `public:template_name`.

| Argument | Type | Description |
| --- | --- | --- |
| `$templater` | `\XF\Template\Templater` | Templater object |
| `&$type` | `string` | Template type |
| `&$template` | `string` | Template name |
| `&$params` | `array` | Array of parameters passed into this template |

**Read more:** [The template system](../../concepts/systems/templates.md)

## `xfmg_embed_data_handler_prepare`

Called when the list of Embed Data handlers is loaded.

| Argument | Type | Description |
| --- | --- | --- |
| `&$handlers` | `array` | an array of classes keyed by BB Code Media Site ID. Class names can be formatted in both the short name form, e.g. `XFMG:YouTube` or a full class name, e.g. `XFMG\EmbedData\YouTube` |

**Read more:** [Add a media site embed data handler](../../guides/bb-code/add-a-media-site-embed-handler.md), [Define and fire a custom code event](../../guides/extending/define-a-code-event.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [The template system](../../concepts/systems/templates.md)
- [Add a spam checker](../../guides/payments-captcha-and-spam/add-a-spam-checker.md)
- [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md)
- [The BB code parser and renderers](../../concepts/systems/bb-code-parser.md)
- [Add a user or page criterion](../../guides/widgets/add-a-criterion.md)
- [Code events and event hints](../../concepts/architecture/code-events.md)
- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Code events](./index.md)
