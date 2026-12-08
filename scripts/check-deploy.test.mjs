import { describe, expect, test } from 'vitest'
import { expectedConfig, problems } from './check-deploy.mjs'

/** The trusted config as `unstable_readConfig` resolves it, for production and for `env.preview`. */
const trusted = {
  name: 'hccs-www',
  main: '/repo/worker/index.ts',
  compatibility_date: '2026-11-01',
  compatibility_flags: [],
  assets: { binding: 'ASSETS', html_handling: 'auto-trailing-slash', not_found_handling: '404-page' },
  routes: [{ pattern: 'new.hccs.dev', custom_domain: true }],
  observability: { enabled: true },
  preview_urls: true,
  vars: {},
}
const trustedPreview = { ...trusted, name: 'hccs-www-preview', routes: [] }

/** A generated `dist/hccs_www/wrangler.json`, as `@cloudflare/vite-plugin` writes it (abridged). */
function generated(overrides = {}) {
  return {
    name: 'hccs-www-preview',
    main: 'index.js',
    no_bundle: true,
    rules: [{ type: 'ESModule', globs: ['**/*.js', '**/*.mjs'] }],
    compatibility_date: '2026-11-01',
    compatibility_flags: [],
    assets: { binding: 'ASSETS', html_handling: 'auto-trailing-slash', not_found_handling: '404-page', directory: '../client' },
    routes: [],
    observability: { enabled: true },
    preview_urls: true,
    vars: {},
    configPath: '/home/runner/work/www/www/wrangler.jsonc',
    topLevelName: 'hccs-www',
    definedEnvironments: ['preview'],
    dev: { ip: 'localhost' },
    d1_databases: [],
    r2_buckets: [],
    durable_objects: { bindings: [] },
    queues: { producers: [], consumers: [] },
    ...overrides,
  }
}

describe('problems', () => {
  test('accepts a preview build that matches the trusted preview config', () => {
    expect(problems(generated(), expectedConfig(trustedPreview))).toEqual([])
  })

  test('accepts a production build that matches the trusted production config', () => {
    const prod = generated({ name: 'hccs-www', routes: [{ custom_domain: true, pattern: 'new.hccs.dev' }] })
    expect(problems(prod, expectedConfig(trusted))).toEqual([])
  })

  test('refuses a production build deployed as a preview', () => {
    const prod = generated({ name: 'hccs-www', routes: [{ pattern: 'new.hccs.dev', custom_domain: true }] })
    expect(problems(prod, expectedConfig(trustedPreview))).toEqual([
      'name: expected "hccs-www-preview", got "hccs-www"',
      'routes: expected [], got [{"custom_domain":true,"pattern":"new.hccs.dev"}]',
    ])
  })

  test('refuses an added route', () => {
    expect(problems(generated({ routes: [{ pattern: 'hccs.dev/*', zone_name: 'hccs.dev' }] }), expectedConfig(trustedPreview))).toEqual([
      'routes: expected [], got [{"pattern":"hccs.dev/*","zone_name":"hccs.dev"}]',
    ])
  })

  test('refuses an added binding', () => {
    const r2 = [{ binding: 'DATA', bucket_name: 'ctbk' }]
    expect(problems(generated({ r2_buckets: r2 }), expectedConfig(trustedPreview))).toEqual([
      'r2_buckets: expected empty, got [{"binding":"DATA","bucket_name":"ctbk"}]',
    ])
  })

  test('refuses a binding nested in an otherwise-empty section', () => {
    const queues = { producers: [{ binding: 'Q', queue: 'jobs' }], consumers: [] }
    expect(problems(generated({ queues }), expectedConfig(trustedPreview))).toEqual([
      'queues: expected empty, got {"consumers":[],"producers":[{"binding":"Q","queue":"jobs"}]}',
    ])
  })

  test('refuses a key it doesn\'t know, unless empty', () => {
    expect(problems(generated({ some_new_binding: [{ binding: 'X' }], other_new_key: [] }), expectedConfig(trustedPreview))).toEqual([
      'some_new_binding: expected empty, got [{"binding":"X"}]',
    ])
  })

  test('refuses changed assets settings and vars', () => {
    const assets = { binding: 'ASSETS', html_handling: 'auto-trailing-slash', not_found_handling: '404-page', directory: '../client', run_worker_first: true }
    expect(problems(generated({ assets, vars: { API: 'https://example.org' } }), expectedConfig(trustedPreview))).toEqual([
      'assets: expected {"binding":"ASSETS","directory":"../client","html_handling":"auto-trailing-slash","not_found_handling":"404-page"}, '
      + 'got {"binding":"ASSETS","directory":"../client","html_handling":"auto-trailing-slash","not_found_handling":"404-page","run_worker_first":true}',
      'vars: expected {}, got {"API":"https://example.org"}',
    ])
  })
})
