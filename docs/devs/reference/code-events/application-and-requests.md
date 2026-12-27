---
title: Application and request code events
description: "Code events fired as the app starts and handles a request: setup, routing, dispatching, rendering, sessions and HTTP."
type: reference
covers:
  - code-event:XF:app_admin_complete
  - code-event:XF:app_admin_registry_preload
  - code-event:XF:app_admin_render_page
  - code-event:XF:app_admin_setup
  - code-event:XF:app_admin_start_begin
  - code-event:XF:app_admin_start_end
  - code-event:XF:app_api_complete
  - code-event:XF:app_api_registry_preload
  - code-event:XF:app_api_setup
  - code-event:XF:app_api_start_begin
  - code-event:XF:app_api_start_end
  - code-event:XF:app_api_validate_request
  - code-event:XF:app_cli_registry_preload
  - code-event:XF:app_cli_setup
  - code-event:XF:app_cli_start_begin
  - code-event:XF:app_cli_start_end
  - code-event:XF:app_complete
  - code-event:XF:app_final_output
  - code-event:XF:app_pub_complete
  - code-event:XF:app_pub_registry_preload
  - code-event:XF:app_pub_render_page
  - code-event:XF:app_pub_setup
  - code-event:XF:app_pub_start_begin
  - code-event:XF:app_pub_start_end
  - code-event:XF:app_registry_preload
  - code-event:XF:app_setup
  - code-event:XF:controller_post_dispatch
  - code-event:XF:controller_pre_dispatch
  - code-event:XF:cookie_consent_setup
  - code-event:XF:dispatcher_match
  - code-event:XF:dispatcher_post_dispatch
  - code-event:XF:dispatcher_post_render
  - code-event:XF:dispatcher_pre_dispatch
  - code-event:XF:dispatcher_pre_render
  - code-event:XF:home_page_url
  - code-event:XF:http_client_config
  - code-event:XF:http_client_config_untrusted
  - code-event:XF:http_client_options
  - code-event:XF:http_client_options_untrusted
  - code-event:XF:navigation_setup
  - code-event:XF:notices_setup
  - code-event:XF:page_cache_id
  - code-event:XF:router_public_setup
  - code-event:XF:session_public_storage_setup
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Add-on developers use a [code event](../../concepts/architecture/code-events.md) to run their own code at a set point in XenForo. In the admin control panel, the events are at **Development > Execution manipulation > Code events** when development mode is on. An argument with `&` before its name is passed by reference, so a listener can change it. The event hint is what a listener can be limited to.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## `app_admin_complete`

Called after the admin `\XF\Admin\App` object has finished running, but before the response is filtered and returned.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | Admin App object |
| `&$response` | `\XF\Http\Response` | HTTP Response object |

## `app_admin_registry_preload`

Called during the admin `\XF\Admin\App` object setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | The admin app object |
| `&$keys` | `array` | An array of keys to preload from the registry |

## `app_admin_render_page`

Called just before the admin page HTML is rendered.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | Admin App object |
| `&$params` | `array` | Array of params being passed into the (container) template |
| `&$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |
| `&$renderer` | `\XF\Mvc\Renderer\AbstractRenderer` | Renderer object |

## `app_admin_setup`

Called after the admin `\XF\Admin\App` object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | Admin App object |

**Read more:** [Application types](../../concepts/architecture/app-types.md)

## `app_admin_start_begin`

Called at the beginning of the Admin `\XF\Admin\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | Admin App object |

## `app_admin_start_end`

Called at the end of the Admin `\XF\Admin\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Admin\App` | Admin App object |

## `app_api_complete`

Called after the API `\XF\Api\App` object has finished running, but before the response is filtered and returned.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Api\App` | API App object |
| `&$response` | `\XF\Http\Response` | HTTP Response object |

## `app_api_registry_preload`

Called during the API `\XF\Api\App` object setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Api\App` | The API app object |
| `&$keys` | `array` | An array of keys to preload from the registry |

## `app_api_setup`

Called after the API `\XF\Api\App` object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Api\App` | API App object |

**Read more:** [Application types](../../concepts/architecture/app-types.md)

## `app_api_start_begin`

Called at the beginning of the API `\XF\Api\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Api\App` | API App object |

## `app_api_start_end`

Called at the end of the API `\XF\Api\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Api\App` | API App object |

## `app_api_validate_request`

Called in the process of starting the `\XF\Api\App` object, when validating the API request credentials.

To override the default behavior, set `$result` to a user entity or, if triggering an error, false. If an error is triggered, set `$error` and `$code` as appropriate.

Alternatively, a `\XF\Http\Response` object may be returned to directly output a completely custom response. This can be used for more advanced error handling, for example.

| Argument | Type | Description |
| --- | --- | --- |
| `$request` | `\XF\Http\Request` | HTTP request object |
| `&$result` | `\XF\Entity\User\|false\|null` | if overriding the behavior, set this to a user entity or false |
| `&$error` | `string` | if setting the result to false, the phrase key of the error to return |
| `&$code` | `int` | if setting the result to false, the HTTP response code to use |

## `app_cli_registry_preload`

Called during the CLI `\XF\Cli\App` object setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Cli\App` | The CLI app object |
| `&$keys` | `array` | An array of keys to preload from the registry |

## `app_cli_setup`

Called after the CLI `\XF\Cli\App` object has been set up.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Cli\App` | CLI App object |

**Read more:** [Application types](../../concepts/architecture/app-types.md)

## `app_cli_start_begin`

Called at the beginning of the CLI `\XF\Cli\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Cli\App` | CLI App object |

## `app_cli_start_end`

Called at the end of the CLI `\XF\Cli\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Cli\App` | CLI App object |

## `app_complete`

Called after the global `\XF\App` object has finished running, but before the response is filtered and returned.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\App` | Global App object |
| `&$response` | `\XF\Http\Response` | HTTP Response object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `app_final_output`

Called just before the HTTP response returned.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\App` | Global App object |
| `&$response` | `\XF\Http\Response` | HTTP Response object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `app_pub_complete`

Called after the public `\XF\Pub\App` object has finished running, but before the response is filtered and returned.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |
| `&$response` | `\XF\Http\Response` | HTTP Response object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `app_pub_registry_preload`

Called during the public `\XF\Pub\App` object setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | The public app object |
| `&$keys` | `array` | An array of keys to preload from the registry |

## `app_pub_render_page`

Called just before the public page HTML is rendered.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |
| `&$params` | `array` | Array of params being passed into the (container) template |
| `$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |
| `$renderer` | `\XF\Mvc\Renderer\AbstractRenderer` | Renderer object |

## `app_pub_setup`

Called after the public `\XF\Pub\App` object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |

**Read more:** [Application types](../../concepts/architecture/app-types.md)

## `app_pub_start_begin`

Called at the beginning of the Public `\XF\Pub\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `app_pub_start_end`

Called at the end of the Public `\XF\Pub\App` object startup process.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `app_registry_preload`

Called during the global `\XF\App` object setup. This will fire regardless of the application type.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\App` | The global app object |
| `&$keys` | `array` | An array of keys to preload from the registry |

## `app_setup`

Called after the global `\XF\App` object has been setup. This will fire regardless of the application type.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\App` | Global App object |

**Read more:** [The app and the service container](../../concepts/architecture/app-and-container.md), [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `controller_post_dispatch`

Called at the end of the `postDispatch()` method of the main `Controller` object.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$controller` | `\XF\Mvc\Controller` | Main controller object |
| `$action` | `string` | Current controller action |
| `$params` | `\XF\Mvc\ParameterBag` | ParameterBag object containing router related params |
| `&$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |

**Read more:** [Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md), [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `controller_pre_dispatch`

Called at the end of the `preDispatch()` method of the main `Controller` object.

**Event hint:** Fully qualified name of the root class that was called.

| Argument | Type | Description |
| --- | --- | --- |
| `$controller` | `\XF\Mvc\Controller` | Main controller object |
| `$action` | `string` | Current controller action |
| `$params` | `\XF\Mvc\ParameterBag` | ParameterBag object containing router related params |

**Read more:** [Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md), [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `cookie_consent_setup`

Called after the `\XF\CookieConsent` object has been setup.

| Argument | Type | Description |
| --- | --- | --- |
| `$cookieConsent` | `\XF\CookieConsent` | Cookie consent object |

**Read more:** [Register cookies with cookie consent](../../guides/payments-captcha-and-spam/register-cookies.md)

## `dispatcher_match`

Called before the dispatch loop, allows you to modify the `\XF\Mvc\RouteMatch` object before it is modified.

| Argument | Type | Description |
| --- | --- | --- |
| `$dispatcher` | `\XF\Mvc\Dispatcher` | Dispatcher object |
| `&$match` | `\XF\Mvc\RouteMatch` | Route match object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `dispatcher_post_dispatch`

Called after the app post dispatch method is called and after the Reply and RouteMatch objects have been modified. Also gives access to the original RouteMatch object.

| Argument | Type | Description |
| --- | --- | --- |
| `$dispatcher` | `\XF\Mvc\Dispatcher` | Dispatcher object |
| `&$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |
| `$routeMatch` | `\XF\Mvc\RouteMatch` | Route match object |
| `$originalMatch` | `\XF\Mvc\RouteMatch` | Original route match object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `dispatcher_post_render`

Called after the content has been rendered, and before the content is passed to the response body.

| Argument | Type | Description |
| --- | --- | --- |
| `$dispatcher` | `\XF\Mvc\Dispatcher` | Dispatcher object |
| `&$content` | `string` | The rendered content |
| `$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |
| `$renderer` | `\XF\Mvc\Renderer\AbstractRenderer` | Renderer object |
| `$response` | `\XF\Http\Response` | HTTP Response object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `dispatcher_pre_dispatch`

Called before the app pre dispatch method is called and before the dispatch loop, allows you to modify the original RouteMatch object before it is modified.

| Argument | Type | Description |
| --- | --- | --- |
| `$dispatcher` | `\XF\Mvc\Dispatcher` | Dispatcher object |
| `$routeMatch` | `\XF\Mvc\RouteMatch` | Route match object |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `dispatcher_pre_render`

Called before the app pre render method is called.

| Argument | Type | Description |
| --- | --- | --- |
| `$dispatcher` | `\XF\Mvc\Dispatcher` | Dispatcher object |
| `$reply` | `\XF\Mvc\Reply\AbstractReply` | Reply object |
| `$responseType` | `string` | Response type as a string, e.g. 'html', 'json' etc |

**Read more:** [The request lifecycle](../../concepts/architecture/request-lifecycle.md)

## `home_page_url`

Allows the overriding of the `{$xf.options.homePageUrl}` option to a different URL.

| Argument | Type | Description |
| --- | --- | --- |
| `&$homePageUrl` | `string` | The current home page URL |
| `$router` | `\XF\Mvc\Router` | XF router object |

## `http_client_config`

Fired after the default options for the default HTTP client have been applied.

| Argument | Type | Description |
| --- | --- | --- |
| `&$client` | `\GuzzleHttp\Client` | Guzzle HTTP client object |

**Read more:** [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md)

## `http_client_config_untrusted`

Fired after the untrusted HTTP client has been setup with its default options.

| Argument | Type | Description |
| --- | --- | --- |
| `&$client` | `\GuzzleHttp\Client` | Guzzle HTTP client object |

**Read more:** [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md)

## `http_client_options`

Fired before the default HTTP client has been setup so its default options can be modified.

| Argument | Type | Description |
| --- | --- | --- |
| `&$options` | `array` | Array of options to be passed into the Guzzle HTTP client object |

**Read more:** [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md)

## `http_client_options_untrusted`

Fired before the untrusted HTTP client has been setup so its default options can be modified.

| Argument | Type | Description |
| --- | --- | --- |
| `&$options` | `array` | Array of options to be passed into the Guzzle HTTP client object |

**Read more:** [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md)

## `navigation_setup`

Allows direct modification of the flat and tree versions of the navigation array after it has been rendered from the navigation cache.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |
| `&$navigationFlat` | `array` | Flat array of navigation entries |
| `&$navigationTree` | `array` | Nested tree of navigation entries, grouped by their applicable parents |

**Read more:** [Add a navigation entry to your add-on](../../guides/controllers-and-routes/add-a-navigation-entry.md)

## `notices_setup`

Allows modification of the `\XF\NoticeList` object after the default and admin defined (if enabled) notices have been added.

| Argument | Type | Description |
| --- | --- | --- |
| `$app` | `\XF\Pub\App` | Public App object |
| `$noticeList` | `\XF\NoticeList` | NoticeList object |
| `$pageParams` | `array` | Array of page params |

## `page_cache_id`

Allows manipulation of the page cache ID for the current request.

| Argument | Type | Description |
| --- | --- | --- |
| `&$pageCacheId` | `string` | The current page cache ID |
| `$request` | `\XF\Http\Request` | XF request object |

## `router_public_setup`

Fires after the initial setup of the public router inside the global App's "router.public" container.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `&$router` | `\XF\Mvc\Router` | Router object |

**Read more:** [Routing and link building](../../concepts/architecture/routing.md)

## `session_public_storage_setup`

This allows you to override the public session storage object.

Fires when the `session.public.storage` container is called.

| Argument | Type | Description |
| --- | --- | --- |
| `$container` | `\XF\Container` | Dependency injection container object |
| `$cache` | `\Doctrine\Common\Cache\CacheProvider\|null` | Cache provider object (if configured) |
| `&$storage` | `\XF\Session\StorageInterface\|null` | This argument allows you to return the session storage object override. If set, this must be an instance of `\XF\Session\StorageInterface` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [The request lifecycle](../../concepts/architecture/request-lifecycle.md)
- [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md)
- [Application types](../../concepts/architecture/app-types.md)
- [Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md)
- [Add a navigation entry to your add-on](../../guides/controllers-and-routes/add-a-navigation-entry.md)
- [Code events and event hints](../../concepts/architecture/code-events.md)
- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Code events](./index.md)
