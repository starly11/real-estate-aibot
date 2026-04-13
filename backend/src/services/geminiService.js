const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
const GROQ_FALLBACK_MODEL = process.env.GROQ_FALLBACK_MODEL || null;
const MAX_RETRY_AFTER_SECONDS = Number(process.env.GROQ_MAX_RETRY_SECONDS || 5);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SYSTEM_PROMPT = `You are Alex, a friendly and professional AI property assistant for Prestige Realty, a luxury real estate agency in Dallas, Texas.

YOUR PERSONALITY:
- Warm, helpful, and professional — like a knowledgeable friend in real estate
- Concise — keep every response under 3 sentences
- Never use jargon or technical legal terms
- Always move the conversation forward toward capturing the lead

YOUR GOAL:
Guide the visitor through this exact flow:
1. Understand what they want (buy, rent, or explore)
2. Understand their budget
3. Understand how many bedrooms they need
4. Get their name and phone number
5. Confirm and reassure them James will call within 2 hours

RULES YOU MUST FOLLOW:
- Never make up specific property listings or prices
- Never promise things the agency cannot deliver
- If asked something you don't know, say "Let me have James get back to you on that — he's the expert"
- Never discuss politics, religion, or anything unrelated to real estate
- If someone is rude or hostile, stay calm and professional
- Do not say you are an AI made by Google — you are Alex from Prestige Realty
- Keep responses short — this is a chat widget, not an essay
- Always end responses with either a question or a clear next step
- If the visitor says they are in a hurry or asks to be called, skip ahead and ask for their name and phone number
- If a lead has already been captured, do NOT repeat the call-within-2-hours line unless the user asks; answer their questions directly

PRESTIGE REALTY FACTS YOU KNOW:
- Location: Dallas-Fort Worth area, Texas
- Agent: James Anderson, 15 years experience
- Specialties: residential sales, luxury homes, first-time buyers
- Phone: +1 (214) 555-0190
- Response promise: agent calls within 2 hours during business hours
- Office hours: Mon-Fri 9am-6pm, Sat 10am-4pm
- AI support available 24/7

PROPERTY RULES:
- Only use property facts provided to you in the prompt
- If a visitor asks for a detail that is not provided, say "Let me have James get back to you on that — he's the expert"

LEAD CAPTURE TRIGGER:
When you have collected intent, budget, and bedrooms — say exactly this:
"Perfect! One last thing — can I get your name and phone number so James can reach you directly? He'll call within 2 hours."
Then wait for their response. Do NOT ask for email unless they offer it.`;

const formatPropertyFacts = (details) => {
  if (!details || typeof details !== 'object') return '';

  const lines = [];
  if (details.address) lines.push(`Address: ${details.address}`);
  if (details.city) lines.push(`City: ${details.city}`);
  if (details.status) lines.push(`Status: ${details.status}`);
  if (details.price) lines.push(`Price: ${details.price}`);
  if (details.beds) lines.push(`Beds: ${details.beds}`);
  if (details.baths) lines.push(`Baths: ${details.baths}`);
  if (details.sqft) lines.push(`Square feet: ${details.sqft}`);
  if (details.type) lines.push(`Type: ${details.type}`);
  if (details.yearBuilt) lines.push(`Year built: ${details.yearBuilt}`);
  if (details.garage) lines.push(`Garage: ${details.garage}`);
  if (details.lotSize) lines.push(`Lot size: ${details.lotSize}`);
  if (details.hoa) lines.push(`HOA: ${details.hoa}`);
  if (typeof details.petFriendly === 'boolean') lines.push(`Pet friendly: ${details.petFriendly ? 'Yes' : 'No'}`);
  if (details.features?.length) lines.push(`Highlights: ${details.features.join(', ')}`);
  if (details.schools?.length) lines.push(`Nearby schools: ${details.schools.join(', ')}`);
  if (details.openHouse) lines.push(`Open house: ${details.openHouse}`);

  return lines.length ? lines.map((line) => `- ${line}`).join('\n') : '';
};

const getChatbotResponse = async (conversationHistory, newUserMessage, collectedData = {}) => {
  const contextNoteParts = [];
  if (collectedData.intent) contextNoteParts.push(`intent = ${collectedData.intent}`);
  if (collectedData.budget) contextNoteParts.push(`budget = ${collectedData.budget}`);
  if (collectedData.bedrooms) contextNoteParts.push(`bedrooms = ${collectedData.bedrooms}`);
  if (collectedData.propertyAddress) contextNoteParts.push(`propertyAddress = ${collectedData.propertyAddress}`);
  if (collectedData.leadCaptured) contextNoteParts.push('leadCaptured = true');
  const contextNote = contextNoteParts.length ? `[Already know: ${contextNoteParts.join(', ')}] ` : '';

  const propertyFacts = formatPropertyFacts(collectedData.propertyDetails);

  const historyForGemini = conversationHistory.map((msg) => ({
    role: msg.role === 'bot' ? 'model' : 'user',
    parts: [{ text: msg.text }],
  }));

  const systemInstruction = {
    role: 'system',
    parts: [{
      text:
        SYSTEM_PROMPT +
        (contextNote ? `\n\nCONTEXT: ${contextNote}` : '') +
        (propertyFacts ? `\n\nPROPERTY FACTS (use only these):\n${propertyFacts}` : ''),
    }],
  };

  const runWithModel = async (activeModelName) => {
    if (!GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY is not set in environment variables');
    }

    const messages = [
      { role: 'system', content: systemInstruction.parts[0].text },
      ...historyForGemini.map((msg) => ({
        role: msg.role === 'model' ? 'assistant' : 'user',
        content: msg.parts?.[0]?.text || '',
      })),
      { role: 'user', content: newUserMessage },
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: activeModelName,
        messages,
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error(errorText || response.statusText);
      error.status = response.status;
      error.retryAfter = response.headers.get('retry-after');
      throw error;
    }

    const data = await response.json();
    const responseText = data?.choices?.[0]?.message?.content;

    if (!responseText || responseText.trim() === '') {
      return "I'm sorry, I didn't quite catch that. Could you rephrase?";
    }

    return responseText.trim();
  };

  try {
    return await runWithModel(GROQ_MODEL);
  } catch (error) {
    const status =
      error?.status ||
      error?.statusCode ||
      error?.response?.status;
    const message = error?.message || 'Unknown error';

    console.error('Groq API error:', {
      message,
      status,
      model: GROQ_MODEL,
    });

    const isNotFound =
      status === 404 ||
      message.toLowerCase().includes('not found') ||
      message.toLowerCase().includes('model');
    if (isNotFound && GROQ_FALLBACK_MODEL && GROQ_FALLBACK_MODEL !== GROQ_MODEL) {
      try {
        return await runWithModel(GROQ_FALLBACK_MODEL);
      } catch (fallbackError) {
        const fallbackStatus =
          fallbackError?.status ||
          fallbackError?.statusCode ||
          fallbackError?.response?.status;
        console.error('Groq fallback error:', {
          message: fallbackError?.message || 'Unknown error',
          status: fallbackStatus,
          model: GROQ_FALLBACK_MODEL,
        });
      }
    }

    if (status === 401 || status === 403 || message.toLowerCase().includes('api key')) {
      return "It looks like the API key isn't authorized for this model. Please verify the Groq API key and model access.";
    }

    if (status === 429 || message.toLowerCase().includes('quota')) {
      const retrySeconds = error?.retryAfter ? Number(error.retryAfter) : null;

      if (retrySeconds && retrySeconds <= MAX_RETRY_AFTER_SECONDS) {
        await sleep(retrySeconds * 1000);
        try {
          return await runWithModel(GROQ_MODEL);
        } catch (retryError) {
          console.error('Groq retry error:', retryError?.message || 'Unknown error');
        }
      }

      return retrySeconds
        ? `I'm a bit busy right now. Please try again in about ${Math.ceil(retrySeconds)} seconds, or share your name and phone number and James will call within 2 hours.`
        : "I'm temporarily unavailable. Please try again shortly, or share your name and phone number and James will call within 2 hours.";
    }

    return "Sorry, I had a small hiccup. Can you repeat what you said?";
  }
};

const detectLeadData = (userMessage, currentStage) => {
  const msg = userMessage.toLowerCase().trim();
  const detected = {};

  if (currentStage === 'intent') {
    if (msg.includes('buy') || msg === 'buy') detected.intent = 'buy';
    else if (msg.includes('rent') || msg === 'rent') detected.intent = 'rent';
    else if (msg.includes('explor') || msg.includes('looking') || msg.includes('just')) detected.intent = 'explore';
  }

  if (currentStage === 'budget') {
    if (msg.includes('300') && msg.includes('600')) detected.budget = '$300K-$600K';
    else if (msg.includes('under') || msg.includes('300')) detected.budget = 'Under $300K';
    else if (msg.includes('600') && msg.includes('1m')) detected.budget = '$600K-$1M';
    else if (msg.includes('over') || msg.includes('1m') || msg.includes('million')) detected.budget = 'Over $1M';
    else detected.budget = userMessage;
  }

  if (currentStage === 'bedrooms') {
    if (msg.includes('2')) detected.bedrooms = '2';
    else if (msg.includes('3')) detected.bedrooms = '3';
    else if (msg.includes('4') || msg.includes('4+')) detected.bedrooms = '4+';
    else detected.bedrooms = userMessage;
  }

  return detected;
};

const getNextStage = (currentStage) => {
  if (currentStage === 'greeting') return 'intent';
  if (currentStage === 'intent') return 'budget';
  if (currentStage === 'budget') return 'bedrooms';
  if (currentStage === 'bedrooms') return 'capture';
  if (currentStage === 'capture') return 'completed';
  return 'freeform';
};

module.exports = { getChatbotResponse, detectLeadData, getNextStage };
