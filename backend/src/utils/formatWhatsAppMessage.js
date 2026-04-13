const formatWhatsAppMessage = (lead) => {
  const lines = [
    '🏠 *New Lead — Prestige Realty*',
    '',
    `👤 *Name:* ${lead.name}`,
    `📱 *Phone:* ${lead.phone}`,
    lead.email ? `📧 *Email:* ${lead.email}` : null,
    '',
    `🎯 *Looking to:* ${lead.intent === 'buy' ? 'Buy' : lead.intent === 'rent' ? 'Rent' : 'Explore'}`,
    lead.budget ? `💰 *Budget:* ${lead.budget}` : null,
    lead.bedrooms ? `🛏️ *Bedrooms:* ${lead.bedrooms}` : null,
    lead.propertyAddress ? `🏡 *Property asked about:* ${lead.propertyAddress}` : null,
    '',
    `📍 *Source:* ${lead.source === 'chatbot' ? 'AI Chatbot' : 'Contact Form'}`,
    `🕐 *Time:* ${new Date(lead.createdAt).toLocaleString('en-US', {
      timeZone: 'America/Chicago',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })} CST`,
    '',
    '⚡ Reply within 2 hours to close this lead!',
  ];

  return lines.filter((line) => line !== null).join('\n');
};

module.exports = { formatWhatsAppMessage };
