---
title: Create an API key
description: Create a guest, user or super user API key with the scopes an integration needs, and view, regenerate or disable it later.
type: how-to
covers:
  - acp-task:XF:create-an-api-key
  - acp-navigation:XF:apiKeys
  - route:XF:admin:api-keys
replaces:
  - /manual/configuration/api-keys
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An API key lets other software use your board through the [REST API](./index.md#the-rest-api-and-api-keys), XenForo's way for programs to read and change what's on it. Create one when an app, a website or a developer asks you for a XenForo API key. Only a [super administrator](../../../concepts/groups-and-permissions/administrators.md), an administrator with access to everything, can manage keys.

## Before you start

Ask the software's author, or read its documentation, to find out:

- which type of key it needs: guest, user or super user
- which scopes it needs. A scope is one part of the API, such as `thread:read` for reading threads and posts.

For a user key, choose the member it will act as. A separate member with only the [permissions](../../../concepts/groups-and-permissions/permissions.md) the software needs is safer than your own account.

## Steps

1. In the admin control panel, go to **Setup > Service providers > API keys**. If XenForo asks for your password, enter it.
2. Select **Add API key**.
3. In **Title**, enter the name of the software, so you can recognize the key later.
4. In **Key type**, choose who the software acts as. You can't change this later.
   - **Guest key**: a visitor who isn't logged in.
   - **User key**: one member. Enter their username.
   - **Super user key**: any member. It can also ignore permissions, so choose it only if the software needs it.
5. In **Allowed scopes**, leave **Selected scopes only** chosen and select the scopes the software needs. Each one has a short description. **All scopes** also includes any that are added later.
6. Leave **API key is active** selected, then select **Save**.
7. The list of keys opens, with the new key in a box above it. Copy the key into the other software, and keep it as safe as a password.

Every super administrator gets an email about the new key. They also get one when a key is regenerated or its scopes change, so an unexpected one stands out.

## Check that it worked

Use the other software, then open **Setup > Service providers > API keys** again. **Last used** now appears under the key's title. XenForo updates it at most once every 15 minutes.

If the software reports an error, its message often names the cause:

| Message | What to do |
| --- | --- |
| "API key provided in request was not found." | Copy the whole key again, using **View full key** (see [View, change or replace a key](#view-change-or-replace-a-key)). |
| "API key provided in request is no longer enabled." | Turn the key on with the switch beside it in the list. |
| "This request requires access to the following scope:" and a scope | Add that scope to the key. |

## View, change or replace a key

In the list, select the key's title. From there you can:

- see it again with **View full key**
- change its title and scopes
- replace it with **Regenerate key**, for example if someone else may have seen it. The old key stops working at once and can't be brought back, so put the new one into the software straight away.

## Undo the change

To stop a key for a while, use the switch beside it in the list. The software is refused until you turn it on again. To remove a key for good, select the delete icon beside it and confirm.

Turning off or deleting a key doesn't reverse anything the software has already done on your board.

## Related

- [Create an OAuth2 client](./create-an-oauth2-client.md): for software that acts for each member with their agreement
- [Make your first API request](../../../../devs/rest-api/make-your-first-api-request.md): for developers
- [Admin, API and payment settings in config.php](../../../installing/config/admin-api-and-payments.md): turn the whole REST API off on a self-hosted board
