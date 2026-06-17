import { useState, useEffect } from 'react';
import { requestOtp, verifyOtp, fetchMemberProfile } from '../lib/api.js';
import supabase from '../lib/supabase.js';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [emailCache, setEmailCache] = useState<string | null>(localStorage.getItem('session_email'));

  useEffect(() => {
    async function checkSession() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          const email = sessionData.session.user.email;
          if (email) {
            localStorage.setItem('session_email', email);
            setEmailCache(email);
            const profile = await fetchMemberProfile(email);
            setUser(profile);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error('Session restoration failed:', err);
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, [emailCache]);

  const sendCode = async (email: string) => {
    await requestOtp(email);
  };

  const verifyCode = async (email: string, code: string) => {
    const data = await verifyOtp(email, code);
    const { data: authData, error } = await supabase.auth.verifyOtp({
      token_hash: data.token_hash,
      type: 'email'
    });
    if (error) throw error;

    if (authData?.user) {
      localStorage.setItem('session_email', email);
      setEmailCache(email);

      // Link Auth User record to members database row
      try {
        await fetch('/api/auth/link', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ authUserId: authData.user.id, email })
        });
      } catch (linkErr) {
        console.warn('Silent auth link issue:', linkErr);
      }

      const p = await fetchMemberProfile(email);
      setUser(p);
    }
  };

  const logout = async () => {
    localStorage.removeItem('session_email');
    localStorage.removeItem('member_id');
    await supabase.auth.signOut();
    setUser(null);
    setEmailCache(null);
  };

  return {
    user,
    loading,
    sendCode,
    verifyCode,
    logout,
    isLoggedIn: !!user
  };
}

export default useAuth;
