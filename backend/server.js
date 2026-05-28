const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB Database
connectDB();

// Models for self-seeding
const Admin = require('./models/Admin');
const EducationInquiry = require('./models/EducationInquiry');
const VenturesInquiry = require('./models/VenturesInquiry');
const SecurityInquiry = require('./models/SecurityInquiry');

// Initialize Express App
const app = express();

// Standard Middlewares
app.use(cors({
  origin: '*', // Allow all origins for simple integration, can restrict in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Dynamic Self-Seeding Routine
const seedDatabase = async () => {
  try {
    // 1. Seed Admin User & Heal Corrupted Hashes
    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    
    const existingAdmin = await Admin.findOne({ username });
    if (!existingAdmin) {
      await Admin.create({
        username,
        password // Encrypted by schema pre-save hook
      });
      console.log(`[SEED] Created default administrator account. Username: "${username}"`);
    } else {
      // Force update the password to guarantee the hash is fresh and not corrupted by old double-hashing
      existingAdmin.password = password;
      await existingAdmin.save();
      console.log(`[SEED] Re-secured administrator account to heal any corrupted double-hashes.`);
    }

    // 2. Seed Sample Inquiries (only if database is completely empty)
    const eduCount = await EducationInquiry.countDocuments();
    if (eduCount === 0) {
      await EducationInquiry.insertMany([
        {
          name: 'Sarah Johnson',
          phone: '+91 8176991385',
          email: 'sarah.j@example.com',
          interestedCollege: 'Undergraduate Degree Portal (UG)',
          message: 'Interested in B.Tech and B.Pharma options. What is the fee structure and placement details?',
          status: 'pending',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
        },
        {
          name: 'David Carter',
          phone: '+91 8176991385',
          email: 'david.carter@example.com',
          interestedCollege: 'Postgraduate Degree Academy (PG)',
          message: 'Looking for MBA admissions and counseling details. Do you offer distance learning?',
          status: 'contacted',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
        }
      ]);
      console.log('[SEED] Pre-populated 2 Education Inquiries successfully.');
    }

    const venturesCount = await VenturesInquiry.countDocuments();
    if (venturesCount === 0) {
      await VenturesInquiry.insertMany([
        {
          name: 'Helix Enterprise Ltd',
          phone: '+91 7355578289',
          city: 'Jaunpur',
          requirement: 'Solar Grid Installation - 10kW capacity',
          budget: '$5,000 - $10,000',
          message: 'Need a customized quote for industrial setup. Also, inform about state subsidies.',
          status: 'pending',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
        },
        {
          name: 'Apex Supermarket',
          phone: '+91 7355578289',
          city: 'Varanasi',
          requirement: 'Solar Panels - 5kW capacity',
          budget: 'Less than $5,000',
          message: 'We are seeking commercial rooftop installation. Please send installation pricing estimates.',
          status: 'contacted',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
        }
      ]);
      console.log('[SEED] Pre-populated 2 Ventures Inquiries successfully.');
    }

    const securityCount = await SecurityInquiry.countDocuments();
    if (securityCount === 0) {
      await SecurityInquiry.insertMany([
        {
          name: 'Shine Corporate Summit',
          phone: '+91 8887192782',
          serviceType: 'Armed Security Detail',
          location: 'Varanasi Convention Center',
          requirement: 'Armed guard perimeters and patrol teams',
          duration: '3 Days',
          message: 'Securing an upcoming corporate expo. High-profile VIP attendees expected.',
          status: 'pending',
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
        },
        {
          name: 'Victoria Vance',
          phone: '+91 8887192782',
          serviceType: 'Executive Bodyguards',
          location: 'Lucknow, U.P.',
          requirement: 'Personal protection specialist / escort detail',
          duration: '1 Month',
          message: 'Seeking bodyguard services for bi-weekly transits and public appearances.',
          status: 'pending',
          createdAt: new Date() // Today
        }
      ]);
      console.log('[SEED] Pre-populated 2 Security Inquiries successfully.');
    }
  } catch (error) {
    console.error('[SEED ERROR] Automatic seeding failed:', error.message);
  }
};

// Run Seeding on server startup
seedDatabase();

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/inquiries', require('./routes/inquiries'));
app.use('/api/stats', require('./routes/stats'));

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Shine Group Corporate API Services Portal v1.0.0',
    status: 'ONLINE'
  });
});

// Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Server is running successfully',
    uptime: process.uptime(),
    timestamp: new Date()
  });
});

// Port configuration
const PORT = process.env.PORT || 5000;

// Render Free Tier Keep-Alive Self-Pinger
const RENDER_EXTERNAL_URL = process.env.RENDER_EXTERNAL_URL;
if (RENDER_EXTERNAL_URL) {
  console.log(`[KEEP-ALIVE] Initiating self-ping daemon on host: ${RENDER_EXTERNAL_URL}`);
  setInterval(async () => {
    try {
      const response = await fetch(`${RENDER_EXTERNAL_URL}/health`);
      console.log(`[KEEP-ALIVE] Pinged self at ${RENDER_EXTERNAL_URL}/health. Status: ${response.status} (${response.statusText})`);
    } catch (error) {
      console.error(`[KEEP-ALIVE ERROR] Failed to self-ping:`, error.message);
    }
  }, 10 * 60 * 1000); // Ping every 10 minutes to stay clear of Render's 15-minute shutdown timer
}

app.listen(PORT, () => {
  console.log(`[SERVER] Shine Group Corporate Backend Server active on port: ${PORT}`);
});
