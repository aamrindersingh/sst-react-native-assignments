import assert from 'node:assert/strict';

import { validateForm } from '../src/auth/validate.ts';

const base = { fullName: 'Asha Rao', email: 'asha@campus.edu', password: 'longenough1', confirmPassword: 'longenough1' };

assert.deepEqual(validateForm('signup', base), {});
assert.deepEqual(validateForm('signin', { ...base, fullName: '', confirmPassword: '' }), {});

assert.ok(validateForm('signin', { ...base, email: '' }).email);
assert.ok(validateForm('signin', { ...base, email: 'not-an-email' }).email);
assert.ok(validateForm('signin', { ...base, email: 'a@b' }).email);
assert.equal(validateForm('signin', { ...base, email: '  asha@campus.edu  ' }).email, undefined);

assert.ok(validateForm('signup', { ...base, fullName: '   ' }).fullName);
assert.ok(validateForm('signup', { ...base, password: 'short', confirmPassword: 'short' }).password);
assert.equal(validateForm('signup', { ...base, password: '12345678', confirmPassword: '12345678' }).password, undefined);
assert.ok(validateForm('signup', { ...base, confirmPassword: 'different' }).confirmPassword);
assert.equal(validateForm('signin', { ...base, confirmPassword: 'whatever' }).confirmPassword, undefined);
assert.equal(validateForm('signin', { ...base, password: 'short' }).password, undefined);
assert.ok(validateForm('signin', { ...base, password: '' }).password);
assert.equal(validateForm('signup', { ...base, password: '  spaces 1 ', confirmPassword: '  spaces 1 ' }).password, undefined);

console.log('validation checks passed');
