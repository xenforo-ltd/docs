---
title: Ban, discourage and warn members
description: How bans, discouragement and warnings differ, when to use each, and the guides for setting them up.
type: explanation
covers:
  - concept:XF:banning
  - concept:XF:discouragement
replaces:
  - /manual/users/discipline
  - /manual/users/discipline/discouragement
  - /manual/users/discouragement
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

When a member breaks the rules of your [board](../../../concepts/board/index.md), or a visitor causes trouble, XenForo gives you three responses. A warning records that a member broke a rule, and warnings can add up to a penalty. Discouragement makes the board slow and unreliable for someone, without telling them why. A ban shuts them out. These guides are for administrators, who set all three up in the [admin control panel](../../system/admin-control-panel/index.md) under **Users > User discipline**. Moderators can warn and ban members from the board itself, if they have [permission](../../../concepts/groups-and-permissions/permissions.md).

## How bans work

You can ban a member, an email address or an IP address (the number that identifies an internet connection). Each one stops something different:

| Ban | What it stops | What it doesn't stop |
| --- | --- | --- |
| Member | Using the board with that account | Reading the board as a guest (a visitor who isn't logged in), or registering another account |
| Email address | Registering with a matching address, or changing to one | Members who already use a matching address |
| IP address | Opening the board from that address, for members and guests alike | The same person using another connection |

A banned member who is logged in sees "You have been banned." in place of almost every page, with the reason and end date if there are any. The ban can be permanent or end on a date. Administrators and moderators can't be banned.

A ban doesn't remove anything the member has posted. It takes them out of the member lists, and they stop getting alerts. If the ban is permanent, only staff with the **Bypass user privacy** permission can open their profile. A ban isn't the same as a disabled account: see [User states](../../../concepts/members/user-states.md).

## When someone keeps coming back

A ban stops an account, not the person, and nothing in XenForo can keep out someone who uses a different email address and connection each time. You can make it much harder:

- **Find their other accounts** with [Shared IPs](../../../moderating/members/shared-ip-addresses.md), then [ban each one](./ban-a-member.md). People in one household or office can share an address, so a match isn't proof.
- **Hold registrations from their connection.** By default, XenForo holds a new registration for [approval](../../../moderating/approvals/approve-new-members.md) if a banned member used the same IP address in the last 7 days. To look back further, change **Manually approve registration if user shares IP used by a banned or rejected user in last:** in the [spam management options](../spam/set-up-spam-checks.md#check-registrations).
- **Ban what they reuse:** their [email address or its domain](./ban-an-email-address.md), or their [IP address](./ban-an-ip-address.md) if nobody else uses it.
- **Approve every new member by hand** until they give up, with **Enable manual approval** in [Configure registration](../../members/registration-and-login/configure-registration.md).
- **Discourage them instead**, as the next section describes, so that they don't know they've been caught.

## How discouragement works

Discouragement is meant to make a troublemaker give up and leave by themselves. A ban announces itself, so a determined person may register again. A discouraged person only sees a board that works badly.

You can discourage a member, or everyone at an IP address. With the default settings, this is what they get:

- a wait of 5 to 20 seconds before every page
- a 15% chance of being sent to the board's home page instead of the page they asked for
- a 15% chance of a blank page
- a 40% chance of finding search turned off
- a wait 10 times longer than usual between messages, which makes it 5 minutes

They can still read and post, so discouragement doesn't protect other members from what they write. Use a ban if it has to stop now. You can change each effect in the [user discouragement and discipline options](../../../reference/options/user-discouragement-and-discipline.md).

## How warnings fit in

A moderator gives a warning, which can carry points that expire after a time. You decide which warnings they can choose from, and what happens when a member's points reach a level: a ban, discouragement or extra [user groups](../../../concepts/groups-and-permissions/user-groups.md). See [Warnings](../../../moderating/warnings/index.md) for how points add up.

## Ban someone

- [Ban a member in the control panel](./ban-a-member.md)
- [Ban an email address](./ban-an-email-address.md): one address, or a whole domain
- [Ban an IP address](./ban-an-ip-address.md): one address, or a range
- [Edit or lift a ban](../../../moderating/members/lift-a-ban.md)

## Discourage someone

- [Discourage a member](./discourage-a-member.md)
- [Discourage an IP address](./discourage-an-ip-address.md)

## Set up warnings

- [Create a warning type](./create-a-warning-type.md): a ready-made warning for moderators to give
- [Create a warning action](./create-a-warning-action.md): an automatic penalty at a number of points

## Related

- [Ban a member from their profile](../../../moderating/members/ban-a-member.md): how moderators do it from the board
- [Warn a member for content](../../../moderating/warnings/warn-for-content.md)
- [Ban a member from replying to a thread](../../../moderating/threads/reply-ban-a-member.md): when the problem is in one thread
- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md): ban a spammer and remove what they posted in one go
