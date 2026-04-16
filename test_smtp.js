const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testMail() {
  console.log("Testing connection with:", process.env.SMTP_USER);
  
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.verify();
    console.log("✅ Conexión SMTP exitosa");
  } catch (error) {
    console.error("❌ Error de conexión SMTP:");
    console.error(error.message);
  }
}

testMail();
