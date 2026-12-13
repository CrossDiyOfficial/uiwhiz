import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const repo = resolve(new URL('..', import.meta.url).pathname);
const components = readdirSync(join(repo, 'components'), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)
  .sort();
const result = spawnSync(process.execPath, [join(repo, 'tests/validate-component.mjs'), ...components], {
  cwd: repo,
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
