const { Client } = require('pg');

const client = new Client('postgresql://postgres:562514@db.rijlhglzzupvyzcejeye.supabase.co:5432/postgres');

async function seed() {
  try {
    await client.connect();
    console.log('Connected!');

    // Read seed SQL
    const fs = require('fs');
    const sql = fs.readFileSync('supabase/seed.sql', 'utf8');

    await client.query(sql);
    console.log('Seed data applied successfully!');

    // Verify
    const res = await client.query('SELECT count(*) as total, status FROM public.municipalities GROUP BY status');
    console.log('Municipalities by status:', res.rows);

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

seed();