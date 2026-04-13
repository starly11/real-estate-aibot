const nodemailer = require('nodemailer');

let cachedTransporter = null;

const isEmailConfigured = () =>
  Boolean(
    process.env.EMAIL_HOST &&
    process.env.EMAIL_PORT &&
    process.env.EMAIL_USER &&
    process.env.EMAIL_PASS &&
    process.env.EMAIL_TO
  );

const getTransporter = () => {
  if (!isEmailConfigured()) return null;

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: String(process.env.EMAIL_PORT) === '465',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  return cachedTransporter;
};

const buildLeadEmailHtml = ({ lead, collectedData, page }) => {
  const safe = (value) => (value === null || value === undefined || value === '' ? '—' : value);

  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
      <h2>New Lead from Prestige Realty</h2>
      <p><strong>Name:</strong> ${safe(lead.name)}</p>
      <p><strong>Phone:</strong> ${safe(lead.phone)}</p>
      <p><strong>Email:</strong> ${safe(lead.email)}</p>
      <p><strong>Intent:</strong> ${safe(collectedData?.intent || lead.intent)}</p>
      <p><strong>Budget:</strong> ${safe(collectedData?.budget || lead.budget)}</p>
      <p><strong>Bedrooms:</strong> ${safe(collectedData?.bedrooms || lead.bedrooms)}</p>
      <p><strong>Property Address:</strong> ${safe(collectedData?.propertyAddress || lead.propertyAddress)}</p>
      <p><strong>Page:</strong> ${safe(page || lead.page)}</p>
      ${collectedData?.propertyDetails ? `
        <h3>Property Details</h3>
        <ul>
          ${Object.entries(collectedData.propertyDetails)
            .filter(([, value]) => value !== null && value !== undefined && value !== '')
            .map(([key, value]) => `<li><strong>${key}:</strong> ${Array.isArray(value) ? value.join(', ') : value}</li>`)
            .join('')}
        </ul>
      ` : ''}
    </div>
  `;
};

const sendLeadEmail = async ({ lead, collectedData, page }) => {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('Email not configured. Skipping email send.');
    return { skipped: true };
  }

  const from = process.env.EMAIL_FROM || `Prestige Realty <${process.env.EMAIL_USER}>`;
  const to = process.env.EMAIL_TO;
  const subject = `New lead: ${lead.name} (${lead.phone || lead.email || 'no contact'})`;
  const html = buildLeadEmailHtml({ lead, collectedData, page });

  await transporter.sendMail({ from, to, subject, html });
  console.log(`Lead email sent to ${to}`);
  return { sent: true };
};

module.exports = { isEmailConfigured, sendLeadEmail };
