---
title: Create an advertisement
description: Place HTML ad code in an advertising position, and limit who sees it with user criteria.
type: how-to
covers:
  - acp-task:XF:create-an-advertisement
  - acp-navigation:XF:advertising
  - route:XF:admin:advertising
replaces:
  - /manual/appearance/advertising
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

An advertisement in XenForo is a piece of HTML that appears in a position you choose, such as the header or above the [posts in a thread](../../../concepts/content/threads-and-posts.md). You can paste in the code an advertising network gives you, or write your own, and choose which [user groups](../../../concepts/groups-and-permissions/user-groups.md) see it. This is a task for an administrator with the **Manage advertising** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Get the HTML for the ad from your advertising network. Use only code from a source you trust, because it runs in the browser of everyone who sees the ad.

:::note[XenForo Cloud]
If your advertising network asks for an `ads.txt` file, XenForo Cloud has an option for it. See [Customize ads.txt](../../../xenforo-cloud/files/customize-ads-txt.md).
:::

Then decide where the ad goes:

| Where the ad appears | Positions that start with |
| --- | --- |
| Every page: in the header, or around the content, sidebars or breadcrumbs (the trail of links that shows where a page is) | **Container** |
| The forum list, and **New posts** if you've made it the **Forums default page** option | **Forum overview** |
| A forum: around its thread list or the list of forums inside it | **Forum view** |
| A thread: above or below the list of messages | **Thread view** |
| Every post in a thread | **Post** |
| A member's profile, below the tabs | **Member view** |

The sidebar and sidenav positions appear only on pages that have a sidebar on the right, or side navigation on the left.

An ad in a **Post** position repeats with every post. To show it with the first post only, put this around the code:

```html
<xf:if is="$post.isFirstPost()">
	<!-- The ad's code goes here -->
</xf:if>
```

## Steps

1. In the [admin control panel](../../../concepts/board/index.md), go to **Setup > Advertising**.
2. Select **Add advertisement**.
3. Enter a **Title** to recognize the ad by. Visitors don't see it on the page.
4. Choose a **Position**, using the table under [Before you start](#before-you-start). A description of the position appears below the list.
5. Paste the ad's code into **HTML**. You can also use XenForo's [template syntax](../../../concepts/styles-and-languages/template-syntax.md) here.
6. Under **Display criteria**, choose who sees the ad. With neither box selected, everyone does. If you select both, a visitor must match both.
   - **User is a member of any of the selected user groups** shows it only to those groups. Guests are in the **Unregistered / Unconfirmed** group.
   - **User is NOT a member of any of the selected user groups** hides it from those groups. Use this for an ad-free group that members join by buying a [user upgrade](../../members/user-upgrades/create-a-user-upgrade.md).
7. Set **Display order** if there are several ads in the same position. [Lower numbers come first](../../../concepts/board/display-order.md).
8. Leave **Advertisement is active** selected, then select **Save**.

If you see an error that starts "An error occurred while compiling advertisement HTML", XenForo read part of the code as template syntax and couldn't understand it. The rest of the message says what's wrong.

## Check that it worked

Open a page that has the position, as someone the ad is for. For a guest's view, open the board in a private browser window. If the ad is missing, turn off any ad blocker in your browser and check that you match the display criteria.

By default, no ads appear on error, login and registration pages, because ads there may break your ad provider's rules. The pages are listed by [template](../../../concepts/styles-and-languages/templates.md) name in **Prevent ads showing in these templates**, below the list of ads at **Setup > Advertising**. Changing it also needs the **Manage options** admin permission.

## Undo the change

To hide an ad and keep its code, turn it off with the switch next to it at **Setup > Advertising**. To remove it for good, select the delete icon, then select **Delete**.

## Related

- [Set up cookie consent](../../spam-and-safety/terms-and-privacy/set-up-cookie-consent.md): tell visitors about cookies, which ads may use
- [Set up a widget](./set-up-a-widget.md): show a block of your own content instead
- [Add an advertising position](../../../../devs/guides/widgets/add-an-advertising-position.md): for add-on developers
