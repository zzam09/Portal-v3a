import assert from 'assert/strict';
import test from 'node:test';
import config from '../server/config/workflow.config.js';

test(' مرکزی configuration structure test', () => {
  assert.ok(config);
  assert.equal(config.statuses.PENDING, 'pending');
  assert.equal(config.statuses.APPROVED, 'approved');
  assert.equal(config.statuses.REJECTED, 'rejected');
});

test('Plan configuration tier mapping validation', () => {
  assert.equal(config.plans.FREE, 'free');
  assert.equal(config.plans.BASIC, 'basic');
  assert.equal(config.plans.PRO, 'pro');
  assert.equal(config.plans.ENTERPRISE, 'enterprise');
});

test('Notification and email configurations matching', () => {
  assert.ok(config.email.FROM);
  assert.ok(config.email.LOGO_URL);
  assert.equal(typeof config.email.PENDING_MESSAGE, 'function');
  assert.equal(config.email.PENDING_MESSAGE('Vanguard'), 'Your request to upgrade to Vanguard is under review.');
});

test('Email subject changes depending on request outcome states', () => {
  assert.equal(config.email.PENDING_SUBJECT, 'Upgrade Request Received');
  assert.equal(config.email.APPROVED_SUBJECT, 'Upgrade Approved 🎉');
  assert.equal(config.email.REJECTED_SUBJECT, 'Upgrade Request Update');
});

test('Email message generation verification on upgrades', () => {
  const approvedEmailBody = config.email.APPROVED_MESSAGE('Pioneer');
  assert.ok(approvedEmailBody.includes('approved!'));
  assert.ok(approvedEmailBody.includes('Pioneer'));

  const rejectedEmailBody = config.email.REJECTED_MESSAGE('Not meeting clearance hours');
  assert.ok(rejectedEmailBody.includes('not approved'));
  assert.ok(rejectedEmailBody.includes('Not meeting clearance hours'));
});

test('Database configurations, pooling and workflow safety limits', () => {
  assert.equal(config.db.POOL_MIN, 0);
  assert.ok(config.db.POOL_MAX >= 2);
  assert.equal(config.limits.MAX_REQUESTS_PER_USER, 1);
  assert.equal(config.limits.RE_REQUEST_AFTER_DAYS, 7);
});

test('Log action constants consistency', () => {
  assert.equal(config.logActions.REQUEST_CREATED, 'REQUEST_CREATED');
  assert.equal(config.logActions.EMAIL_SENT, 'EMAIL_SENT');
  assert.equal(config.logActions.STATUS_UPDATED, 'STATUS_UPDATED');
  assert.equal(config.logActions.DUPLICATE_BLOCKED, 'DUPLICATE_BLOCKED');
  assert.equal(config.logActions.PAYMENT_RECEIVED, 'PAYMENT_RECEIVED');
});
