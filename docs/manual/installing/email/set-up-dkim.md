---
title: Set up DKIM email authentication
description: Sign your board's email so that receiving servers can check it came from your domain, and add the DNS record this needs.
type: how-to
covers:
  - acp-task:XF:setup-dkim
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

DomainKeys Identified Mail (DKIM) adds a signature to each email your board sends. Receiving mail servers check it against a DNS record on your domain to confirm that the email really came from you, which makes it less likely to be treated as forged. You need to be an administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md), and able to add DNS records for your domain.

## Before you start

- [Set up outgoing email](./set-up-outgoing-email.md) first. **Default email address** must be at the domain you want to sign for. XenForo doesn't sign email sent from any other domain.
- If you send through an email service, check whether it already signs your email with DKIM for your domain. If it does, you don't need XenForo to.
- Your server needs the `openssl` PHP extension. If it's missing, XenForo shows an error in place of the **Enable** button.

:::note[XenForo Cloud]
On XenForo Cloud, this option isn't shown while your board uses the default **Email transport method**. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Steps

1. In the admin control panel, go to **Setup > Options > Email options**.
2. Find **DKIM email authentication**. If it isn't there, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. Select **Enable**.
4. In **Domain**, check that XenForo has filled in the part of your **Default email address** after the `@`, such as `example.com`. The two must match exactly.
5. Select **Proceed...**. XenForo shows the **Type**, **Name** and **Value** of a DNS record.
6. Copy the **Name** and **Value** somewhere safe before you close this window. XenForo doesn't show them again.
7. Where you manage your domain's DNS, add a `TXT` record with that name and value. Your domain registrar or host can tell you how.
   - The name is relative to the domain from step 4. For `example.com`, the full name is `<name>.example.com`. Many DNS providers add the domain for you, so you enter only the name.
   - The value must match exactly, including its spaces.
8. Back in XenForo, select **Confirm**.

XenForo looks for the record straight away. DNS changes can take up to 24 hours to appear, so if it isn't there yet, XenForo tries again several times over about a day and a half. It doesn't sign any email until it finds the record.

## Check that it worked

Go back to **Setup > Options > Email options**. **DKIM email authentication** shows one of these messages:

- "XenForo is signing your outgoing emails with DKIM." It's working.
- "Attempting to verify your DNS record", followed by a note about the 24 hours. XenForo hasn't found a matching record yet. Check the record, then come back later.
- "We were unable to verify the DNS record. Please try the setup process again." XenForo has stopped trying. Select **Change** and repeat the steps from step 4.

Each time you repeat the setup, XenForo creates a different name and value. Add the new record in place of the old one. Email isn't signed until XenForo finds it.

## Undo the change

Under **DKIM email authentication**, select **Disable**. XenForo stops signing email at once. You can then delete the DNS record. To turn DKIM on again, you need to add a new record.

## Related

- [Test outbound email](./test-outbound-email.md)
- [Email goes to spam](../../troubleshooting/email/email-goes-to-spam.md)
- [How XenForo sends email](../../concepts/system/email.md)
