---
title: Style property groups
description: The groups of style properties in every style, and what each group controls.
type: reference
covers:
  - style-property:XF:avatar
  - style-property:XF:basic
  - style-property:XF:bbCode
  - style-property:XF:block
  - style-property:XF:borderSpacing
  - style-property:XF:button
  - style-property:XF:color
  - style-property:XF:content
  - style-property:XF:dataList
  - style-property:XF:email
  - style-property:XF:fonts
  - style-property:XF:footer
  - style-property:XF:form
  - style-property:XF:headerNav
  - style-property:XF:inlineMod
  - style-property:XF:input
  - style-property:XF:member
  - style-property:XF:menu
  - style-property:XF:message
  - style-property:XF:misc
  - style-property:XF:nodeList
  - style-property:XF:overlay
  - style-property:XF:page
  - style-property:XF:pageNav
  - style-property:XF:palette
  - style-property:XF:rte
  - style-property:XF:tab
  - style-property:XF:tooltip
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[Style properties](../concepts/styles-and-languages/style-properties.md) are the settings of a style, such as its colors and spacing, sorted into groups. These are the groups XenForo includes. Administrators find them in the admin control panel at **Appearance > Styles & templates > Style properties**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Group | Description | Group ID | Read more |
| --- | --- | --- | --- |
| Avatars | Avatars are graphical representations of users. Some users may upload their own images, while others will use the default letter-based imagery. Styling for both of these types is controlled here. | `avatar` | |
| Basic options | Defines the location of various commonly-used assets etc. | `basic` | [Change the logo and favicon](../running/appearance/styles/change-the-logo.md), [Style properties](../concepts/styles-and-languages/style-properties.md) |
| BB code elements | This section contains properties and options relating to BB codes used to style messages and other user-generated content. | `bbCode` | |
| Blocks | Most content within XenForo is presented within a structure of 'blocks', which wrap content in a collection of HTML boxes, allowing very flexible styling. Settings controlling those boxes are located here. | `block` | |
| Borders and spacing | Settings controlling the thickness and color of structural borders, as well as global settings for element spacing and padding. | `borderSpacing` | |
| Buttons | Various text-button types are in use within XenForo but all share common styling properties, which are located here. | `button` | |
| Basic colors | These settings define the colors that will be used throughout the system for specific content or structure types. For consistency and ease of editing, the colors used should come primarily from the Color Palette. | `color` | [Change your style's colors](../running/appearance/styles/change-the-colors.md) |
| Content areas | The styling for content areas, namely those areas on which dynamic information is presented, is controlled here. | `content` | |
| Data lists | Data lists are used to display content organized into rows and columns (tabular content). | `dataList` | |
| Emails | Basic settings for HTML email styling are included here. | `email` | |
| Typography | Settings controlling the style and size of text within the system. | `fonts` | [Customize style properties](../running/appearance/styles/customize-style-properties.md) |
| Footer | The lower elements of public-facing pages are controlled here, including the footer background and text styling. | `footer` | |
| Forms | Styling for form structural elements, such as form headers, label columns etc., as well as dimensions for elements within differing viewport sizes, are housed here. | `form` | |
| Header and navigation | The upper elements of public-facing pages are controlled with these settings, including navigation tabs and the header logo. | `headerNav` | |
| Inline moderation | Inline moderation allows moderators to take actions against multiple pieces of content simultaneously. It may also be exposed to members via systems like direct messages. | `inlineMod` | |
| Inputs | Individual form controls - primarily text boxes, are styled here, including focused and disabled variants. | `input` | |
| Member profiles | Elements for the special page on which the full information for a user is displayed are styled here. | `member` | |
| Popup menus | Most popup menus within the system share common styling attributes, which are located here. | `menu` | |
| Messages | The various elements that combine to form the main message block, including the message itself, the user info block and the signature, are controlled here. | `message` | |
| Miscellaneous | Various settings that don't fit elsewhere are included here, including badges, chips and animation parameters. | `misc` | |
| Node/forum list | Specific styling elements for the hierarchical list of forums, pages etc. are included here. | `nodeList` | |
| Overlays | Common styling controls for the various overlays (windows of content that open over the top of the rest of the page) are found here. | `overlay` | |
| Page setup | Settings related to the layout of pages and how they respond to different viewport sizes. Also styling for some universal elements. | `page` | |
| Page numbers | Controls the appearance of controls used to jump to numbered pages. | `pageNav` | |
| Color palette | This defines the base set of colors that your site will use. Specific usages of these colors can be defined within individual groups. | `palette` | [Change your style's colors](../running/appearance/styles/change-the-colors.md), [Turn on light and dark style variations](../running/appearance/styles/turn-on-style-variations.md) |
| Rich text editor | The rich text (or WYSIWYG) editor is the preferred method of entering text for messages posted to the forum. Various parts of the editor can be styled with the settings in this group. | `rte` | |
| Tabs | Standalone tabs - those that are not part of the main page navigation, are controlled here. | `tab` | |
| Tooltips | Tooltips are (usually) small hints that appear when the mouse pointer hovers over page elements that may require additional information to convey their purpose or content. | `tooltip` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Customize style properties](../running/appearance/styles/customize-style-properties.md)
- [Change your style's colors](../running/appearance/styles/change-the-colors.md)
- [Style properties](../concepts/styles-and-languages/style-properties.md)
- [Change the logo and favicon](../running/appearance/styles/change-the-logo.md)
- [Turn on light and dark style variations](../running/appearance/styles/turn-on-style-variations.md)
- [Make the board installable as an app](../running/system/board-settings/make-the-board-installable.md)
- [Reference](./index.md)
