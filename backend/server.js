// backend/server.js (Modified)

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// 🚨 Temporarily comment out skillRoutes import to avoid error
const skillRoutes = require('./routes/SkillRoutes');
const projectRoutes = require('./routes/ProjectRoutes');
const adminAuthRoutes = require('./routes/AdminAuthRoutes');
const aboutRoutes = require('./routes/AboutRoutes');
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect Database
connectDB(); 

// Routes
app.use('/api/v1/skills', skillRoutes); // 🚨 Temporarily comment out mount
app.use('/api/v1/projects', projectRoutes); // ✅ Ensure this is correct
app.use('/api/v1/admin/auth', adminAuthRoutes);
app.use('/api/v1/about', aboutRoutes);

const PORT = process.env.PORT ;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));