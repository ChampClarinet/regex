import assert from 'node:assert/strict';
import test from 'node:test';
import { NUMERIC } from '../index.js';

for (const value of ['0', '42', '001', '0.01', '123.456', '1.0']) {
  test(`accepts ${JSON.stringify(value)}`, () => {
    assert.equal(NUMERIC.test(value), true);
  });
}
for (const value of ['1.2.3', '0.0.0', '12.34.56.78', '', '.5', '5.', '1..2', 'abc', '-1', '1e3', ' 1', '1 ']) {
  test(`rejects ${JSON.stringify(value)}`, () => {
    assert.equal(NUMERIC.test(value), false);
  });
}
