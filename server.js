require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Moved to the top
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orders');

const app = express();

// 2. Connect to MongoDB
connectDB();

// 3. Middleware
app.use(cors()); // It's usually best to put CORS at the very top of your middleware
app.use(express.json());

// 4. Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use('/api', orderRoutes);

// NEW: Catch-all for routes that don't exist (Requirement 2: Error handling)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// 5. Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});