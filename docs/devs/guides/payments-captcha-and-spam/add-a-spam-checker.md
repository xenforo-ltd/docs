---
title: Add a spam checker
description: Check new users or new content against another spam service with a spam checker, and report spam or ham back to it.
type: how-to
covers:
  - extension-point:XF:spam-checker
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Spam checkers look at new registrations and at messages from new members, and decide whether to allow them, hold them for approval or refuse them. XenForo has several, such as Stop Forum Spam for registrations and Akismet for messages, which administrators [turn on in the options](../../../manual/running/spam-and-safety/spam/set-up-spam-checks.md). As an add-on developer, add one to use another service. To run the board's checks on your add-on's own content, see [Check your content for spam](./check-content-for-spam.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Get an API key from the service, and its documentation. The examples use a made-up service. Replace its addresses and field names with your service's.
- [Add an option](../options-and-permissions/add-an-option.md) for the key. The examples use the option ID `demoSpamApiKey`.
- To check the result, you need the **Manage options** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) to enter the key, and **View logs** to read the logs.

## Steps

### Check messages

1. Create `Spam/Checker/DemoSpam.php` in your add-on's directory:

   ```php
   <?php

   namespace Demo\Example\Spam\Checker;

   use GuzzleHttp\Exception\TransferException;
   use XF\Entity\User;
   use XF\Spam\Checker\AbstractProvider;
   use XF\Spam\Checker\ContentCheckerInterface;
   use XF\Util\Json;

   class DemoSpam extends AbstractProvider implements ContentCheckerInterface
   {
       protected function getType()
       {
           return 'DemoSpam';
       }

       public function check(User $user, $message, array $extraParams = [])
       {
           $decision = 'allowed';
           $params = [
               'ip' => $this->app()->request()->getIp(),
               'email' => $user->email,
               'text' => $message,
           ];

           $result = $this->request('check', $params);
           if ($result)
           {
               $this->logParam('demoSpam', $params);

               if (!empty($result['spam']))
               {
                   $decision = 'moderated';
                   $this->logDetail('demo_example_spam_matched_x', ['score' => $result['score']]);
               }
           }

           $this->logDecision($decision);
       }

       public function submitSpam($contentType, $contentIds)
       {
           $this->report('spam', $contentType, $contentIds);
       }

       public function submitHam($contentType, $contentIds)
       {
           $this->report('ham', $contentType, $contentIds);
       }

       protected function report($action, $contentType, $contentIds)
       {
           foreach ($this->getContentSpamCheckParams($contentType, $contentIds) AS $params)
           {
               if (!empty($params['demoSpam']))
               {
                   $this->request($action, $params['demoSpam']);
               }
           }
       }

       protected function request($action, array $params)
       {
           try
           {
               $response = $this->app()->http()->client()->post('https://spam.example.com/' . $action, [
                   'headers' => ['Authorization' => 'Bearer ' . $this->app()->options()->demoSpamApiKey],
                   'json' => $params,
               ]);

               return Json::decode($response->getBody()->getContents(), true);
           }
           catch (TransferException|\JsonException $e)
           {
               $this->app()->logException($e, false, 'Demo Spam error: ');
               return null;
           }
       }
   }
   ```

   - The decision must be `allowed`, `moderated` (hold for approval) or `denied` (refuse). When several checkers run, the strictest decision wins.
   - `logDetail()` gives the reason shown in the [spam trigger log](../../../manual/running/spam-and-safety/spam/view-the-spam-trigger-log.md). It takes the name of a phrase and its values. [Add the phrase](../templates/add-a-phrase.md), such as "Demo Spam matched ({score})".
   - `logParam()` keeps what you sent, so that you can report the same data later. XenForo deletes it after 14 days.

2. Add a [code event](../../concepts/architecture/code-events.md) [listener](../extending/listen-to-a-code-event.md) that turns the checker on when there's a key. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:listener Demo/Example:spam_content_providers
   ```

   Fill in the method it creates in `Listener.php`:

   ```php
   public static function spamContentProviders(\XF\SubContainer\Spam $container, \XF\Container $parentContainer, array &$providers)
   {
       if (\XF::options()->demoSpamApiKey)
       {
           $providers[] = 'Demo\Example:DemoSpam';
       }
   }
   ```

   `Demo\Example:DemoSpam` is [short for](../../concepts/architecture/class-names.md) the class `Demo\Example\Spam\Checker\DemoSpam`.

### Report mistakes back to the service

Many services learn from corrections. XenForo calls `submitSpam()` when a moderator removes messages with the [spam cleaner](../../../manual/moderating/members/clean-up-a-spammer.md), and `submitHam()` when one approves a message that was held. ("Ham" means a message that isn't spam.) Both use a separate list of checkers, so register yours there too:

```bash
php cmd.php xf-make:listener Demo/Example:spam_content_submitter
php cmd.php xf-make:listener Demo/Example:spam_content_submitter_ham
```

Use the same code in both methods:

```php
public static function spamContentSubmitter(\XF\SubContainer\Spam $container, \XF\Container $parentContainer, \XF\Spam\ContentChecker &$checker)
{
    if (\XF::options()->demoSpamApiKey)
    {
        $provider = $container->container()->create('provider', 'Demo\Example:DemoSpam', [$checker, \XF::app()]);
        $checker->addProvider($provider);
    }
}
```

`submitHam()` runs for every held message that's approved, whichever checker held it. If your service wants only its own mistakes, save its answer with `logParam()` as well, and check it before you report.

### Check registrations

Registrations need a second class, because its `check()` method takes different arguments. Extend `AbstractProvider` again, and implement `XF\Spam\Checker\UserCheckerInterface`:

| Method | When it runs | What to do |
| --- | --- | --- |
| `check(User $user, array $extraParams = [])` | Someone registers. The account isn't saved yet, so it has no ID. | Call `logDecision()` and `logDetail()`, as above. `denied` rejects the registration. |
| `submit(User $user, array $extraParams = [])` | A moderator bans the member with the spam cleaner. | Report the member to the service, or do nothing. |

Register the class with a listener for `spam_user_providers`, which works like `spam_content_providers`. For `submit()`, add a listener for `spam_user_submitter`, which works like `spam_content_submitter`.

## Check that it worked

1. Enter the key in your option. As a test member with no messages, who isn't staff, post something that the service calls spam. If the service has a test phrase, use that.
2. The message is held for approval. In the admin control panel, go to **Logs > Spam > Spam trigger log**: the newest entry has your phrase as its reason.
3. As a moderator, [approve the message](../../../manual/moderating/approvals/approval-queue.md). The service receives a ham report.

The spam trigger log also lists the registrations that a registration checker holds or refuses.

If nothing happens, check the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md), and that **Maximum messages to check for spam**, at **Setup > Options > Spam management**, isn't `0`.

## Undo the change

Clear the key to turn the checker off. To remove it, delete the listeners at **Development > Execution manipulation > Code event listeners**, then the option and the classes. Messages that are already held stay in the approval queue.

## Related

- [Add a CAPTCHA provider](./add-a-captcha-provider.md)
- [Make outbound HTTP requests](../files-and-http/make-http-requests.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md): the arguments of the five spam events
