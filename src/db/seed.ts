import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";

// Load env from .env.local manually
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
} else {
    dotenv.config();
}

// Dynamic imports will be used inside main function or after config
// import { db } from "./index";
// import { notes, tasks, careerLogs } from "./schema";
// import { generateEmbedding } from "@/lib/ai";


async function seed() {
    const { db } = await import("./index");
    const { notes, tasks, careerLogs } = await import("./schema");
    const { generateEmbedding } = await import("@/lib/ai");

  console.log("Seeding database...");

  // 1. Notes
  const pythonNote = {
    title: "Python Pandas Cheatsheet",
    description: "Common pandas operations for data cleaning.",
    category: "Snippet Library",
    tags: ["python", "pandas", "data-cleaning"],
    content: `# Pandas Cheatsheet

\`\`\`python
import pandas as pd

# Load
df = pd.read_csv('data.csv')

# Inspect
print(df.head())
print(df.info())

# Filter
filtered = df[df['column'] > 5]

# GroupBy
grouped = df.groupby('category')['value'].mean()
\`\`\`
`,
  };

  const sqlNote = {
     title: "SQL Window Functions",
     description: "Guide to using RANK, LEAD, LAG.",
     category: "Snippet Library",
     tags: ["sql", "postgres", "window-functions"],
     content: `# Window Functions

\`\`\`sql
SELECT 
    date,
    value,
    AVG(value) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) as 7_day_moving_avg
FROM daily_metrics;
\`\`\`
`,
  };

  // Generate embeddings
  const pythonEmbedding = await generateEmbedding(`${pythonNote.title}: ${pythonNote.description} \n ${pythonNote.content}`);
  const sqlEmbedding = await generateEmbedding(`${sqlNote.title}: ${sqlNote.description} \n ${sqlNote.content}`);

  await db.insert(notes).values([
    { ...pythonNote, embedding: pythonEmbedding },
    { ...sqlNote, embedding: sqlEmbedding },
  ]);

  // 2. Tasks
  await db.insert(tasks).values([
    { title: "Complete SQL Optimization Training", status: "todo", priority: 2 },
    { title: "Update Weekly Dashboard", status: "doing", priority: 1 },
    { title: "Review Q1 KIPs", status: "done", priority: 3 },
  ]);

  // 3. Career Logs
  await db.insert(careerLogs).values([
    { type: "win", details: "Reduced report generation time by 40% using Python script.", impactScore: 9 },
    { type: "error", details: "Incorrect join caused duplicate rows in revenue report.", impactScore: 0 },
  ]);

  console.log("Seeding complete!");
}

seed().catch(console.error);
