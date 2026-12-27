import assert from 'node:assert/strict';
import test from 'node:test';
import { getWishFileType } from '../src/utils/wishFileType.js';

test('recognizes XLSX files with alternate or missing MIME types', () => {
  for (const type of [
    'application/haansoftxlsx',
    'application/kset',
    'application/vnd.ms-excel.12',
    'x-softmaker-pm',
    '',
  ]) {
    assert.equal(getWishFileType({ name: 'wishes.XLSX', type }), 'xlsx');
  }
});

test('disambiguates the shared Excel MIME type without breaking CSV imports', () => {
  const type = 'application/vnd.ms-excel';
  assert.equal(getWishFileType({ name: 'wishes.xlsx', type }), 'xlsx');
  assert.equal(getWishFileType({ name: 'wishes.csv', type }), 'csv');
});

test('keeps known MIME types and rejects unrelated extensions', () => {
  assert.equal(getWishFileType({ name: 'wishes', type: 'application/wps-office.xlsx' }), 'xlsx');
  assert.equal(getWishFileType({ name: 'wishes', type: 'text/csv' }), 'csv');
  assert.equal(getWishFileType({ name: 'wishes.xlsx.txt', type: 'text/plain' }), null);
});
