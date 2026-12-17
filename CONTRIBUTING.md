# Writing for the Vitay Help Center

This guide keeps articles consistent — for human editors and for AI-assisted
edits. Mintlify ignores this file (it is not published).

## Audience split (most important rule)

Every article is written for **one** audience. Never mix them, and never
cross-link between them in "Related articles" (the one exception is under
Developers).

- **Recruiters / admins** — logged-in Vitay users. They can navigate the app,
  so articles can reference screens, buttons, and settings.
- **Candidates** — external people who received a *reference request* and use
  the public form to list their references. They have **no Vitay login**. Once
  they submit, their list is locked and the form tells them to contact the
  recruiter.
- **Reference providers** — external people asked to *give* a reference. They
  have **no Vitay login** and see only the email and the reference form.
- **Developers** — people (and AI agents) connecting software to Vitay with an
  API key. They know HTTP and JSON but not Vitay's vocabulary, and may never
  open the app.

Developer pages live in `developers/`, on the **Developers** tab. Admins create
the keys and set up webhooks in Configuration, so recruiter articles about
integrations, roles and webhooks may link to developer pages, and developer
pages may link to those articles. Candidate and reference-provider articles
never link to either.

Candidates and reference providers share the `reference-providers/` section
(folder name kept for URL stability). Their articles describe only what they can
see (the email and the form), and the default answer is: *contact the recruiter
who sent the request — their email is in the message you received.* Each
article in that section opens with a `<Note>` naming which of the two it is for;
the one exception is `link-not-working`, which deliberately covers both because
the fix is identical. Never link a candidate or reference-provider article to
recruiter docs, or vice versa.

The section opens with `start-here`, which disambiguates: "Are you a
recruiter? → go to the recruiter docs", then splits the cards into "I'm the
candidate" and "I was asked to give a reference".

## Page template

```mdx
---
title: "Send a reference request"
description: "One-line summary — drives search and SEO. Always present."
---

Short intro: what this does and who it's for (1–2 sentences).

<Note>Required role / prerequisites.</Note>

<Steps>
  <Step title="Do the first thing">…</Step>
</Steps>

![SCREENSHOT(send-request-modal): The reference request form](/images/placeholder.png)

## Troubleshooting   {/* optional; use <AccordionGroup> for multiple issues */}

## Related articles   {/* same-audience links only */}

<CardGroup cols={2}>
  <Card title="…" href="/…" />
</CardGroup>
```

Section order is always: intro → `<Note>` prerequisites → `<Steps>` →
Troubleshooting (optional) → Related articles.

### Developer reference pages

A reference page is looked up, not read from top to bottom, so it has no
`<Steps>`:

```mdx
---
title: "Retries, lists and limits"
description: "One sentence naming what can be looked up here."
---

One or two sentences: what this covers, and the rule most readers need.

## One heading per thing to look up

A sentence, then a table or a code sample.

## Related articles

{/* source: api openapi/v1.yaml; api app/controllers/... */}
```

- **Check every request, response, status and limit** against
  `openapi/v1.yaml` or the code before you write it down. Never write one from
  memory.
- **Code samples** can be pasted and run: `curl` first, the key in
  `$VITAY_API_KEY`, a sandbox key, `example.com` addresses and fictional
  names. Never put a real key, or a string shaped like a whole one, on a page.
- **Error codes:** `developers/errors.mdx` has one `### <code>` heading per
  error code, spelled exactly as the API returns it. Every API error links to
  that heading, so never rename one. Check with
  `node scripts/check-error-anchors.mjs <path to api.vitay.io>`.
- **API reference pages** are generated from `openapi/v1.yaml`, a copy of the
  same file in `api.vitay.io`. Never edit the copy. When a release changes the
  API, copy the file again and run the error check. Wrong wording in the
  reference is fixed in `api.vitay.io`.

## Conventions

- **Frontmatter:** every page has a `title` and a meaningful `description`.
  The description is a real sentence, not a keyword list.
- **Tone:** clear, friendly, second person ("you"). Short sentences. No jargon
  the reader wouldn't already know.
- **Screenshots:** every screenshot is listed in `screenshots/manifest/*.json`
  and captured by the script in `screenshots/` (see its README). Never add a
  hand-taken image. Until an image is captured, the article carries a
  placeholder that names the manifest id:
  `![SCREENSHOT(<id>): <what it shows>](/images/placeholder.png)`.
  Running `npm run apply` in `screenshots/` swaps each placeholder for
  `/images/screens/<id>.png` once that file exists. Add a screenshot only where
  it saves the reader from hunting for something (a page, a button, a form).
  Not every step needs one.
- **Steps:** use `<Steps>`/`<Step>` for anything sequential. One action per step.
- **Source pointers:** for recruiter articles whose behavior is backed by
  specific code, add an HTML comment at the bottom naming the relevant
  frontend component and/or backend model, e.g.
  `{/* source: app reference-requests modal; api app/models/reference_request.rb */}`
  This lets a future check trace doc → code.
- **Links:** use absolute paths like `/candidates-reference-requests/overview`
  (no `.mdx`).

## Voice

Write like a support person who knows the product answering a customer, not
like a brochure. These patterns make articles read as machine-written. Avoid
them:

- **Em dashes.** Use a period, a comma, or parentheses. One em dash in an
  article is a lot.
- **Throat-clearing intros.** Don't open with "This article explains…", "This
  section covers everything you need to…", or a rhetorical question. Say what
  the feature does in one sentence and start the steps.
- **Bold for emphasis.** Bold only the names of things on screen (buttons,
  tabs, fields, statuses). Not key phrases, not role names in running text.
- **Filler words:** seamlessly, effortlessly, easily, simply, just, robust,
  streamline, leverage, ensure, utilize, comprehensive, "whether you're…",
  "it's worth noting", "keep in mind that", "in order to".
- **Padding with threes.** Don't list three examples where one makes the point.
- **Explaining internals.** Describe what the reader sees and does. Leave out
  background jobs, databases, caches, and how the code decides something,
  unless the reader needs it to act.
- **Callout stacking.** One `<Note>` for prerequisites. Use `<Warning>` only for
  something that loses data or can't be undone. No `<Tip>` that restates the
  paragraph above it.
- **Restating.** Don't repeat the title in the intro, the intro in the first
  step, or the steps in a closing summary.
- **Over-long tables.** A table cell is a phrase or a short sentence. If a cell
  needs a paragraph, it belongs in prose.

Prefer the exact on-screen label over a description of it ("Click **Send
request**", not "click the button to send the request"). Use sentence case
for headings.

## Adding an article

1. Create the `.mdx` file under the right group folder.
2. Add its slug to the matching group in `docs.json` → `navigation.tabs`, under
   the **Help center** or **Developers** tab.
3. Follow the template and the audience rule above.
4. If it replaces an old help.vitay.io article, add a row to the redirect map
   (`REDIRECTS.md`).
5. Run `npx mint@latest validate` and `npx mint@latest broken-links`.

## Changelog

`changelog.mdx` is the customer-facing record of product releases. It is **not**
a log of documentation edits.

- **One `<Update>` block per release**, newest first. Props:
  - `label` — the production release date as `Month D, YYYY` (this is the anchor).
  - `description` — a one-line headline for the release.
  - `tags` — optional; e.g. `["Feature"]`, `["Fix"]`, `["Announcement"]`.
  - `rss={{ title, description }}` — **always set this**, so each release is a
    single RSS entry. Without it, Mintlify emits one RSS item per heading.
- **Group changes inside a block** under `### New`, `### Improved`, `### Fixed` —
  include only the groups that have items.
- **Customer-facing only.** New features, improvements, and user-visible fixes,
  written benefit-first in second person. Never list infra, dependency bumps,
  refactors, CI, or internal/demo changes.
- **Never edit past entries** except to fix a factual error; the changelog is a
  historical record.

### How entries get added (release ritual)

Entries are added when a release is prepped — when the `staging → master` PRs for
`api.vitay.io` and `app.vitay.io` are opened. That flow (documented in
`api.vitay.io/CLAUDE.md`) prepares a branch off `main` here, prepends one
`<Update>` block with the customer-facing subset of the release, and opens a PR
to `main`. The PR is the review gate for the wording — it is never auto-merged.
