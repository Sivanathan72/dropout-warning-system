import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { eq } from 'drizzle-orm';
import { students } from './db/schema.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/dropoutdb?sslmode=disable' 
});
const db = drizzle(pool);

// GET all students
app.get('/students', async (req, res) => {
  const allStudents = await db.select().from(students);
  res.json(allStudents);
});

// GET dropout risk students
app.post('/predict', (req, res) => {
  const { marital_status, unemployment_rate, inflation_rate, gdp } = req.body;
  const score = (parseFloat(unemployment_rate || 10) * 0.45 + 
                parseFloat(inflation_rate || 1.4) * 0.25);
  const prediction = score > 12 ? 'Dropout' : 'Graduate';
  res.json({ prediction, risk_score: score.toFixed(2), action: prediction === 'Dropout' ? '🚨 COUNSEL' : '✅ OK' });
});

app.get('/dropouts', async (req, res) => {
  const dropouts = await db.select().from(students).where(eq(students.target, 'Dropout'));
  res.json(dropouts);
});

app.listen(3001, () => {
  console.log('🚀 Backend API: http://localhost:3001/students');
});
