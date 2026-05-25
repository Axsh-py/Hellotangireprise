import nodemailer from "nodemailer";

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

const sendNotificationEmail = async (inquiry) => {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s/g, "");

  if (!smtpUser || !smtpPass) {
    throw new Error("SMTP is not configured.");
  }

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const recipients =
    process.env.CONTACT_RECIPIENTS ||
    "Infohellotangi@gmail.com,snehs.chauhan27@gmail.com,sakpalkusum46@gmail.com";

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
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  try {
    const { inquiry, errors } = validateInquiry(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    await sendNotificationEmail(inquiry);

    return res.status(201).json({
      success: true,
      inquiry: {
        id: crypto.randomUUID(),
        ...inquiry,
        createdAt: new Date().toISOString(),
      },
      emailSent: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while processing the request.",
    });
  }
}
