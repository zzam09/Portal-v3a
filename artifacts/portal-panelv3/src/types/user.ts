export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  tier?: 'Explorer' | 'Pioneer' | 'Vanguard' | string;
  clearance?: string;
  status?: 'ACTIVE' | 'PENDING' | string;
  display_level?: string;
  avatar_url?: string;
  background_url?: string;
  member_since?: string;
  created_at?: string;
}

export default User;
