const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8001;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(express.json());

// ─── MongoDB ──────────────────────────────────────────────────────────────────
let db;
const mongoClient = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');

async function connectDB() {
  try {
    await mongoClient.connect();
    db = mongoClient.db(process.env.DB_NAME || 'portfolio_db');
    console.log('[DB] Connected to MongoDB');
  } catch (err) {
    console.error('[DB] Connection error:', err.message);
  }
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// Root
app.get('/api/', (req, res) => {
  res.json({ message: 'Sandeep Kumar Portfolio API', status: 'running' });
});

// GET status checks
app.get('/api/status', async (req, res) => {
  try {
    const checks = db
      ? await db.collection('status_checks').find({}, { projection: { _id: 0 } }).toArray()
      : [];
    res.json(checks);
  } catch (err) {
    console.error('[Status] GET error:', err.message);
    res.status(500).json({ error: 'Failed to fetch status checks' });
  }
});

// POST status check
app.post('/api/status', async (req, res) => {
  const { client_name } = req.body;
  if (!client_name) {
    return res.status(400).json({ error: 'client_name is required' });
  }
  const record = {
    id: uuidv4(),
    client_name,
    timestamp: new Date().toISOString(),
  };
  try {
    if (db) {
      await db.collection('status_checks').insertOne({ ...record });
    }
    res.json(record);
  } catch (err) {
    console.error('[Status] POST error:', err.message);
    res.status(500).json({ error: 'Failed to create status check' });
  }
});

// POST contact form — sends email via Nodemailer
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const smtpUser     = process.env.SMTP_USER     || '';
  const smtpPassword = process.env.SMTP_PASSWORD || '';
  const recipient    = process.env.CONTACT_EMAIL || 'sandeepkumarcu@hotmail.com';

  // If SMTP credentials not configured — log and return success
  if (!smtpUser || !smtpPassword) {
    console.log(`[Contact] ${name} <${email}>: ${message.substring(0, 120)}`);
    return res.json({ success: true, message: "Message received! I'll get back to you soon." });
  }

  try {
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST || 'smtp-mail.outlook.com',
      port:   parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // TLS via STARTTLS
      auth: { user: smtpUser, pass: smtpPassword },
    });

    await transporter.sendMail({
      from:    smtpUser,
      to:      recipient,
      replyTo: email,
      subject: `Portfolio Contact: Message from ${name}`,
      text:    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <html>
        <body style="font-family:Arial,sans-serif;background:#f4f4f4;padding:20px;">
          <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;
                      padding:30px;border-top:4px solid #3b82f6;">
            <h2 style="color:#3b82f6;margin-top:0;">New Portfolio Contact</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Reply-To:</strong> <a href="mailto:${email}">${email}</a></p>
            <hr style="border:1px solid #eee;margin:16px 0;" />
            <p><strong>Message:</strong></p>
            <p style="color:#555;line-height:1.6;">${message}</p>
          </div>
        </body>
        </html>
      `,
    });

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('[Email] Send error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to send email. Please try again later.' });
  }
});

// ─── Start ────────────────────────────────────────────────────────────────────
connectDB().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Running on http://0.0.0.0:${PORT}`);
  });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('[Server] Shutting down...');
  await mongoClient.close();
  process.exit(0);
});
