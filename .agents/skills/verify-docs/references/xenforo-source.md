# Finding facts in the XenForo source

Where the facts a page relies on live in the pinned XenForo source. Both
write-docs and verify-docs use this. Paths are relative to the root of the
source checkout you were given. Write them in your ledger and report that way,
never as absolute paths.

## Add-ons

Each add-on's data is in `src/addons/<add-on ID>/_data/`, and its code in
`src/addons/<add-on ID>/`. XenForo itself is the `XF` add-on, with its code in
`src/XF/`.

| Add-on ID | Product |
| --- | --- |
| `XF` | XenForo |
| `XFMG` | XenForo Media Gallery |
| `XFRM` | XenForo Resource Manager |
| `XFES` | XenForo Enhanced Search |
| `XFI` | XenForo Importers |
| `XFAws` | Amazon S3 SDK for XenForo |
| `XF301VB` | XenForo Redirects for vBulletin |

These are the only add-ons the docs describe. The checkout holds others. Never
document or name them. Your prompt may name two of them, the add-ons behind
XenForo Cloud and the xenforo.com customer area: you may read those two
add-ons, within your skill's limits; never name them on a page.

## Where things are

| To check | Look in |
| --- | --- |
| A UI label, explanation or error message | `_data/phrases.xml` of the add-on that owns the screen: the text of `<phrase title="…">`. Search for the exact title, such as `grep -F 'title="option.boardTitle"'`. |
| An option | `_data/options.xml`, `<option option_id="…">`: `edit_format`, `data_type`, `<default_value>`, and a `<relation group_id="…">` for each option group it appears in. Its label is the `option.<id>` phrase and its explanation `option_explain.<id>`. |
| An option group | `_data/option_groups.xml`. Its title is the `option_group.<id>` phrase, and its description `option_group_description.<id>`. |
| A permission | `_data/permissions.xml`, `<permission permission_group_id="…" permission_id="…">`, with its `permission_type` and `interface_group_id`. Its label is the `permission.<group>_<id>` phrase, and the heading it's listed under is `permission_interface.<interface group>`. |
| An admin control panel path | `_data/admin_navigation.xml`: follow `parent_navigation_id` up to the top level. Each item's text is the `admin_navigation.<navigation_id>` phrase. |
| An admin permission | `_data/admin_permission.xml`, with `admin_permission.<id>` phrases. |
| Front-end navigation tabs | `_data/navigation.xml`, with `nav.<id>` phrases. |
| What a page or screen shows, and where a control sits | `_data/templates.xml`: `type="public"` for the board, `type="admin"` for the admin control panel, `type="email"` for emails. Phrases appear in templates as `{{ phrase('…') }}`. |
| A URL | `_data/routes.xml`: `route_type` is `public`, `admin` or `api`, with the `route_prefix` and the controller that handles it. |
| What happens when a form is saved or an action runs | The controller named in `routes.xml`, under `src/XF/Pub/Controller/` (board) or `src/XF/Admin/Controller/` (admin control panel), and the services and entities it calls. |
| Style properties | `_data/style_properties.xml` and `_data/style_property_groups.xml`, with `style_prop.<name>` and `style_prop_group.<name>` phrases. |
| BB codes, cron entries, widgets | `_data/bb_codes.xml`, `_data/cron.xml` (with `cron_entry.<id>` phrases), `_data/widget_definitions.xml`. |
| Code events | `_data/code_events.xml`, with the event's description. |
| `config.php` keys and their defaults | The defaults set in `src/XF/App.php`. `src/config.php.default` is the starting file. |
| CLI commands | `src/XF/Cli/Command/` and each add-on's `Cli/Command/`: the name and description set in `configure()`. |
| Server requirements | The installer's requirement checks: `getRequirementErrors()` and `getRequirementWarnings()` in `src/XF/Install/Helper.php`. |

## The generated data

`data/2.3/` in the docs repository is generated from this source, with titles
taken from the phrases. Use it to find things fast. When it disagrees with the
XML, or an item is in its `missingPhrases` list or has a `defaultRaw` value,
the XML is the source: check there, and report the difference.

## Near misses

- **Data isn't always what the screen shows.** An option, option group or
  navigation entry can be marked `advanced`, `debug_only` or
  `development_only`, and an edit form can be built in a template or callback
  rather than from the XML. Before saying where something is, check how its
  screen is built.
- **The phrase isn't always the one used.** A template can use a different
  phrase, or build the text from several. Check the template for a label the
  reader looks for on screen.
- **A default in `options.xml`** is what a new board starts with. The installer
  or an upgrade can set another value.
- **Version.** When something may be new since XenForo 2.3.14, compare with
  the last 2.3 release tag, the `baseTag` in `data/2.3/source.json`, using
  `git -C <source> show <baseTag>:<path>`. Read; never check out another
  commit.
- **Add-on phrases.** An add-on's labels are in its own `_data/phrases.xml`, not
  in `XF`'s.
