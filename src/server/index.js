import "dotenv/config";
import cors from "cors";
import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "../..");
const dataDir = path.join(rootDir, "data");
const inquiriesFile = path.join(dataDir, "inquiries.json");

const app = express();
const port = Number(process.env.PORT || 3001);
const allowedOrigin = process.env.CORS_ORIGIN || "http://127.0.0.1:5173";
const smtpUser = process.env.SMTP_USER?.trim();
const smtpPass = process.env.SMTP_PASS?.replace(/\s/g, "");

app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "50kb" }));

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const validateInquiry = (body) => {
  const inquiry = {
    name: String(body?.name || "").trim(),
    email: String(body?.email || "").trim().toLowerCase(),
    company: String(body?.company || "").trim(),
    message: String(body?.message || "").trim(),
  };

  const errors = {};
  if (!inquiry.name) errors.name = "Name is required.";
  if (!isEmail(inquiry.email)) errors.email = "Valid email is required.";
  if (!inquiry.message) errors.message = "Message is required.";
  if (inquiry.message.length > 3000) errors.message = "Message is too long.";

  return { inquiry, errors };
};

const readInquiries = async () => {
  try {
    const contents = await fs.readFile(inquiriesFile, "utf8");
    return JSON.parse(contents);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

const saveInquiry = async (inquiry) => {
  await fs.mkdir(dataDir, { recursive: true });
  const inquiries = await readInquiries();
  inquiries.unshift(inquiry);
  await fs.writeFile(inquiriesFile, `${JSON.stringify(inquiries, null, 2)}\n`);
};

const createTransporter = () => {
  if (!smtpUser || !smtpPass) return null;

  return nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
};

const sendNotificationEmail = async (inquiry) => {
  const transporter = createTransporter();
  if (!transporter) return false;

  const recipients =
    process.env.CONTACT_RECIPIENTS ||
    "snehs.chauhan27@gmail.com,sakpalkusum46@gmail.com";

  await transporter.sendMail({
    from: `"Hello Tangi Website" <${smtpUser}>`,
    to: recipients,
    replyTo: inquiry.email,
    subject: `New Inquiry from ${inquiry.name}`,
    text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nCompany: ${inquiry.company || "N/A"}\n\nMessage:\n${inquiry.message}`,
    html: `
      <h2>New Inquiry from ${escapeHtml(inquiry.name)}</h2>
      <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
      <p><strong>Company:</strong> ${escapeHtml(inquiry.company || "N/A")}</p>
      <p><strong>Message:</strong><br>${escapeHtml(inquiry.message).replaceAll("\n", "<br>")}</p>
    `,
  });

  return true;
};

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "hello-tangi-api",
    emailConfigured: Boolean(smtpUser && smtpPass),
  });
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const { inquiry, errors } = validateInquiry(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const savedInquiry = {
      id: crypto.randomUUID(),
      ...inquiry,
      createdAt: new Date().toISOString(),
    };

    await saveInquiry(savedInquiry);
    const emailSent = await sendNotificationEmail(savedInquiry);

    return res.status(201).json({
      success: true,
      inquiry: savedInquiry,
      emailSent,
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/inquiries", async (_req, res, next) => {
  try {
    res.json({ inquiries: await readInquiries() });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    success: false,
    message: "Something went wrong while processing the request.",
  });
});

app.listen(port, () => {
  console.log(`Hello Tangi API running at http://127.0.0.1:${port}`);
});
