import nodemailer from "nodemailer";

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const inquiry = {
      name: String(body.name || "").trim(),
      email: String(body.email || "").trim().toLowerCase(),
      company: String(body.company || "").trim(),
      message: String(body.message || "").trim(),
    };

    if (!inquiry.name || !isEmail(inquiry.email) || !inquiry.message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, message: "Invalid contact form data." }),
      };
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.replace(/\s/g, "");

    if (!smtpUser || !smtpPass) {
      return {
        statusCode: 500,
        body: JSON.stringify({ success: false, message: "SMTP is not configured." }),
      };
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

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, message: "Contact request failed." }),
    };
  }
};
