import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isValidEndPoint, isValidStartPoint } from '../src/utils/lineValidation.ts';

const bounds = { left: 10, right: 30, top: 20, bottom: 60, centerY: 40 };

test('comparison lines must start and end in the corresponding half of a stack', () => {
    assert.equal(isValidStartPoint({ x: 20, y: 25 }, bounds, 'top'), true);
    assert.equal(isValidEndPoint({ x: 20, y: 55 }, bounds, 'bottom'), true);
    assert.equal(isValidStartPoint({ x: 20, y: 55 }, bounds, 'top'), false);
    assert.equal(isValidEndPoint({ x: 31, y: 55 }, bounds, 'bottom'), false);
    assert.equal(isValidEndPoint({ x: 20, y: 55 }, null, 'bottom'), false);
});
