---
title: Two-step verification locks out an admin
description: Get back into the admin control panel when you've lost your phone or codes, or when it says you must turn on two-step verification.
type: troubleshooting
covers:
  - troubleshooting:XF:admin-locked-out-two-step
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You're an [administrator](../../concepts/groups-and-permissions/administrators.md) with the right password, but you can't get past the "Two-step verification required" page, or the [admin control panel](../../running/system/admin-control-panel/index.md) says "You must enable two-step verification to access the control panel." [Two-step verification](../../concepts/members/two-step-verification.md) asks for a second proof of who you are, such as a code from your phone. Try the fixes in order: the first ones keep your account protected.

If a member is locked out and you aren't, [turn off two-step verification for them](../../running/members/users/turn-off-two-step-verification.md).

## Before you start

You need your password. The first two sections need no other access. The third needs another administrator to help you, and the last needs access to the board's files on its server.

## Turn it on if the control panel asks for it

"You must enable two-step verification to access the control panel." means that your board requires it for your account, and you haven't set it up.

1. Select the link in the message. It opens the two-step verification page on the board.
2. Log in to the board if it asks you to, then [set up a method](../../using/account/two-step-verification.md).
3. Go back to the admin control panel and log in again.

XenForo should now ask for your second step, then open the control panel. The requirement comes from an option or a user group. To undo it, [turn off the requirement](../../running/members/registration-and-login/require-two-step-verification.md).

## Use another way to confirm it's you

- **Wait for the next code** if the app's code is refused with "The two-step verification value could not be confirmed. Please try again." The app and the server must agree on the time to within about a minute, so set your phone to update its clock automatically.
- **Select another method.** The verification page has a tab for each one you've set up. **Backup codes** takes one of the codes XenForo gave you when you turned on two-step verification.
- **Use a passkey**, which logs you in with your fingerprint, face or device PIN. If you've [added one](../../using/account/passkeys.md), go back to the login page and select **Passkey login**. There's no second step.
- **Use a trusted device.** A browser where you selected **Trust this device for 30 days** in the last 30 days needs only your password.

When you're in, open the board and [replace the method you've lost](../../using/account/two-step-verification.md), so that this doesn't happen again.

## Ask another administrator to turn it off

Any administrator with the **Manage users and moderators** admin permission can [turn off two-step verification for your account](../../running/members/users/turn-off-two-step-verification.md). If you're a [super administrator](../../concepts/groups-and-permissions/administrators.md#super-administrators), it has to be another super administrator.

You can then log in to the board with only your password. Set up two-step verification again as soon as you're in; if your board requires it, the control panel stays closed until you do. The old methods and codes can't be brought back.

## Turn it off in config.php

:::note[XenForo Cloud]
You can't edit `config.php` on XenForo Cloud. If nobody else can turn it off for you, [contact support](../../account/customer-area/contact-support.md).
:::

If you're the only administrator, you can turn off two-step verification for the whole board for a few minutes.

:::warning
While it's off, a password is enough to get into any account, so don't stop before step 3.
:::

1. [Edit `src/config.php`](../../installing/config/edit-config-php.md) and add this line:

   ```php
   $config['enableTfa'] = false;
   ```

2. Log in to the board (not the admin control panel) with your name and password. Leave the page open.

3. Delete the line from `src/config.php` and save the file. Two-step verification works again for everyone, but you stay logged in.

4. On the board, select your username (on a narrow screen, your avatar) at the top of the page, then **Password and security**.

5. Next to **Two-step verification**, select **Change**. Enter your password if the board asks for it.

6. Select **Disable two-step verification**, then **Confirm**. This removes your methods, backup codes and trusted devices for good.

7. On the same page, [set up two-step verification again](../../using/account/two-step-verification.md). Save the new backup codes somewhere other than your phone.

Log in to the admin control panel. It should ask for your new method, then open. Deleting the line in step 3 already undid the change for the rest of the board.

If your phone was stolen, also [delete any passkey](../../using/account/passkeys.md) that was on it. Turning off two-step verification doesn't remove passkeys.

## If none of these fixed it

If you see "Your account has temporarily been locked due to failed login attempts.", you've entered too many wrong codes. See [An account is locked after failed logins](./account-locked.md). For anything else, note your XenForo version and the exact message, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Use two-step verification backup codes](../../using/account/backup-codes.md)
- [Security settings in config.php](../../installing/config/security.md): more about `enableTfa`
- [You can't log in or stay logged in](./cannot-stay-logged-in.md): when two-step verification isn't the cause
