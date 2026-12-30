import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const source = readFileSync(new URL('../scripts/build.mjs', import.meta.url), 'utf8');
const setup = () => {
  const root = mkdtempSync(join(tmpdir(), 'wiser-build-command-'));
  mkdirSync(join(root, 'scripts'));
  writeFileSync(join(root, 'scripts/build.mjs'), source);
  const tools = {
    'node_modules/typescript/bin/tsc': 'typecheck',
    'node_modules/prettier/bin/prettier.cjs': 'format',
    'node_modules/rollup/dist/bin/rollup': 'rollup',
  };
  for (const [path, name] of Object.entries(tools)) {
    mkdirSync(join(root, path, '..'), { recursive: true });
    writeFileSync(
      join(root, path),
      String.raw`
      const fs = require("node:fs");
      fs.appendFileSync("commands.jsonl", JSON.stringify({name:${JSON.stringify(name)}, args:process.argv.slice(2)})+"\n");
      if (process.env.WISER_BUILD_TEST_FAIL === ${JSON.stringify(name)}) process.exit(7);
    `,
    );
  }
  return root;
};
const commands = (root) =>
  existsSync(join(root, 'commands.jsonl'))
    ? readFileSync(join(root, 'commands.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
    : [];

test('direct build entry point formats locally and preserves channel flags', () => {
  for (const [flag, config] of [
    ['--dev', '--configDev'],
    ['--release', '--configRelease'],
    [undefined, undefined],
  ]) {
    const root = setup();
    try {
      const result = spawnSync(process.execPath, [join(root, 'scripts/build.mjs'), ...(flag ? [flag] : [])], {
        encoding: 'utf8',
        env: { ...process.env, CI: '' },
      });
      assert.equal(result.status, 0, result.stderr);
      assert.deepEqual(commands(root), [
        { name: 'format', args: ['--write', '--list-different', '.'] },
        { name: 'typecheck', args: ['--noEmit'] },
        { name: 'rollup', args: ['-c', '--bundleConfigAsCjs', ...(config ? [config] : [])] },
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }
});

test('CI checks formatting and stops before TypeScript when it fails', () => {
  const root = setup();
  try {
    const result = spawnSync(process.execPath, [join(root, 'scripts/build.mjs')], {
      encoding: 'utf8',
      env: { ...process.env, CI: 'true', WISER_BUILD_TEST_FAIL: 'format' },
    });
    assert.notEqual(result.status, 0);
    assert.deepEqual(commands(root), [{ name: 'format', args: ['--check', '.'] }]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('failed TypeScript validation stops before Rollup', () => {
  const root = setup();
  try {
    const result = spawnSync(process.execPath, [join(root, 'scripts/build.mjs'), '--dev'], {
      encoding: 'utf8',
      env: { ...process.env, CI: '', WISER_BUILD_TEST_FAIL: 'typecheck' },
    });
    assert.notEqual(result.status, 0);
    assert.deepEqual(commands(root), [
      { name: 'format', args: ['--write', '--list-different', '.'] },
      { name: 'typecheck', args: ['--noEmit'] },
    ]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('invalid or conflicting build flags fail before running tools', () => {
  for (const args of [['--dev', '--release'], ['--invalid']]) {
    const root = setup();
    try {
      const result = spawnSync(process.execPath, [join(root, 'scripts/build.mjs'), ...args], { encoding: 'utf8' });
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /Usage:/);
      assert.deepEqual(commands(root), []);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }
});
