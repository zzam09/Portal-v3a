export function up(knex) {
  return knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.fn.uuid ? knex.fn.uuid() : '1');
    table.string('name').notNullable();
    table.string('email').unique().notNullable();
    table.string('role');
    table.string('tier').defaultTo('Explorer');
    table.string('clearance').defaultTo('INTERNAL');
    table.string('status').defaultTo('PENDING');
    table.string('display_level').defaultTo('Level 1 Applicant');
    table.string('avatar_url');
    table.string('background_url');
    table.string('member_since');
    table.uuid('auth_user_id');
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('users');
}
