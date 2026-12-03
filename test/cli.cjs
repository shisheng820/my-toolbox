// Run with: node test/cli.cjs . No CDN access is required.
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');
const root = resolve(__dirname, '..');
function run(args) {
  return spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', timeout: 3000 });
}
assert.equal(run(['bin/index.js', '--version']).stdout.trim(), require('../package.json').version);
for (const entry of [['bin/index.js', 'st'], ['bin/speedtest.js']]) {
  for (const invalid of ['0', '-2', 'oops', '3abc', '1.5', '9007199254740992', '']) {
    const result = run([...entry, '-t', invalid]);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /正整数/);
    assert.doesNotMatch(result.stdout, /CDN/);
  }
  assert.equal(run([...entry, '-t']).status, 1);
}
console.log('CLI version and duration checks passed');
