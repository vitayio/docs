# Documentation project instructions

This is Vitay's help center and developer documentation, built on
[Mintlify](https://mintlify.com). Pages are MDX files with YAML frontmatter, and
navigation lives in `docs.json`.

**Read `CONTRIBUTING.md` before writing or editing a page.** It
has the audience rule, the page templates, the voice rules, the screenshot
process and the changelog rules. This file covers what an agent needs on top.

## Where things are

| Path | What it holds |
|---|---|
| `getting-started/`, `account-configuration/`, `candidates-reference-requests/`, `feedback/`, `reports-lead-generation/`, `integrations/`, `security-it/` | Articles for recruiters and admins |
| `reference-providers/` | Articles for candidates and reference providers, who have no login |
| `developers/` | Guides for people using the API or the MCP server |
| `openapi/v1.yaml` | Copy of the API's OpenAPI document. Generates the API reference. Never edit it here |
| `changelog.mdx` | Product releases, one entry each. Not a log of documentation edits |
| `screenshots/` | The script and manifest that capture every image |

## Check facts in the code

Product behavior comes from two other repositories: `api.vitay.io` (Rails) and
`app.vitay.io` (Angular). On-screen labels are in the `en.json` files of
`app.vitay.io`. The comment at the bottom of an article names the code it was
checked against. If you can't confirm a statement, leave it out or ask. Don't
guess.

## Commands

```sh
npx mint@latest dev            # preview at localhost:3000
npx mint@latest validate       # the build, with warnings as errors
npx mint@latest broken-links
node scripts/check-error-anchors.mjs ../api.vitay.io   # every API error code has its heading
npm --prefix screenshots run check                     # placeholders match the manifest
```

## Terminology

| Use | For | Not |
|---|---|---|
| candidate | The person being hired | applicant |
| reference | The person who answers about the candidate, and their answers | referee, referrer |
| reference request | What a recruiter sends a candidate in the app | |
| reference check | The same thing in the API and developer pages (`reference_checks`), followed to the end | |
| question set | The questions a reference or candidate answers | questionnaire, template (a template is Vitay's starting point for a set) |
| Admin | The role with every permission. Older articles and some screens say "root recruiter" | superuser |
| assigned user | The user a candidate belongs to | owner |
| account, sub-account | A customer's space in Vitay, and one under it | tenant. "Hiring firm" is the name in the code |
| sandbox account | The test account sandbox API keys work in | demo account, which is a sales trial |
| Recycle Bin | Where removed candidates wait | trash, archive |

## Style

- Second person, active voice, one idea per sentence, sentence case headings.
- Bold for names on screen, exactly as they appear: Click **Settings**.
- Code formatting for commands, paths, fields and values.
- Very few em dashes, and no filler words. CONTRIBUTING.md lists them.

## Content boundaries

- Don't document Vitay's internal admin panel, feature switches only Vitay staff
  can change (say "contact hello@vitay.io"), infrastructure, or unreleased work.
- Never publish a real API key, customer name, candidate or reference.
- Don't link candidate or reference-provider articles to the rest of the site.
- Don't edit past changelog entries, and don't add one for a documentation edit.
- Open a pull request to `main`. Never push to `main` or merge.
