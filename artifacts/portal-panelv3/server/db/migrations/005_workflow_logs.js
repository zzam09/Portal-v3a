export function up(knex) {
  return knex.schema.createTable('workflow_logs', (table) => {
    table.increments('id').primary();
    table.string('action').notNullable();
    table.string('member_id');
    table.text('message').notNullable();
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('workflow_logs');
}
