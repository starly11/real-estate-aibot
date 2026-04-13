const axios = require('axios');

const sendWhatsAppNotification = async (message) => {
  const phone = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;

  if (!phone || !apiKey) {
    console.warn('CallMeBot credentials not set — WhatsApp notification skipped');
    return false;
  }

  try {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodedMessage}&apikey=${apiKey}`;

    const response = await axios.get(url, { timeout: 10000 });

    if (response.status === 200) {
      console.log('WhatsApp notification sent successfully');
      return true;
    }

    console.warn('CallMeBot returned unexpected status:', response.status);
    return false;
  } catch (error) {
    console.error('WhatsApp notification failed:', error.message);
    return false;
  }
};

module.exports = { sendWhatsAppNotification };
