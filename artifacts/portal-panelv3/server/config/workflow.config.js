export const statuses = {
  PENDING:  'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const plans = {
  FREE:       'free',
  BASIC:      'basic',
  PRO:        'pro',
  ENTERPRISE: 'enterprise',
  // Extra levels mapped to existing options
  Explorer:   'Explorer',
  Pioneer:    'Pioneer',
  Vanguard:   'Vanguard'
};

export const routes = {
  UPGRADE_REQUEST: '/api/upgrade/request',
  UPGRADE_REVIEW:  '/api/upgrade/review',
  HISTORY:         '/api/history',
  NOTIFICATIONS:   '/api/notifications',
};

export const email = {
  FROM:             process.env.EMAIL_FROM || 'noreply@spacexhqvip.com',
  LOGO_URL:         'https://upload.wikimedia.org/wikipedia/commons/2/2e/SpaceX_logo_black.svg',
  PENDING_SUBJECT:  'Upgrade Request Received',
  APPROVED_SUBJECT: 'Upgrade Approved 🎉',
  REJECTED_SUBJECT: 'Upgrade Request Update',
  PENDING_MESSAGE:  (plan) => 
    `Your request to upgrade to ${plan} is under review.`,
  APPROVED_MESSAGE: (plan) => 
    `Your upgrade to ${plan} has been approved!`,
  REJECTED_MESSAGE: (reason) => 
    `Your upgrade request was not approved. ${reason ?? ''}`,
};

export const logActions = {
  REQUEST_CREATED:   'REQUEST_CREATED',
  EMAIL_SENT:        'EMAIL_SENT',
  STATUS_UPDATED:    'STATUS_UPDATED',
  DUPLICATE_BLOCKED: 'DUPLICATE_BLOCKED',
  PAYMENT_RECEIVED:  'PAYMENT_RECEIVED',
};

export const db = {
  POOL_MIN:            0,
  POOL_MAX:            2,
  IDLE_TIMEOUT_MS:     500,
};

export const limits = {
  RE_REQUEST_AFTER_DAYS: 7,
  MAX_REQUESTS_PER_USER: 1,
};

export default {
  statuses,
  plans,
  routes,
  email,
  logActions,
  db,
  limits,
};
