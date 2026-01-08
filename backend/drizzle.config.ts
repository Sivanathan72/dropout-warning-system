import type { Config } from "drizzle-kit";

export default {
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "yourpassword",
    database: "dropoutdb",
    ssl: false  // boolean false = no SSL
  },
} satisfies Config;
