const { Client } = require('pg');

const client = new Client({
  host: 'aws-2-us-east-1.pooler.supabase.com',
  port: 5432,
  database: 'postgres',
  user: 'postgres.rijlhglzzupvyzcejeye',
  password: '562514',
  ssl: { rejectUnauthorized: false }
});

async function test() {
  try {
    await client.connect();
    console.log('Connected!');
    const res = await client.query('SELECT 1');
    console.log('Query works!', res.rows);
    await client.end();
  } catch (err) {
    console.error('Error:', err.message);
    await client.end();
  }
}

test();