const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const userRoutes = require('./routes/UserRoutes');
const customerRoutes = require('./routes/CustomerRoutes');
const { notFound, errorHandler } = require('./middleware/ErrorHandler');

const PORT = process.env.PORT || 5000;

// Stop early with a clear message if a required setting is missing.
const missing = ['MONGO_URI', 'JWT_SECRET'].filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(`Missing environment variables: ${missing.join(', ')}`);
  console.error('Copy .env.example to .env in the project root and fill in the values.');
  process.exit(1);
}

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'CRM API is running' });
});

app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);

// These two must stay after all routes.
app.use(notFound);
app.use(errorHandler);

// Connect to the database first, then start accepting requests.
connectDB().then(() => {
  app.listen(PORT, (error) => {
    if (error) {
      console.error(`Could not start the server: ${error.message}`);
      process.exit(1);
    }
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
