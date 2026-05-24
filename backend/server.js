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
          phone: '+1 555-0199',
          email: 'sarah.j@example.com',
          interestedCollege: 'Shine Futuristic Institute of Technology',
          message: 'Interested in B.Tech in Artificial Intelligence. What is the fee structure and placement details?',
          status: 'pending',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
        },
        {
          name: 'David Carter',
          phone: '+1 555-0143',
          email: 'david.carter@example.com',
          interestedCollege: 'Quantum Business Academy',
          message: 'Looking for MBA executive admissions and evening class details. Do you offer corporate scholarships?',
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
          phone: '+1 555-0182',
          city: 'New York',
          requirement: 'Solar Grid Installation - 50kW capacity',
          budget: '$25,000 - $35,000',
          message: 'Need a customized brand analysis and comparison for Longi vs Canadian Solar panels. Also, inform about state subsidies.',
          status: 'pending',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
        },
        {
          name: 'Apex Supermarket',
          phone: '+1 555-0121',
          city: 'Boston',
          requirement: 'Solar Panels - 15kW capacity',
          budget: '$10,000 - $15,000',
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
          name: 'Cybernetic Tech Expo',
          phone: '+1 555-0105',
          serviceType: 'Event Security',
          location: 'Vegas Convention Center',
          requirement: '30 Armed guards and perimeter patrol teams',
          duration: '3 Days',
          message: 'Securing an upcoming global high-tech electronics showcase. High-profile VIP attendees expected.',
          status: 'pending',
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
        },
        {
          name: 'Victoria Vance',
          phone: '+1 555-0177',
          serviceType: 'Bodyguards',
          location: 'Manhattan, NY',
          requirement: '1 Personal protection specialist / executive escort',
          duration: '1 Month',
          message: 'Seeking a licensed bodyguard for daily close-protection commutes and public appearances.',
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
    message: 'Welcome to the Shine Group Futuristic API Services Portal v1.0.0',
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
  console.log(`[SERVER] Cybernetic Shine Group Backend Engine active on port: ${PORT}`);
});
