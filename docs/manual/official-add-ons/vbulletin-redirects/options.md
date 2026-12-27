---
title: vBulletin redirect options
description: The vBulletin redirect add-on's options, with what each one controls.
type: reference
covers:
  - option:XF301VB:import_vb_table
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The XenForo Redirects for vBulletin add-on adds this option. Administrators find it in the admin control panel at **Setup > Options > vBulletin import**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## vBulletin import log table {#import\_vb\_table}

Select the database table which holds information about your vBulletin import. It will be used to aid with URL redirections.

- **Option ID:** `import_vb_table`
- **Type:** One of the tables in your database
- **Default:** `import_table_name`, a placeholder that isn't a real table. The list shows None until you select one.
- **Read more:** [The import log table](../importers/import-log-table.md), [vBulletin link redirects](./index.md), [Set up vBulletin redirects](./set-up-redirects.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [The import log table](../importers/import-log-table.md)
- [vBulletin link redirects](./index.md)
- [Set up vBulletin redirects](./set-up-redirects.md)
- [Redirect from an old vBulletin address](./redirect-from-an-old-address.md)
- [Old vBulletin links don't redirect](./redirects-not-working.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
