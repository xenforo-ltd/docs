---
title: Add a Q&A CAPTCHA question
description: Write the questions and accepted answers used by the question-and-answer CAPTCHA.
type: how-to
covers:
  - acp-task:XF:add-a-qa-captcha-question
  - acp-navigation:XF:qAndACaptcha
  - route:XF:admin:captcha-questions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The question & answer (Q&A) CAPTCHA asks guests a question you wrote before they can register. It's one of the [CAPTCHA types](./set-up-captcha.md) you can use to keep out automated programs (bots). It works well on a [board](../../../concepts/board/index.md) about one subject, where genuine members know something a bot doesn't. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Setup > Q&A CAPTCHA**.
2. Select **Add question**.
3. In **Question**, enter a question of up to 250 characters that your future members can answer without help. For a gardening board: "What color are the leaves of a healthy lawn?"
4. In **Correct answer(s)**, enter an answer. Another empty box appears each time you fill one in, so add every reasonable version, such as `4` and `four`. A guest has to match one of them exactly. Capital letters make no difference, except for accented and non-Latin letters: add their capital and small forms as separate answers.
5. Leave **Question is active** selected.
6. Select **Save**.
7. Repeat for a few more questions. XenForo picks an active one at random each time.
8. If you aren't using this CAPTCHA yet, [select it](./set-up-captcha.md): **Use question & answer CAPTCHA**.

The question can contain HTML, such as a link or bold text. To show a `<` character, enter `&lt;`.

A spammer who learns an answer can teach it to a bot. If spam accounts increase, replace your questions.

## Check that it worked

Open your board in a private browser window and select **Register** at the top of the page. One of your questions is on the form. If it shows "N/A" instead, there's no active question and nobody can register.

## Undo the change

Go to **Setup > Q&A CAPTCHA**. On the **Question and answer CAPTCHAs** page, use the switch beside a question to stop using it, or the delete icon to remove it. If it's your last active question, first choose another CAPTCHA type, or guests won't be able to register.

## Related

- [Set up CAPTCHA](./set-up-captcha.md)
- [Set up spam checks](./set-up-spam-checks.md)
- [Stop spam](./index.md)
