// Every API error links to https://help.vitay.io/developers/errors#<code>, so
// developers/errors.mdx needs a heading that is exactly the code for each one.
//
//   node scripts/check-error-anchors.mjs [path to an api.vitay.io checkout]
//
// Codes come from openapi/v1.yaml and, when a checkout is given, also from the
// code that raises them (some, like route_not_found, aren't in the document).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const codes = new Map();
const add = (code, from) => codes.set(code, [...(codes.get(code) ?? []), from]);

const spec = readFileSync(join(root, 'openapi/v1.yaml'), 'utf8');
for (const [, code] of spec.matchAll(/developers\/errors#([a-z_]+)/g)) {
  if (!codes.has(code)) add(code, 'openapi/v1.yaml');
}

const api = process.argv[2];
if (api) {
  const files = (path) => statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => files(join(path, name)))
    : [path];
  const raised = [/\bcode: '([a-z_]+)'/g, /Refused\.new\(\s*'([a-z_]+)'/g, /^\s*\[:([a-z_]+),/gm];
  for (const dir of ['app/controllers/api/platform', 'app/controllers/concerns/api/platform']) {
    for (const file of files(join(api, dir))) collect(file, raised);
  }
  collect(join(api, 'app/services/sandbox/simulator.rb'), raised);
  collect(join(api, 'app/services/public_api/candidate_upsert.rb'), [/status: :conflict, code: '([a-z_]+)'/g]);
}

function collect(file, patterns) {
  const source = readFileSync(file, 'utf8');
  for (const pattern of patterns) {
    // `code: 'invalid'` and `'taken'` are codes of one field in errors[], not of a problem.
    for (const [, code] of source.matchAll(pattern)) {
      if (!['invalid', 'taken'].includes(code)) add(code, file.slice(api.length + 1));
    }
  }
}

const page = readFileSync(join(root, 'developers/errors.mdx'), 'utf8');
const headings = new Set([...page.matchAll(/^### ([a-z_]+)$/gm)].map(([, code]) => code));
const missing = [...codes.keys()].filter((code) => !headings.has(code));
const extra = [...headings].filter((code) => !codes.has(code));

console.log(`${codes.size} codes, ${headings.size} headings`);
for (const code of missing) console.log(`missing: ${code} (${[...new Set(codes.get(code))].join(', ')})`);
for (const code of extra) console.log(`no code found for heading: ${code}${api ? '' : ' (pass an api.vitay.io checkout to check the code too)'}`);
process.exitCode = missing.length || (api && extra.length) ? 1 : 0;
