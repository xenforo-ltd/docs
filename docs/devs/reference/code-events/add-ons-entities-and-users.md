---
title: Add-on, entity and user code events
description: Code events fired when add-ons are installed or rebuilt, entities are saved or deleted, and users change or merge.
type: reference
covers:
  - code-event:XF:addon_get_install_data
  - code-event:XF:addon_post_install
  - code-event:XF:addon_post_rebuild
  - code-event:XF:addon_post_uninstall
  - code-event:XF:addon_post_upgrade
  - code-event:XF:addon_pre_install
  - code-event:XF:addon_pre_rebuild
  - code-event:XF:addon_pre_uninstall
  - code-event:XF:addon_pre_upgrade
  - code-event:XF:entity_defaults
  - code-event:XF:entity_post_delete
  - code-event:XF:entity_post_save
  - code-event:XF:entity_pre_delete
  - code-event:XF:entity_pre_save
  - code-event:XF:entity_structure
  - code-event:XF:import_importer_classes
  - code-event:XF:member_stat_result_prepare
  - code-event:XF:mounted_file_write
  - code-event:XF:user_content_change_init
  - code-event:XF:user_content_change_steps
  - code-event:XF:user_delete_clean_init
  - code-event:XF:user_delete_clean_steps
  - code-event:XF:user_merge_combine
  - code-event:XF:user_merge_steps
  - code-event:XF:user_searcher_orders
  - code-event:XF:visitor_extra_with
  - code-event:XF:visitor_guest_setup
  - code-event:XF:visitor_setup
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Add-on developers use a [code event](../../concepts/architecture/code-events.md) to run their own code at a set point in XenForo. In the admin control panel, the events are at **Development > Execution manipulation > Code events** when development mode is on. An argument with `&` before its name is passed by reference, so a listener can change it. The event hint is what a listener can be limited to.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `addon_get_install_data`

Called by the `xf:repair-db` CLI command.

Expects a `\XF\Install\Data\AbstractMySQL` object, implementing `getTables()` and `getData()` to be added to the incoming array, keyed by the `addon_id`, to facilitate (re)creation of any missing database tables.

| Argument | Type | Description |
| --- | --- | --- |
| `&$tableData` | `array` | Array containing `\XF\Install\Data\AbstractMySQL` objects, keyed by `addon_id` |

## `addon_post_install`

Called when the post-install code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being installed.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being installed |
| `$installedAddOn` | `\XF\Entity\AddOn` | The newly created add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |
| `&$stateChanges` | `array` | An array for storing state changes such as post-install controller redirects |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_post_rebuild`

Called when the post-rebuild code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being rebuilt.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being rebuilt |
| `$installedAddOn` | `\XF\Entity\AddOn` | The add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_post_uninstall`

Called after an add-on has been uninstalled. Although the add-on's record has been removed from the database, the `$addOn` parameter still provides an in-memory AddOn object containing the pre-uninstall data. The `$addOnId` parameter contains the ID of the now-uninstalled add-on.

**Event hint:** The add-on ID for the add-on being uninstalled.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being uninstalled |
| `$addOnId` | `string` | ID of the now uninstalled add-on |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_post_upgrade`

Called when the post-upgrade code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being upgraded.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being upgraded |
| `$installedAddOn` | `\XF\Entity\AddOn` | The existing add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |
| `&$stateChanges` | `array` | An array for storing state changes such as post-upgrade controller redirects |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_pre_install`

Called when the pre-install code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being installed.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being installed |
| `$installedAddOn` | `\XF\Entity\AddOn` | The newly created add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_pre_rebuild`

Called when the pre-rebuild code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being rebuilt.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being rebuilt |
| `$installedAddOn` | `\XF\Entity\AddOn` | The add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_pre_uninstall`

Called when the pre-uninstall code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being uninstalled.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being uninstalled |
| `$installedAddOn` | `\XF\Entity\AddOn` | The add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `addon_pre_upgrade`

Called when the pre-upgrade code for an add-on has been run.

**Event hint:** The add-on ID for the add-on being upgraded.

| Argument | Type | Description |
| --- | --- | --- |
| `$addOn` | `\XF\AddOn\AddOn` | The AddOn object for the add-on being upgraded |
| `$installedAddOn` | `\XF\Entity\AddOn` | The existing add-on entity |
| `$json` | `array` | An array decoded from the add-on's `addon.json` file |

**Read more:** [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)

## `entity_defaults`

Event fires after the default Entity values have been applied. You can set your own defaults directly using `$entity->field = 'value';`.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$entity` | `\XF\Mvc\Entity\Entity` | Entity object |

**Read more:** [The entity life cycle](../../concepts/data/entity-lifecycle.md)

## `entity_post_delete`

Event fires after the Entity specific `_postDelete()` method is called and after the post delete of any behaviors.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$entity` | `\XF\Mvc\Entity\Entity` | Entity object |

**Read more:** [The entity life cycle](../../concepts/data/entity-lifecycle.md)

## `entity_post_save`

Event fires after the Entity specific `_postSave()` method is called and after the post save of any behaviors.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$entity` | `\XF\Mvc\Entity\Entity` | Entity object |

**Read more:** [The entity life cycle](../../concepts/data/entity-lifecycle.md)

## `entity_pre_delete`

Event fires after the Entity specific `_preDelete()` method is called and after the pre delete of any behaviors.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$entity` | `\XF\Mvc\Entity\Entity` | Entity object |

**Read more:** [The entity life cycle](../../concepts/data/entity-lifecycle.md)

## `entity_pre_save`

Event fires after the Entity specific `_preSave()` method is called and after the pre save of any behaviors.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$entity` | `\XF\Mvc\Entity\Entity` | Entity object |

**Read more:** [The entity life cycle](../../concepts/data/entity-lifecycle.md)

## `entity_structure`

Allows direct modification of the Entity structure.

**Event hint:** Fully qualified name of the entity class whose structure is being modified.

| Argument | Type | Description |
| --- | --- | --- |
| `$em` | `\XF\Mvc\Entity\Manager` | Entity Manager object |
| `&$structure` | `\XF\Mvc\Entity\Structure` | Entity Structure object |

**Read more:** [Extend an entity](../../guides/extending/extend-an-entity.md)

## `import_importer_classes`

Fired inside the `importers` container in the Import sub-container. Add-ons can use this to add additional importer classes to the importer list. The class names can be fully qualified or the short class version e.g. `AddOn:ClassName`.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\SubContainer\Import` | Import sub-container object |
| `$parentContainer` | `\XF\Container` | Global container object |
| `&$importers` | `array` | Array of importers |

**Read more:** [Import an add-on's data](../../guides/importers/import-add-on-data.md), [Create an importer](../../guides/importers/create-an-importer.md)

## `member_stat_result_prepare`

This event makes it possible to format member statistic result values.

| Argument | Type | Description |
| --- | --- | --- |
| `$order` | `string` | The member statistic sort order |
| `&$cacheResults` | `array` | An array of member statistic result values |

**Read more:** [Add a member statistic to your add-on](../../guides/users/add-a-member-stat.md)

## `mounted_file_write`

Called when a mounted filesystem file is written to. By default, this includes data, internal data, and code cache files.

**Event hint:** The type of file written to, such as data or internal-data.

| Argument | Type | Description |
| --- | --- | --- |
| `$type` | `string` | the type of file written to (data, internal-data, code-cache, etc) |
| `$filename` | `string` | the name of the file that has changed |
| `$event` | `\League\Flysystem\EventableFilesystem\Event\After` | the Flysystem event that triggered this. This provides access to more specific information about the change (such as the specific method called and the arguments provided) |

**Read more:** [The abstracted file system](../../concepts/data/file-system.md)

## `user_content_change_init`

Fired inside the constructor for the `\XF\Service\User\ContentChangeService` class.

This allows you to add extra tables and columns that should be updated when a user is renamed, deleted or merged. Note that adding steps requires a class extension.

| Argument | Type | Description |
| --- | --- | --- |
| `$changeService` | `\XF\Service\User\ContentChangeService` | The service being initialized |
| `&$updates` | `array` | A list of tables and columns within that need to be updated when this service runs |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_content_change_steps`

Called when determining the user content change steps.

Example:

```php
public static function userContentChangeSteps(
	array &$steps,
	\XF\Service\User\ContentChangeService $contentChange
): void
{
	$steps[] = function (?int $lastOffset, float $maxRunTime) use ($contentChange): ?int
	{
		// your user content change logic
		return null;
	};
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$steps` | `array` | List of step callables or method names |
| `$contentChange` | `\XF\Service\User\ContentChangeService` | User content change service |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_delete_clean_init`

Fired inside the constructor of the `\XF\Service\User\DeleteCleanUpService` class.

This allows you to add extra queries to clean up content from a user deletion. Note that adding steps requires a class extension.

| Argument | Type | Description |
| --- | --- | --- |
| `$deleteService` | `\XF\Service\User\DeleteCleanUpService` | The service being initialized |
| `&$deletes` | `array` | A list of tables and where clauses representing content to be removed when a user is deleted |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_delete_clean_steps`

Called when determining the user delete clean-up steps.

Example:

```php
public static function userDeleteCleanSteps(
	array &$steps,
	\XF\Service\User\DeleteCleanUpService $deleteCleanUp
): void
{
	$steps[] = function (?int $lastOffset, float $maxRunTime) use ($deleteCleanUp): ?int
	{
		// your user delete clean-up logic
		return null;
	};
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$steps` | `array` | List of step callables or method names |
| `$deleteCleanUp` | `\XF\Service\User\DeleteCleanUpService` | User delete clean-up service |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_merge_combine`

Fired inside the `\XF\Service\User\MergeService` class in the `combineData()` method.

This allows you to add extra fields whose values should be combined while doing a user merge.

| Argument | Type | Description |
| --- | --- | --- |
| `$target` | `\XF\Entity\User` | The target user (the user being merged into) |
| `$source` | `\XF\Entity\User` | The source user (the user being merged from). This user will be deleted at the end of the process |
| `$mergeService` | `\XF\Service\User\MergeService` | The service being used to do the merge |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_merge_steps`

Called when determining the user merge steps.

Example:

```php
public static function userMerge(
	array &$steps,
	\XF\Service\User\MergeService $merge
): void
{
	$steps[] = function (?int $lastOffset, float $maxRunTime) use ($merge): ?int
	{
		// your user merge logic
		return null;
	};
}
```

| Argument | Type | Description |
| --- | --- | --- |
| `&$steps` | `array` | List of step callables or method names |
| `$merge` | `\XF\Service\User\MergeService` | User merge service |

**Read more:** [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)

## `user_searcher_orders`

Fired inside the `XF\Searcher\User` class in the `getDefaultOrderOptions()` method.

This allows you to add additional fields that users can be ordered by. This affects user searches in the control panel and member stats. If you are adding a string based sort order which may be used in member stats, it should be marked as string-based in the `$stringSortOrders` array.

| Argument | Type | Description |
| --- | --- | --- |
| `$userSearcher` | `\XF\Searcher\User` | User searcher object |
| `&$sortOrders` | `array` | Array of existing sort order fields |
| `&$stringSortOrders` | `array` | Array of existing string sort order fields |

## `visitor_extra_with`

Called when determining what extra relations to include when fetching the visitor User entity.

This will only be called for registered members.

| Argument | Type | Description |
| --- | --- | --- |
| `&$with` | `array` | array of relations to be fetched from the User entity |

**Read more:** [The visitor and acting as another user](../../concepts/architecture/visitor.md)

## `visitor_guest_setup`

Called when the default data for the guest User entity object is being prepared.

**Note:** Any values added to the default data should be encoded as if they have been stored in the database. For example, if the column is JSON encoded, you should provide the JSON string rather than a PHP array.

| Argument | Type | Description |
| --- | --- | --- |
| `&$defaultData` | `array` | The default data to be added to the guest User entity and its relations. Add new values to the User entity: `$defaultData['keyName']` = 'value'; Add new values to the entity's relations: `$defaultData['_relations']['relationName']['keyName']` = 'value'; |

**Read more:** [The visitor and acting as another user](../../concepts/architecture/visitor.md)

## `visitor_setup`

Called when the visitor's User entity has been prepared.

This will be called for registered members and guests.

| Argument | Type | Description |
| --- | --- | --- |
| `&$visitor` | `\XF\Entity\User` | The visitor's User entity. From this, you can inspect the user, their permissions, profile fields, and all User entity relations. |

**Read more:** [The visitor and acting as another user](../../concepts/architecture/visitor.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md)
- [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)
- [The entity life cycle](../../concepts/data/entity-lifecycle.md)
- [The visitor and acting as another user](../../concepts/architecture/visitor.md)
- [Extend an entity](../../guides/extending/extend-an-entity.md)
- [Code events and event hints](../../concepts/architecture/code-events.md)
- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Code events](./index.md)
