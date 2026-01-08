import fs from 'fs';
import csv from 'csv-parser';
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const csvPath = './dataset/data.csv';

const results: any[] = [];

fs.createReadStream(csvPath)
  .pipe(csv())
  .on('data', (row) => results.push(row))
  .on('end', async () => {
    console.log(`Seeding ${results.length} students...`);

    for (const row of results) {
      await pool.query(`
        INSERT INTO students (marital_status, application_mode, course, unemployment_rate, inflation_rate, gdp, target)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO NOTHING
      `, [row['Marital status'], row['Application mode'], row['Course'], 
          row['Unemployment rate'], row['Inflation rate'], row['GDP'], row['Target']]);
    }

    console.log('✅ Seeded UCI dataset!');
    await pool.end();
  });
