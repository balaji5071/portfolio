// backend/scripts/list-projects.js
// Run: node backend/scripts/list-projects.js
// Lists up to 10 raw documents from the `projects` collection (shows the actual stored fields)

const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const envPath = path.resolve(__dirname, '..', '.env');
dotenv.config({ path: envPath });

async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI not set. Please set it in backend/.env or in your environment.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection.db;
    const coll = db.collection('projects');

    const docs = await coll.find({}).limit(10).toArray();
    console.log(`Found ${docs.length} document(s). Showing raw DB fields:`);
    docs.forEach((d, i) => {
      console.log(`--- doc ${i + 1} ---`);
      console.log(JSON.stringify(d, null, 2));
    });

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error listing projects:', err.message);
    process.exit(2);
  }
}

run();
