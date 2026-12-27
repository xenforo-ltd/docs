---
title: Add a password authentication scheme
description: Let members imported from another platform log in with their old passwords by adding an authentication class.
type: how-to
covers:
  - extension-point:XF:authentication-scheme
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An authentication scheme is a class that checks a password against a stored hash. If you [write an importer](./create-an-importer.md) for a platform whose hashes XenForo can't check, add a scheme for them, and imported members can log in with their old passwords. This guide is for add-on developers.

The first time a member logs in with an old password, XenForo checks it with your scheme, then stores a new hash in its own format. From then on, your scheme isn't used for that member.

## Before you start

- Use a development board that you can restore, and [back it up](../../../manual/installing/back-up-and-move/back-up.md). An import can't be removed afterward.
- [Write an importer](./create-an-importer.md). The examples continue the one in that guide, in the add-on `Demo/Example`.
- Find out exactly how the old platform hashes a password: the algorithm, where the salt goes, and any change it makes to the password first, such as escaping HTML.
- Check whether XenForo already has a scheme that fits. They're in `src/XF/Authentication`. For hashes that PHP's `password_hash()` made, such as bcrypt, use XenForo's default scheme, `XF:Core12`, with the hash under the key `hash`. You don't need a class.

## Steps

1. Create `src/addons/Demo/Example/Authentication/OldForum.php`. This example is for a platform that stores `sha1(salt + password)`:

   ```php
   <?php

   namespace Demo\Example\Authentication;

   use XF\Authentication\AbstractAuth;

   class OldForum extends AbstractAuth
   {
       public function authenticate($userId, $password)
       {
           if (!is_string($password) || $password === '' || empty($this->data))
           {
               return false;
           }

           $hash = sha1($this->data['salt'] . $password);

           return hash_equals($this->data['hash'], $hash);
       }

       public function generate($password)
       {
           throw new \LogicException('Cannot generate authentication for this type.');
       }

       public function getAuthenticationName()
       {
           return 'Demo\Example:OldForum';
       }
   }
   ```

   - **`authenticate()`** returns `true` if the password is right. `$this->data` is the array your importer stored for the member. Compare hashes with `hash_equals()`, which takes the same time whether or not they match.
   - **`generate()`** makes the data for a new password. XenForo creates new hashes with its own scheme, so an old scheme never needs this.
   - **`getAuthenticationName()`** returns the [short name](../../concepts/architecture/class-names.md) of the class: your add-on's namespace, a colon and the class name. Don't use underscores in either part, because XenForo reads them as backslashes.

2. In your importer's `stepUsers()` method, replace the `setPasswordData()` line. Pass the scheme's name and the data it needs:

   ```php
   if ($member['password_hash'])
   {
       $import->setPasswordData('Demo\Example:OldForum', [
           'hash' => $member['password_hash'],
           'salt' => $member['salt'],
       ]);
   }
   else
   {
       $import->setPasswordData('XF:NoPassword', []);
   }
   ```

   `XF:NoPassword` is for accounts with no usable password. Those members can set one with a password reset email.

Keep the add-on's files on the board after the import, until every member you care about has logged in. If the class is missing, a member who still has this scheme gets an error when they try to log in.

## Check that it worked

1. On your development board, [run the import](../../../manual/official-add-ons/importers/run-an-import.md).

2. Pick a member whose old password you know, and find their new user ID in the [import log table](../../../manual/official-add-ons/importers/import-log-table.md).

3. Run this query on your board's database:

   ```sql
   SELECT scheme_class FROM xf_user_authenticate WHERE user_id = <user-id>;
   ```

   The result is `Demo\Example:OldForum`.

4. Log in as that member with the old password.

5. Run the query again. The result is now `XF:Core12`, XenForo's own scheme.

If you see "Incorrect password. Please try again.", compare the hash your class makes with the stored one. A difference in how the old platform prepares the password is the usual cause.

## Undo the change

Before you remove the class, move the members who still depend on it to `XF:NoPassword`. Do this in an uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), so that uninstalling the add-on doesn't leave accounts that show an error when they log in:

:::danger
This deletes the old hashes. Members who haven't logged in since the import can no longer use their old password, and need a password reset email.
:::

```php
public function uninstallStep1()
{
    $this->db()->update('xf_user_authenticate', [
        'scheme_class' => 'XF:NoPassword',
        'data' => serialize([]),
    ], 'scheme_class = ?', 'Demo\Example:OldForum');
}
```

## Related

- [Imported users, merging and passwords](../../../manual/official-add-ons/importers/imported-users-and-passwords.md): what administrators and members see
- [Class names, short names and aliases](../../concepts/architecture/class-names.md)
