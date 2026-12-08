import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const raw = await readFile(new URL('../seats/seat-events.ndjson', import.meta.url), 'utf8');
const sample = raw.trimEnd().split('\n').map(line => JSON.parse(line));

test("设备、窗口与输入法事件的输入引用和基本边界", () => {
  assert.ok(sample.some(event => event.k === 'key' && sample.some(device => device.k === 'device' && device.id === event.id && device.boot === event.boot)));
  assert.ok(sample.filter(event => event.k === 'focus').every(event => sample.some(window => window.k === 'window' && window.surface === event.surface)));
  assert.ok(sample.some(event => event.k === 'composition' && event.phase === 'prepared'));
});
