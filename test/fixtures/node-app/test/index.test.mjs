import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../index.mjs';

test('adds', () => assert.equal(add(2, 3), 5));
test('ci.env reaches the tests', () => assert.equal(process.env.KENVEL_FIXTURE, 'node-app'));
