export function up(knex) {
  return knex.schema.createTable('upgrade_requests', (table) => {
    table.increments('id').primary();
    table.string('member_id').notNullable();
    table.string('member_email').notNullable();
    table.string('member_name').notNullable();
    table.string('current_tier').notNullable();
    table.string('requested_tier').notNullable();
    table.string('status').defaultTo('pending');
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('upgrade_requests');
}
