#!/usr/bin/env node
/**
 * Checks a build's generated Wrangler config (`<dist>/hccs_www/wrangler.json`) before CI deploys it.
 *
 * The build runs repo code: the prerender imports every page, and pages can be agent-written proposals. So the deploy
 * job runs this from a trusted checkout, never from the artifact, and refuses a generated config that differs from the
 * trusted `wrangler.jsonc` in anything that decides what the Worker can reach: its name, routes, bindings, assets
 * settings, compatibility settings. See make-it-so's `specs/build-isolation.md`.
 *
 * Usage: node scripts/check-deploy.mjs <dist> [<env>]    (env: `preview`, or omitted for production)
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { unstable_readConfig } from 'wrangler'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Generated-config keys that describe the build, not the deployed Worker. */
const metadata = new Set([
  'configPath', 'userConfigPath', 'topLevelName', 'definedEnvironments', 'dev', 'jsx_factory', 'jsx_fragment',
  'python_modules', 'upload_source_maps', 'targetEnvironment',
])

/** `[]`, `{}`, `null`, `''`, `false`, or an object of only those (e.g. `{ bindings: [] }`). */
function isEmpty(v) {
  if (v === undefined || v === null || v === '' || v === false) return true
  if (Array.isArray(v)) return v.length === 0
  if (typeof v === 'object') return Object.values(v).every(isEmpty)
  return false
}

/** JSON with object keys sorted, so key order doesn't matter in comparisons. */
function canonical(v) {
  return JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]]))
    : x)
}

/**
 * What the generated config must contain, given the trusted config as Wrangler resolves it for one environment
 * (`unstable_readConfig`, which applies Wrangler's own inheritance rules).
 */
export function expectedConfig(trusted) {
  return {
    name: trusted.name,
    main: 'index.js',
    no_bundle: true,
    rules: [{ type: 'ESModule', globs: ['**/*.js', '**/*.mjs'] }],
    compatibility_date: trusted.compatibility_date,
    compatibility_flags: trusted.compatibility_flags ?? [],
    assets: { ...trusted.assets, directory: '../client' },
    routes: trusted.routes ?? [],
    observability: trusted.observability,
    preview_urls: trusted.preview_urls,
    vars: trusted.vars ?? {},
  }
}

/** Every way `generated` departs from `expected`; empty when it may be deployed. */
export function problems(generated, expected) {
  const out = []
  for (const [key, want] of Object.entries(expected)) {
    const got = generated[key] ?? (Array.isArray(want) ? [] : undefined)
    if (canonical(got) !== canonical(want)) out.push(`${key}: expected ${canonical(want)}, got ${canonical(got)}`)
  }
  for (const [key, got] of Object.entries(generated)) {
    if (key in expected || metadata.has(key) || isEmpty(got)) continue
    out.push(`${key}: expected empty, got ${canonical(got)}`)
  }
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [dist, env] = process.argv.slice(2)
  if (!dist) {
    console.error('Usage: node scripts/check-deploy.mjs <dist> [<env>]')
    process.exit(2)
  }
  const workerDir = resolve(dist, 'hccs_www')
  const generated = JSON.parse(readFileSync(join(workerDir, 'wrangler.json'), 'utf8'))
  const expected = expectedConfig(unstable_readConfig({ config: join(root, 'wrangler.jsonc'), env }))
  const found = problems(generated, expected)
  if (!existsSync(join(workerDir, expected.main))) found.push(`main: ${relative(process.cwd(), join(workerDir, expected.main))} is missing`)
  if (found.length) {
    console.error(`Refusing to deploy ${dist} (${env ?? 'production'}):`)
    for (const p of found) console.error(`  ${p}`)
    process.exit(1)
  }
  console.log(`${dist}: Worker config matches wrangler.jsonc (${expected.name})`)
}
