import { pgTable, serial, text, integer, numeric, timestamp } from 'drizzle-orm/pg-core';

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  maritalStatus: text('marital_status'),
  applicationMode: integer('application_mode'),
  course: integer('course'),
  unemploymentRate: numeric('unemployment_rate'),
  inflationRate: numeric('inflation_rate'),
  gdp: numeric('gdp'),
  target: text('target'),
  prediction: text('prediction'),
  riskScore: numeric('risk_score'),
  createdAt: timestamp('created_at').defaultNow(),
});
