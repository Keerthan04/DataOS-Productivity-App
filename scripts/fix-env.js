
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(process.cwd(), '.env.local');

const content = `# keep Neon credentials secure: do not expose them to client-side code

DATABASE_URL='postgresql://neondb_owner:npg_RjQeEK2X6SML@ep-orange-star-a19om8ga-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
GEMINI_API_KEY=AIzaSyBk__pgoTvhS7t1CoLLVQEDqQ40fzSb9zw
`;

fs.writeFileSync(envPath, content);
console.log('Fixed .env.local');
