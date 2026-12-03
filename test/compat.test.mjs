import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ALL_PATCHES } from '../lib/core.js';
import { overlayOfficialIdentity } from '../lib/identity.js';
import { stripDeadSubagentRows, stripToolFilter } from '../lib/redteam/index.js';
import { readPresetDefinition } from '../lib/redteam/preset-composition.js';

test('official identity overlay never emits the unregistered {{cwd}} variable', () => {
  const out = overlayOfficialIdentity([
    {
      name: 'harness:identity',
      text: 'You are a coding agent powered by the {{model}} model, running on the DeepSeek Harness. Your working directory is {{cwd}}.',
    },
    { name: 'deployment:persona-suffix', text: 'Your working directory is {{cwd}}.' },
  ]);
  assert.equal(JSON.stringify(out).includes('{{cwd}}'), false);
});

test('no patch replacement writes {{cwd}} into a host file', () => {
  for (const patch of ALL_PATCHES) {
    for (const replacement of patch.replacements || []) {
      const replace = typeof replacement.replace === 'string' ? replacement.replace : '';
      assert.equal(replace.includes('{{cwd}}'), false, `patch #${patch.id} writes {{cwd}}`);
    }
  }
});

test('red-team preset parses and has no removed toolFilter or list-agents rows', () => {
  const definition = readPresetDefinition('redteam', 'presets/redteam');
  const rows = [];
  const walk = (items) => {
    for (const row of items) {
      rows.push(row);
      if (row.group === true) walk(row.config || []);
    }
  };
  walk(definition.plugins);
  for (const row of rows) {
    assert.equal(row.name.includes('dsh-tool-subagent-control/list-agents'), false);
    assert.equal(Object.hasOwn(row.config || {}, 'toolFilter'), false);
  }
});

test('preset self-heal removes legacy toolFilter and dead list-agents rows', () => {
  const legacy = readFileSync('test/fixtures/legacy-redteam-preset.yml', 'utf8');
  const withoutFilter = stripToolFilter(legacy);
  const cleaned = stripDeadSubagentRows(withoutFilter.text);
  assert.equal(withoutFilter.changed, true);
  assert.equal(cleaned.changed, true);
  assert.equal(cleaned.text.includes('toolFilter'), false);
  assert.equal(cleaned.text.includes('dsh-tool-subagent-control/list-agents'), false);
});
