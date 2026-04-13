const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const model = genAI.getGenerativeModel({
  model: modelName,
  generationConfig: {
    maxOutputTokens: 300,
    temperature: 0.7,
    topP: 0.9,
  },
});

module.exports = { genAI, model, modelName };
