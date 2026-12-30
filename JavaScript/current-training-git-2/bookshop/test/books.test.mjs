import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findBookById } from '../src/books.mjs';

test('findBookById returns the matching book', () => {
  assert.equal(findBookById(2).title, 'The Pragmatic Programmer');
});

test('findBookById returns undefined for an unknown id', () => {
  assert.equal(findBookById(99), undefined);
});
