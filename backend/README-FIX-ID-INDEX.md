Fixing duplicate `id` unique index on `projects` collection

Why: You received a Mongoose save error: "E11000 duplicate key error collection: test.projects index: id_1 dup key: { id: null }" — this happens when a unique index named `id_1` exists on the `projects` collection and multiple documents either have `id: null` or no `id` value. Mongoose virtual `id` doesn't create a real field in MongoDB; the unique index must have been created previously (maybe via an older schema or manual index creation).

What this repository contains:
- `scripts/drop-id-index.js` — Node script that connects to MongoDB using `MONGO_URI` and drops the `id_1` index on the `projects` collection if present. It lists indexes before and after.

How to run:
1. Ensure your MongoDB URI is available as `MONGO_URI` (for example in `backend/.env` or exported in your shell).
2. From the repository root run:

   ```bash
   node backend/scripts/drop-id-index.js
   ```

Notes:
- Always back up your DB before dropping indexes on production environments.
- If you intentionally wanted a unique id field, instead of dropping the index, alter the schema to include a required unique `id` field and ensure it's populated on create.
