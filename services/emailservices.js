const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kalapalapurnima@gmail.com",
    pass: "YOUR_16_CHARACTER_APP_PASSWORD", // paste your app password here
  },
});

async function sendResetEmail(to, resetUrl) {
  await transporter.sendMail({
    from: '"Sales Forecast" <kalapalapurnima@gmail.com>',
    to,
    subject: "Password Reset Request",
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: auto;">
        <h2 style="color: #4f9eff;">Reset Your Password</h2>
        <p>You requested a password reset. Click the button below to reset it.</p>
        <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:#4f9eff;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;">
          Reset Password
        </a>
        <p style="color:#999;font-size:12px;margin-top:16px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      </div>
    `,
  });
}

module.exports = { sendResetEmail };