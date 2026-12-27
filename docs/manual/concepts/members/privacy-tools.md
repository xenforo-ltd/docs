---
title: Privacy and GDPR tools
description: "The tools that help you meet privacy laws: privacy policy and forced agreement, cookie consent, data portability exports, IP log clean-up and account deletion."
type: explanation
covers:
  - concept:XF:privacy-and-gdpr
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A board holds personal data about its members: email addresses, IP addresses (the network addresses they connect from), dates of birth and anything they add to their profiles. Privacy laws, such as the European Union's General Data Protection Regulation (GDPR), limit what you can do with that data and give people rights over it. XenForo has tools that help an administrator meet those duties. They don't make a board compliant by themselves, so get legal advice if you're not sure what applies to you.

## The privacy policy and terms

A new board has a **Privacy policy** page and a **Terms and rules** page, linked at the bottom of every page. Both contain general text supplied with XenForo. Read them and change what doesn't match how you run your board, or [use pages of your own](../../running/spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md).

People must agree to both when they register. If you change either one later, you can [require every member to accept the new privacy policy](../../running/spam-and-safety/terms-and-privacy/make-members-accept-an-updated-privacy-policy.md) or [the new terms](../../running/spam-and-safety/terms-and-privacy/make-members-accept-updated-terms.md). Members then can't go on using the board until they accept. XenForo records when each member accepted.

Registration can also ask for a date of birth and turn away anyone below a minimum age. See [Configure registration](../../running/members/registration-and-login/configure-registration.md).

## Cookie consent

Cookies are small pieces of data that a site stores in a visitor's browser. XenForo needs some of them, for example to keep members logged in. Others come from services you turn on, such as Google Analytics or embedded videos. The **Cookie consent** option, in **Setup > Options > [Basic options](../../reference/options/basic.md)**, decides what visitors are asked:

| Choice | Who sees it | What it does |
| --- | --- | --- |
| **Disabled** | Nobody | No message about cookies. This is the default. |
| **Simple** | Guests | A message saying that using the board means agreeing to cookies. It stays until the guest accepts it, and doesn't block anything. |
| **Advanced (Beta)** | Everyone | A panel where visitors accept all cookies, reject the optional ones or choose by type. They can change their mind later. |

With **Advanced (Beta)**, XenForo holds back features that rely on other companies' cookies until the visitor agrees to them. A video, for example, is replaced by a request for consent. If your registration form uses a CAPTCHA (a test that tells people from bots) that sets such cookies, visitors must agree before they can register.

Each choice made in the advanced panel goes in the [cookie consent log](../../running/spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md), with the date, the IP address and, for members, their name. Entries are kept for 90 days unless you change that in [Logging options](../../reference/options/logging.md). See [Set up cookie consent](../../running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md).

## Copies of a member's data

Under GDPR, people can ask for a copy of the data they gave you, in a form they can take elsewhere. This is called data portability. You can [export a member's data](../../running/spam-and-safety/terms-and-privacy/export-a-members-data.md) as a file that another XenForo board can [import](../../running/spam-and-safety/terms-and-privacy/import-a-members-data.md) to create an account for them.

The file holds the member's username, email address, time zone, date of birth, website, location, signature, **About you** text, [custom field](../content/custom-fields.md) answers and Gravatar email address (Gravatar is a service that supplies profile pictures). It doesn't include their [posts](../content/threads-and-posts.md), direct messages, uploaded files or IP addresses. If someone asks for those too, you have to collect them another way.

Members can't export their own data, so they have to ask you.

## IP addresses

XenForo records the IP address when a member registers, logs in, posts or changes their account. [Moderators](../../moderating/concepts/moderators.md) use these addresses to [find accounts that belong to the same person](../../moderating/members/shared-ip-addresses.md).

The **Delete IP usage data after:** option deletes these records once they reach a certain age. On a new board, it's on and set to 365 days. A shorter time keeps less personal data, but gives you less to go on when you investigate someone. The option is in [Logging options](../../reference/options/logging.md), along with settings for how long other logs are kept. It's an advanced option, so you may need to select **Enable advanced mode.** on that page to see it.

## Account deletion

People can also ask you to erase their data. Members can't delete their own accounts, so an administrator [deletes the member](../../running/members/users/delete-a-member.md). This can't be undone.

| Removed | Kept |
| --- | --- |
| The account: email address, password, profile, picture and settings | Threads and posts the member wrote |
| Messages that others left on the member's profile | Direct messages they sent, for the other people in the conversation |
| Records of their registration and login IP addresses | IP addresses recorded with their posts, until the option above deletes them |

The posts that stay still show the member's username. To break that link, choose **Rename this user to** when you delete the account, and XenForo puts a name such as "Deleted member 123" on everything they wrote. It can't change what people typed themselves: the old name can still appear in quotes, and posts can contain personal details. Check for those, and [delete the posts first](../../running/members/users/delete-a-member.md#delete-their-threads-and-posts-first) if they need to go.

## Privacy between members

Members have their own settings for who can see their profile details and who can contact them. See [Control your privacy](../../using/settings/control-your-privacy.md). Some staff can see past those settings: see [Moderators and member privacy](../../moderating/concepts/bypassing-member-privacy.md).

## Related

- [Set up terms, privacy and cookie consent](../../running/spam-and-safety/terms-and-privacy/index.md)
- [Set the terms and privacy policy](../../running/spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md)
- [Delete a member](../../running/members/users/delete-a-member.md)
- [Manage cookie consent](../../using/settings/manage-cookie-consent.md): what visitors see
