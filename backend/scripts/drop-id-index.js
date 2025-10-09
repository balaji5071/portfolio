// backend/scripts/drop-id-index.js
// Run: node backend/scripts/drop-id-index.js
// This script loads .env, connects to MongoDB using MONGO_URI and drops the `id_1` index on the `projects` collection if it exists.

const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Explicitly load the backend/.env file so the script works when run from repo root
const envPath = path.resolve(__dirname, '..', '.env');
const result = dotenv.config({ path: envPath });
if (result.error) {
  console.warn(`.env not found at ${envPath} — continuing, will rely on process env variables`);
}

async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI not set in environment. Please add it to backend/.env or set MONGO_URI in your shell.');
    console.error(`Tried loading env at: ${envPath}`);
    process.exit(1);
  }

  try {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    const db = mongoose.connection.db;
    const collName = 'projects';

    console.log('Connected to MongoDB. Listing indexes for collection:', collName);
    const indexes = await db.collection(collName).indexes();
    console.log('Current indexes:', indexes);

    const hasIdIndex = indexes.some(ix => ix.key && ix.key.id === 1);
    if (!hasIdIndex) {
      console.log('No id_1 index found. Nothing to drop.');
    } else {
      console.log('Dropping index id_1...');
      await db.collection(collName).dropIndex('id_1');
      console.log('Dropped id_1 index successfully.');

      const after = await db.collection(collName).indexes();
      console.log('Indexes after drop:', after);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error while dropping index:', err.message);
    process.exit(2);
  }
}

run();
