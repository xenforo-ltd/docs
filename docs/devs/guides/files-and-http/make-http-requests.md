---
title: Make outbound HTTP requests
description: Send HTTP requests from an add-on with XenForo's configured HTTP client, including the untrusted client for user-supplied URLs.
type: how-to
covers:
  - extension-point:XF:http-client
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When your add-on calls an API or fetches a page, use XenForo's HTTP client. It's a [Guzzle](https://docs.guzzlephp.org/en/stable/) client that's already set up with the board's certificate settings and identifies the board to the other server. As an add-on developer, you choose between two ways to send a request:

- **Your code decides the URL**, such as the address of an API: use the normal client.
- **Someone else decides the URL**, such as a member who enters a link: use the untrusted client through XenForo's HTTP reader, which checks the URL first. Without that check, a member could make your server open addresses on its own private network, which the member can't reach directly.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md).
- Decide where the request runs. A visitor waits for every request you make while their page loads, so put slow or repeated requests in a [background job](../jobs-and-commands/create-a-job.md).

## Steps

### Call an address you trust

Get the client, send the request and catch the errors:

```php
$client = \XF::app()->http()->client();

try
{
    $response = $client->get('https://api.example.com/v1/items', [
        'query' => ['limit' => 10],
        'headers' => ['Accept' => 'application/json'],
        'connect_timeout' => 3,
        'timeout' => 10,
    ]);
    $items = json_decode($response->getBody()->getContents(), true);
}
catch (\GuzzleHttp\Exception\GuzzleException $e)
{
    \XF::logException($e, false, 'Demo/Example API error: ');
    $items = null;
}
```

Guzzle throws an exception if it can't connect, and for any response with a 4xx or 5xx status. Always set the timeouts, because XenForo doesn't set any on this client. To send data, call `post()` with a `form_params` or `json` option.

If you make many calls to one API, create your own client with shared defaults:

```php
$client = \XF::app()->http()->createClient([
    'base_uri' => 'https://api.example.com/v1/',
    'timeout' => 10,
]);
```

### Fetch a URL that someone else supplied

Use the `getUntrusted()` method of XenForo's HTTP reader, `\XF::app()->http()->reader()`, which sends the request with the untrusted client and adds limits:

```php
$response = \XF::app()->http()->reader()->getUntrusted(
    $url,
    ['time' => 5, 'bytes' => 1024 * 1024],
    null,
    [],
    $error
);

if (!$response || $response->getStatusCode() !== 200)
{
    return null;
}

$body = $response->getBody()->getContents();
```

`time` is in seconds and covers the whole operation, including redirects. The reader doesn't throw an exception. If the request fails, it returns `null` and puts the reason in `$error`. A 4xx or 5xx response is returned like any other, so check the status.

To save the response to a file instead of memory, pass a path from `\XF\Util\File::getTempFile()` as the third argument.

`getUntrusted()` refuses:

- URLs that aren't `http` or `https`, use a port other than 80 or 443, or contain a username or password
- hosts that lead to a local, private or reserved IP address
- hosts that end in a name kept for private use, such as `.local`, `.internal` or `.test`

It checks each redirect in the same way, and follows no more than four.

Treat the content as untrusted too. Escape it in templates, and check a downloaded image with [the image manager](./resize-images.md) before you store it.

### Change the settings of every request

To change how XenForo's own requests are sent, [listen to a code event](../extending/listen-to-a-code-event.md). `http_client_options` receives the array of Guzzle options before a client is created, and `http_client_config` receives the client afterward:

```php
public static function httpClientOptions(array &$options): void
{
    $options['headers']['X-Demo-Example'] = '1';
}
```

Both run for every client, including the untrusted one. To change only the untrusted client, listen to `http_client_options_untrusted` or `http_client_config_untrusted`.

## Check that it worked

1. Run your code with a working URL, and check that you get the content.
2. Call `getUntrusted()` with `http://127.0.0.1/`. It returns `null`, and `$error` is `The URL is not requestable (local: 127.0.0.1)`.

## Related

- [Outgoing request settings in config.php](../../../manual/installing/config/outgoing-requests.md): certificates and the proxy. Of the two clients, only the untrusted one uses the proxy.
- [Application and request code events](../../reference/code-events/application-and-requests.md): the arguments of the HTTP client events
- [Add a media site embed data handler](../bb-code/add-a-media-site-embed-handler.md): an example that fetches data about a link
- [Security in add-ons](../../concepts/architecture/security.md)
