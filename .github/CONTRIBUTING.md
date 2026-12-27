# Contributing

Thank you for helping improve the XenForo documentation.

## Report an error

Open an [issue](https://github.com/xenforo-ltd/docs/issues) when a page is
wrong, out of date, missing or hard to follow, or when the site itself has a
problem. Search the existing issues first.

For a content problem, include the page URL, what's wrong, and what you expected
or know to be correct, with the XenForo version you checked it on. Don't include
private board data, tokens or passwords.

This repository is for the documentation only. For product help, bugs or
feature requests, use the [XenForo community](https://xenforo.com/community/).
Report security concerns privately, as described in [SECURITY.md](SECURITY.md).

## Propose a fix

Open a pull request for a correction or a site bug fix. Keep each pull request
to one change. Discuss new pages, changes to navigation, and configuration or
styling changes in an issue first.

Every page follows the [style guide](STYLE_GUIDE.md). Read it before changing a
page, in particular:

- [Page types](STYLE_GUIDE.md#page-types): every page is one of `tutorial`,
  `how-to`, `troubleshooting`, `explanation` or `reference`, and starts from
  its [template](templates/).
- [Front matter](STYLE_GUIDE.md#front-matter): what `type`, `covers`,
  `replaces` and `verified` mean.
- [Facts](STYLE_GUIDE.md#facts): the docs describe XenForo 2.3, as the
  software shows it. In your pull request, say how you know a change is right:
  the XenForo version, and what you checked it on.

You can edit a page on GitHub for a small correction. A local build isn't
needed for a typo fix. To preview changes locally, install pnpm as described in
the [README](../README.md), then run:

```sh
pnpm install
pnpm start
```

Before you open the pull request, run the checks:

```sh
pnpm lint
pnpm test
pnpm build
```

In your pull request, report the checks you ran. Pull requests are also checked
automatically.

## Project structure

- `docs/manual/` contains the administrator manual, and `docs/devs/` the
  developer documentation. Pages are `.md` files. Use `.mdx` only when a page
  needs a React component.
- `static/api/openapi.json` is the source for the REST API reference. Don't edit
  the generated files in `docs/api/`; `pnpm start` and `pnpm build` regenerate
  them.
- `data/` contains generated data. Don't edit it by hand.
- `static/` contains static assets and JSON schemas, and `src/` contains site
  components and UI code.
- The root contains the site configuration. [AGENTS.md](../AGENTS.md) describes
  the layout, the commands and the checks in full.

Sidebars are generated from the folder structure, so adding a page doesn't need
a change to `sidebars.ts`.

## Contribution terms

Write content in US English and follow the usual
[rules for user-generated content](https://xenforo.com/community/help/terms/).
By submitting documentation, you agree that it may be included in the published
documentation, and that XenForo or another contributor may later modify or
remove it without contest. You agree that the documentation content you submit
will ultimately be owned by XenForo Ltd.

See the [project license](../LICENSE) and the
[Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to abide by
the Code of Conduct.
