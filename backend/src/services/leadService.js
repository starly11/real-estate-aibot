const Lead = require('../models/Lead');
const Conversation = require('../models/Conversation');
const { sendLeadEmail } = require('./emailService');

const captureLead = async ({ sessionId, name, phone, email, collectedData, page, source }) => {
  try {
    const lead = await Lead.create({
      name: name.trim(),
      phone: phone ? phone.trim() : null,
      email: email ? email.trim() : null,
      intent: collectedData.intent || 'unknown',
      budget: collectedData.budget || null,
      bedrooms: collectedData.bedrooms || null,
      propertyAddress: collectedData.propertyAddress || null,
      sessionId,
      source: source || 'chatbot',
      page: page || '/',
      status: 'new',
    });

    await Conversation.findOneAndUpdate(
      { sessionId },
      { leadId: lead._id, stage: 'completed' },
    );

    sendLeadEmail({ lead, collectedData, page })
      .then((result) => {
        if (result?.sent) {
          Lead.findByIdAndUpdate(lead._id, {
            whatsappSent: true,
            whatsappSentAt: new Date(),
          }).exec();
        }
        if (result?.skipped) {
          console.warn('Lead email skipped due to missing configuration.');
        }
      })
      .catch((err) => console.error('Email post-save error:', err.message));

    console.log(`Lead captured: ${name} (${phone || email || 'no contact'}) — Session: ${sessionId}`);
    return lead;
  } catch (error) {
    console.error('Lead capture error:', error.message);
    throw error;
  }
};

module.exports = { captureLead };
