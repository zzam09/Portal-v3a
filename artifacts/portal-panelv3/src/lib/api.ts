export async function requestOtp(email: string): Promise<boolean> {
  const r = await fetch('/api/otp/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  if (!r.ok) {
    const errorData = await r.json();
    throw new Error(errorData.error || 'Failed to send OTP code.');
  }
  return true;
}

export async function verifyOtp(email: string, code: string): Promise<{ token_hash: string; email: string }> {
  const r = await fetch('/api/otp/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code })
  });
  if (!r.ok) {
    const errorData = await r.json();
    throw new Error(errorData.error || 'Incorrect verification code.');
  }
  return r.json();
}

export async function fetchMemberProfile(email: string): Promise<any> {
  const r = await fetch(`/api/member?email=${encodeURIComponent(email)}`);
  if (!r.ok) {
    throw new Error(`Profile load failed: ${r.statusText}`);
  }
  const body = await r.json();
  return body.member;
}

export async function fetchUpgradeRequests(status?: string): Promise<any[]> {
  const url = status ? `/api/upgrade-requests?status=${encodeURIComponent(status)}` : '/api/upgrade-requests';
  const r = await fetch(url);
  if (!r.ok) throw new Error('Failed to load upgrade requests');
  const d = await r.json();
  return d.requests || [];
}

export async function createUpgradeRequest(payload: {
  member_id: string;
  member_email: string;
  member_name: string;
  current_tier: string;
  requested_tier: string;
}): Promise<any> {
  const r = await fetch('/api/upgrade-requests', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!r.ok) {
    const err = await r.json();
    throw new Error(err.error || 'Unable to submit upgrade request.');
  }
  return r.json();
}

export async function fetchPaymentHistory(memberId: string): Promise<any[]> {
  const r = await fetch(`/api/history?member_id=${encodeURIComponent(memberId)}`);
  if (!r.ok) return [];
  const body = await r.json();
  return body.history || [];
}

export async function fetchNotifications(memberId: string): Promise<any[]> {
  const r = await fetch(`/api/notifications?member_id=${encodeURIComponent(memberId)}`);
  if (!r.ok) return [];
  const body = await r.json();
  return body.notifications || [];
}
