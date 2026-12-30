import test from 'node:test';
import assert from 'node:assert/strict';
import onwarn from '../rollup.warnings.mjs';

test('only known FormatJS generated helper warnings are ignored', () => {
  const forwarded = [];
  const forward = (warning) => forwarded.push(warning);
  const known = {
    code: 'THIS_IS_UNDEFINED',
    id: '/project/node_modules/@formatjs/intl-utils/lib/src/diff.js',
    frame: '1: var __assign = (this && this.__assign) || function () {',
  };
  onwarn(known, forward);
  onwarn(
    {
      ...known,
      id: known.id.replace('diff.js', 'resolve-locale.js'),
      frame: '1: var __extends = (this && this.__extends) || (function () {',
    },
    forward,
  );
  onwarn({ ...known, id: known.id.replaceAll('/', '\\') }, forward);
  assert.equal(forwarded.length, 0);

  const actionable = [
    { ...known, code: 'UNRESOLVED_IMPORT' },
    { ...known, id: '/project/src/wiser-schedule-card.ts' },
    { ...known, id: '/project/node_modules/another-library/diff.js' },
    { ...known, frame: '1: export const value = this.value;' },
    { ...known, frame: undefined },
    { code: 'CIRCULAR_DEPENDENCY', message: 'Circular dependency' },
  ];
  for (const warning of actionable) onwarn(warning, forward);
  assert.deepEqual(forwarded, actionable);
});
