/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable('movies', (table) => {
        table.increments('id').primary();
        table.string('title').notNullable();
        table.string('director');
        table.integer('year');
        table.string('genre');
        table.text('description');
        table.enum('status', ['to_watch', 'watched']).defaultTo('to_watch');
        table.integer('rating').unsigned();
        table.date('watched_date');
        table.timestamps(true, true);
    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  
    return knex.schema.dropTable('movies')
};
