export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('workflow_logs').del();
  await knex('notifications').del();
  await knex('payment_history').del();
  await knex('upgrade_requests').del();
  await knex('users').del();

  // Inserts seed entries
  await knex('users').insert([
    {
      id: '1',
      name: 'Elon Musk',
      email: 'elon@spacex.com',
      role: 'Chief Engineer',
      tier: 'Vanguard',
      clearance: 'TOP_SECRET',
      status: 'ACTIVE',
      display_level: 'Level 3 Vanguard',
      avatar_url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      member_since: '2021-01-01',
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'john.doe@spacex.com',
      role: 'Software Developer',
      tier: 'Explorer',
      clearance: 'INTERNAL',
      status: 'PENDING',
      display_level: 'Level 1 Applicant',
      member_since: '2023-05-15',
    }
  ]);

  await knex('upgrade_requests').insert([
    {
      member_id: '2',
      member_email: 'john.doe@spacex.com',
      member_name: 'John Doe',
      current_tier: 'Explorer',
      requested_tier: 'Pioneer',
      status: 'pending'
    }
  ]);

  await knex('payment_history').insert([
    {
      member_id: '1',
      amount: 499.00,
      status: 'paid',
      plan: 'vanguard'
    }
  ]);
}
