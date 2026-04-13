const Conversation = require('../models/Conversation');
const { getChatbotResponse, detectLeadData, getNextStage } = require('../services/geminiService');
const { captureLead } = require('../services/leadService');
const { generateSessionId } = require('../utils/generateSessionId');
const { validateLead } = require('../utils/validateLead');

const LEAD_CAPTURE_PROMPT = "Perfect! One last thing — can I get your name and phone number so James can reach you directly? He'll call within 2 hours.";

const shouldFastTrackToCapture = (message) => {
  const msg = message.toLowerCase();
  return (
    msg.includes('call me') ||
    msg.includes('call') ||
    msg.includes('phone') ||
    msg.includes('contact') ||
    msg.includes('reach me') ||
    msg.includes('in a hurry') ||
    msg.includes('busy') ||
    msg.includes('asap') ||
    msg.includes('urgent')
  );
};

const sendMessage = async (req, res, next) => {
  try {
    const { message, page, propertyAddress, propertyDetails } = req.body;
    let { sessionId } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (message.trim().length > 500) {
      return res.status(400).json({ error: 'Message too long' });
    }

    if (!sessionId) {
      sessionId = generateSessionId();
    }

    let conversation = await Conversation.findOne({ sessionId });

    if (!conversation) {
      conversation = await Conversation.create({
        sessionId,
        messages: [],
        stage: 'greeting',
        collectedData: {
          propertyAddress: propertyAddress || null,
          propertyDetails: propertyDetails || null,
        },
        page: page || '/',
      });
    }

    if (conversation.stage === 'completed') {
      conversation.stage = 'freeform';
      await conversation.save();
    }

    conversation.messages.push({ role: 'user', text: message.trim() });

    const detectedData = detectLeadData(message, conversation.stage);
    if (Object.keys(detectedData).length > 0) {
      conversation.collectedData = { ...conversation.collectedData, ...detectedData };
      conversation.stage = getNextStage(conversation.stage, conversation.collectedData);
    }

    if (shouldFastTrackToCapture(message)) {
      conversation.stage = 'capture';
    }

    if (propertyDetails && typeof propertyDetails === 'object') {
      conversation.collectedData = {
        ...conversation.collectedData,
        propertyDetails,
        propertyAddress: propertyDetails.address || propertyAddress || conversation.collectedData.propertyAddress,
      };
    }

    let leadCaptured = false;
    let forcedReply = null;

    if (conversation.stage === 'capture' || conversation.stage === 'completed') {
      const { name, phone } = extractNameAndPhone(message);

      if (name && phone) {
        const validation = validateLead({ name, phone });

        if (validation.valid) {
          await captureLead({
            sessionId,
            name,
            phone,
            email: null,
            collectedData: conversation.collectedData,
            page: conversation.page,
            source: 'chatbot',
          });

          conversation.stage = 'freeform';
          conversation.collectedData.leadCaptured = true;
          leadCaptured = true;
          if (!conversation.collectedData.leadAcknowledged) {
            const reassurance = "Thanks! James will call you within 2 hours. In the meantime, feel free to ask anything else about properties.";
            conversation.messages.push({ role: 'bot', text: reassurance });
            conversation.collectedData.leadAcknowledged = true;
          }
        }
      }
    }

    if (!leadCaptured) {
      if (detectedData.intent && conversation.stage === 'budget') {
        if (detectedData.intent === 'rent') {
          forcedReply = "Great — renting. What's your monthly budget range?";
        } else if (detectedData.intent === 'buy') {
          forcedReply = "Great — buying. What's your budget range?";
        } else {
          forcedReply = "Sounds good. What's your budget range?";
        }
      } else if (detectedData.budget && conversation.stage === 'bedrooms') {
        forcedReply = 'How many bedrooms do you need?';
      } else if (conversation.stage === 'capture') {
        forcedReply = LEAD_CAPTURE_PROMPT;
      }
    }

    const historyForAI = conversation.messages.slice(0, -1);
    const aiReply = forcedReply || await getChatbotResponse(
      historyForAI,
      message.trim(),
      conversation.collectedData,
    );

    conversation.messages.push({ role: 'bot', text: aiReply });
    await conversation.save();

    res.json({
      reply: aiReply,
      stage: conversation.stage,
      sessionId,
      leadCaptured,
    });
  } catch (error) {
    next(error);
  }
};

const extractNameAndPhone = (message) => {
  const phoneRegex = /(\+?[\d\s\-().]{7,15})/;
  const phoneMatch = message.match(phoneRegex);
  const phone = phoneMatch ? phoneMatch[1].replace(/\s/g, '').trim() : null;

  let name = null;
  if (phone) {
    name = message
      .replace(phoneMatch[1], '')
      .replace(/[,\-]/g, ' ')
      .replace(/my name is/i, '')
      .replace(/i am/i, '')
      .replace(/call me/i, '')
      .trim();

    name = name.replace(/\s+/g, ' ').trim();

    if (name.length < 2 || name.length > 60) name = null;
  }

  return { name, phone };
};

const getSession = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    const conversation = await Conversation.findOne({ sessionId });

    if (!conversation) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({
      sessionId,
      messages: conversation.messages,
      stage: conversation.stage,
      collectedData: conversation.collectedData,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage, getSession };
