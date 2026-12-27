---
title: Let users quote your content
description: Support quoting and multi-quoting an add-on's messages in replies.
type: how-to
covers:
  - extension-point:XF:quotes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

When a member replies to a post, XenForo can put the original message in their editor as a quote, with its author's name and a link back to it. As an add-on developer, you can offer the same for your own messages: one quote with the **Reply** button, several at once with multi-quote, or part of a message that someone selects.

[Quote posts](../../../manual/using/editor/quote-posts.md) shows how quoting works for members.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for your messages, and [register its content type](./register-a-content-type.md) with the `entity` field. The examples use comments on an item: `Demo\Example:Comment`, with the content type `demo_comment`, the primary key `comment_id`, and the columns `item_id`, `user_id`, `username`, `comment_date` and `message` (in [BB code](../../../manual/concepts/content/bb-code.md)). The entity also needs a `User` relation and an `Item` relation.
- [Add a public page](../controllers-and-routes/add-a-public-page.md) that lists the messages and has a reply form with an editor. [Build pages for your content](../controllers-and-routes/build-content-pages.md) shows how to do both, and how to write the `canView()` method that your comments need. The examples use the route `demo-comments/:int<comment_id>/` for comments, and `demo-items` for the items they belong to, with the reply form at `demo-items/reply`.

## Steps

### Describe the quote in the entity

Make the [entity](../../concepts/data/entities-finders-repositories.md) implement `XF\Entity\QuotableInterface`. Its only method, `getQuoteWrapper()`, puts the message inside a `[QUOTE]` BB code:

```php
use XF\Entity\QuotableInterface;
use XF\Mvc\Entity\Entity;

class Comment extends Entity implements QuotableInterface
{
    public function getQuoteWrapper($inner)
    {
        return '[QUOTE="'
            . ($this->User ? $this->User->username : $this->username)
            . ', demo-comment: ' . $this->comment_id
            . ($this->User ? ", member: $this->user_id" : '')
            . '"]' . "\n" . $inner . "\n" . "[/QUOTE]\n";
    }
}
```

The part after the name is the source of the quote. `demo-comment` is a name you choose, and you use it again for the link back to the message. Your entity also needs `$structure->contentType` set to `demo_comment`.

### Return the quote from the controller

Add an action to the comment controller that checks the visitor's permissions, then uses XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md):

```php
use XF\ControllerPlugin\QuotePlugin;

public function actionQuote(ParameterBag $params)
{
    $this->assertPostOnly();

    $comment = $this->assertViewableRecord(Comment::class, $params->comment_id);
    if (!$comment->Item->canReply($error))
    {
        return $this->noPermission($error);
    }

    return $this->plugin(QuotePlugin::class)->actionQuote($comment, 'demo_comment');
}
```

`assertViewableRecord()` calls the comment's `canView()` method. Without that check, people could read messages they aren't allowed to view by quoting them. `canReply()` stands for your own check on the item.

The plugin leaves out any quotes inside the message, so that quotes don't pile up.

### Add the reply button

In the [template](../../../manual/concepts/styles-and-languages/template-syntax.md) that shows a comment, add this to its action bar:

```html
<a href="{{ link('demo-items/reply', $comment.Item, {'quote': $comment.comment_id}) }}"
    class="actionBar-action actionBar-action--reply"
    title="{{ phrase('reply_quoting_this_message')|for_attr }}"
    data-xf-click="quote"
    data-quote-href="{{ link('demo-comments/quote', $comment) }}">{{ phrase('reply') }}</a>
```

When the page has a reply form with the class `js-quickReply`, the quote is added to its editor. Otherwise the browser follows `href` to your reply page, where you fill in the message yourself:

```php
$defaultMessage = '';

$quoteId = $this->filter('quote', 'uint');
if ($quoteId)
{
    $comment = $this->assertViewableRecord(Comment::class, $quoteId);
    if ($comment->item_id == $item->item_id)
    {
        $defaultMessage = $comment->getQuoteWrapper(
            $this->app->stringFormatter()->getBbCodeForQuote($comment->message, 'demo_comment')
        );
    }
}
```

The button needs two of XenForo's scripts, so load them in the same template:

```html
<xf:js src="xf/action.js, xf/message.js" min="1" />
```

### Link the quote back to the message

The arrow in a quote links to `goto/demo-comment?id=<comment-id>`. [Extend the controller](../extending/extend-a-class.md) `XF\Pub\Controller\GotoPageController` to handle it.

1. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-make:extension Demo/Example:XF/Pub/Controller/GotoPageController
   ```

2. Add an action named after your source. This one passes the request to the page for the comment, which can redirect to its place in the list:

   ```php
   public function actionDemoComment(ParameterBag $params)
   {
       $params->offsetSet('comment_id', $this->filter('id', 'uint'));

       return $this->rerouteController(\Demo\Example\Pub\Controller\CommentController::class, 'index', $params);
   }
   ```

If the page has an element with the ID `demo-comment-<comment-id>`, the link scrolls to it instead. Give each comment that ID:

```html
<span class="u-anchorTarget" id="demo-comment-{$comment.comment_id}"></span>
```

### Let people quote several messages

Members can collect messages with the **Quote** button and insert them together. XenForo offers this only when the [**Enable multi-quote**](../../../manual/reference/options/message.md) option is on.

1. Add a button before the **Reply** link. `js-comment` is the class of the element around each comment:

   ```html
   <xf:if is="$xf.options.multiQuote">
       <a href="{{ link('demo-items/reply', $comment.Item, {'quote': $comment.comment_id}) }}"
           class="actionBar-action actionBar-action--mq u-jsOnly js-multiQuote"
           title="{{ phrase('toggle_multi_quote_tooltip')|for_attr }}"
           data-message-id="{$comment.comment_id}"
           data-mq-action="add">{{ phrase('quote') }}</a>
   </xf:if>
   ```

2. In the reply form, below the editor, add the button that inserts the collected quotes. The storage key must be unique to your content, because the browser keeps the selection under that name:

   ```html
   <xf:if is="$xf.options.multiQuote">
       <xf:macro id="multi_quote_macros::button"
           arg-href="{{ link('demo-items/multi-quote', $item) }}"
           arg-messageSelector=".js-comment"
           arg-storageKey="multiQuoteDemoItem" />
   </xf:if>
   ```

3. Add the action to the item controller. It's called twice: first to show the collected messages for review, and then, with `insert`, to return the quotes:

   ```php
   public function actionMultiQuote()
   {
       $this->assertPostOnly();

       $quotePlugin = $this->plugin(QuotePlugin::class);

       $quotes = $quotePlugin->prepareQuotes($this->filter('quotes', 'json-array'));
       if (!$quotes)
       {
           return $this->error(\XF::phrase('no_messages_selected'));
       }

       $comments = $this->finder('Demo\Example:Comment')
           ->with(['User', 'Item'])
           ->where('comment_id', array_keys($quotes))
           ->order('comment_date', 'DESC')
           ->fetch()
           ->filterViewable();

       if ($this->request->exists('insert'))
       {
           $insertOrder = $this->filter('insert', 'array');
           return $quotePlugin->actionMultiQuote($comments, $insertOrder, $quotes, 'demo_comment');
       }

       return $this->view('Demo\Example:Comment\MultiQuote', 'demo_example_comment_multi_quote', [
           'quotes' => $quotes,
           'comments' => $comments,
       ]);
   }
   ```

   `filterViewable()` calls `canView()` on each comment, so the entity needs that method.

4. [Add the public template](../templates/add-a-template.md) `demo_example_comment_multi_quote` for the review. `arg-containerRelation` is the relation whose `title` is shown with each message:

   ```html
   <xf:macro id="multi_quote_macros::block"
       arg-quotes="{$quotes}"
       arg-messages="{$comments}"
       arg-containerRelation="Item"
       arg-dateKey="comment_date"
       arg-bbCodeContext="demo_comment" />
   ```

### Let people quote part of a message

With the **Enable select-to-quote** option on, selecting text in a message shows a small menu for quoting it. It uses the **Reply** link and the `js-quickReply` form from earlier, so you only have to mark the elements. If the page doesn't have that form, the menu doesn't appear.

1. On the element around the list of comments, add the handler:

   ```html
   <div class="block-container"
       data-xf-init="{{ $xf.options.selectQuotable ? 'select-to-quote' : '' }}"
       data-message-selector=".js-comment">
   ```

2. Mark the text that can be quoted, and its end:

   ```html
   <article class="message-body js-selectToQuote">
       {{ bb_code($comment.message, 'demo_comment', $comment) }}
       <div class="js-selectToQuoteEnd">&nbsp;</div>
   </article>
   ```

## Check that it worked

1. As a member who can reply, select **Reply** on a comment. The quote appears in the editor with the author's name.
2. Post the reply, and select the arrow in the quote. You go to the original comment.
3. Turn on **Enable multi-quote** and **Enable select-to-quote**. Select **Quote** on two comments, select **Insert quotes...** below the editor, then select **Quote messages**. Then select a few words of a comment and choose **Reply** in the menu that appears. Only those words are quoted.

## Related

- [Notify users watching your content](../alerts-and-email/notify-watchers.md): send an alert to the people a message quotes
- [Save drafts in your editor](./save-drafts.md): keep an unfinished reply
- [BB code](../bb-code/index.md): change or extend the code that messages are written in
