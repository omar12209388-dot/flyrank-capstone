const test = require('node:test');
const assert = require('node:assert');
const { validateSettings } = require('../src/validate.js');

test('accepts valid input', () => assert.ok(validateSettings({ name: 'Omar', email: 'a@b.co', age: '25' }).ok));
test('age is optional', () => assert.ok(validateSettings({ name: 'Omar', email: 'a@b.co', age: '' }).ok));
test('rejects empty name and whitespace-only name', () => {
  assert.ok(validateSettings({ name: '', email: 'a@b.co' }).errors.name);
  assert.ok(validateSettings({ name: '   ', email: 'a@b.co' }).errors.name);
});
test('rejects bad emails', () => {
  for (const email of ['', 'abc', 'a@b', 'a b@c.co']) assert.ok(validateSettings({ name: 'Omar', email }).errors.email, email);
});
test('rejects bad ages', () => {
  for (const age of ['12', '121', '2.5', 'abc', '-3']) assert.ok(validateSettings({ name: 'Omar', email: 'a@b.co', age }).errors.age, age);
});
