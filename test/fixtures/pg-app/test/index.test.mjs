import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../index.mjs';

test('adds', () => assert.equal(add(2, 3), 5));
test('the test database is named', () => assert.match(process.env.TEST_DATABASE_URL ?? '', /_test$/));
