'use strict';
// Pure validation for the settings form. Returns { ok, errors } where errors maps field -> message.
function validateSettings(input) {
  const errors = {};
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  if (name.length < 2 || name.length > 60) errors.name = 'Name must be 2 to 60 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (input.age !== undefined && input.age !== '') {
    const ageText = String(input.age).trim();
    const age = Number(ageText);
    if (!/^\d+$/.test(ageText) || age < 13 || age > 120) errors.age = 'Age must be a whole number from 13 to 120.';
  }
  return { ok: Object.keys(errors).length === 0, errors };
}
if (typeof module !== 'undefined') module.exports = { validateSettings };
