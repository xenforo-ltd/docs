---
title: Manage trusted devices
description: Stop a device from skipping two-step verification.
type: how-to
covers:
  - feature:XF:trusted-devices
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

A trusted device is a browser that skips the second step of [two-step verification](../../concepts/members/two-step-verification.md) when you log in, so it asks only for your password. Any member who uses two-step verification can trust their own devices, and should stop trusting one they've lost, sold or shared.

A device becomes trusted when you:

- log in with **Trust this device for 30 days** selected on the page that asks for your code. The board selects it for you if you chose to stay logged in, so clear it on a shared computer.
- [log in with a passkey](./passkeys.md) on it.

Trust lasts for at least 30 days, and up to four days longer. It belongs to one browser, so another browser on the same computer still asks for a code.

## Steps

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Password and security**.
2. Next to **Two-step verification**, select **Change**. If the board asks for your password, enter it and select **Confirm**.
3. Under **Trusted devices**, select one of these. If the section isn't there, you have no trusted devices.
   - **Stop trusting this device** affects only the browser you're using. The date its trust ends is shown above the button.
   - **Stop trusting other devices** affects every device except this one. The board doesn't list them, so you can't choose between them.

This doesn't log a device out. If you've lost one, also [change your password](./change-your-password.md), which logs out your other devices, and [delete any passkey](./passkeys.md) that was on it.

## Check that it worked

The button you selected is gone from **Trusted devices**. The next time you log in on that device, the board asks for the second step.

## Undo the change

Log in on the device again and select **Trust this device for 30 days** when you enter your code.

## Related

- [Set up two-step verification](./two-step-verification.md)
- [Use two-step verification backup codes](./backup-codes.md)
- [Log in and stay logged in](./log-in.md)
