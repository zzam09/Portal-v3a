export function up(knex) {
  return knex.schema.createTable('payment_history', (table) => {
    table.increments('id').primary();
    table.string('member_id').notNullable();
    table.decimal('amount', 10, 2).notNullable();
    table.string('status').notNullable();
    table.string('plan').notNullable();
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('payment_history');
}
