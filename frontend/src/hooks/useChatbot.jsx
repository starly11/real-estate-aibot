import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { API } from '../config/api';

const INITIAL_MESSAGE = {
  id: 'bot-initial',
  role: 'bot',
  text: "Hi! I'm Alex. Are you looking to buy, rent, or just exploring?",
  quickReplies: ['Buy', 'Rent', 'Just Exploring'],
};

const ChatbotContext = createContext(null);

export function ChatbotProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [typing, setTyping] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [stage, setStage] = useState('greeting');

  useEffect(() => {
    const savedSession = localStorage.getItem('chatSessionId');
    if (savedSession) setSessionId(savedSession);
  }, []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((current) => !current), []);

  const sendMessage = useCallback(
    async (text, options = {}) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setMessages((current) =>
        current.map((message) =>
          message.quickReplies ? { ...message, quickReplies: [] } : message,
        ),
      );
      setMessages((current) => [
        ...current,
        {
          id: `user-${Date.now()}`,
          role: 'user',
          text: trimmed,
        },
      ]);

      setTyping(true);

      try {
        const response = await fetch(API.chat, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: sessionId || null,
            message: trimmed,
            page: window.location.pathname,
            propertyAddress: options.propertyAddress || null,
            propertyDetails: options.propertyDetails || null,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`API ${response.status}: ${errorText}`);
        }

        const data = await response.json();

        if (data.sessionId && !sessionId) {
          setSessionId(data.sessionId);
          localStorage.setItem('chatSessionId', data.sessionId);
        }
        if (data.stage) {
          setStage(data.stage);
        }

        setTyping(false);
        setMessages((current) => [
          ...current,
          {
            id: `bot-${Date.now()}`,
            role: 'bot',
            text: data.reply || "Sorry, I didn't catch that. Please try again.",
          },
        ]);

        if (data.leadCaptured) {
          setLeadCaptured(true);
        }
      } catch (error) {
        console.error('Chatbot request failed:', error);
        setTyping(false);
        setMessages((current) => [
          ...current,
          {
            id: `bot-${Date.now()}`,
            role: 'bot',
            text: "Sorry, I'm having connection issues. Please try again or call us at (214) 555-0190.",
          },
        ]);
      }
    },
    [sessionId],
  );

  const buildPropertyDetails = (property) => {
    if (!property || typeof property !== 'object') return null;

    return {
      id: property.id,
      address: property.address,
      city: property.city,
      status: property.status,
      price: property.status === 'For Rent' ? `${property.price}/mo` : property.price,
      beds: property.beds,
      baths: property.baths,
      sqft: property.sqft,
      type: property.type,
      yearBuilt: property.yearBuilt,
      garage: property.garage,
      lotSize: property.lotSize,
      hoa: property.hoa,
      petFriendly: property.petFriendly,
      features: property.features,
      schools: property.schools,
      openHouse: property.openHouse,
    };
  };

  const askAboutProperty = useCallback(
    (propertyOrAddress) => {
      setIsOpen(true);
      if (typeof propertyOrAddress === 'string') {
        sendMessage(`Tell me about ${propertyOrAddress} at this address.`, {
          propertyAddress: propertyOrAddress,
        });
        return;
      }

      const details = buildPropertyDetails(propertyOrAddress);
      const address = propertyOrAddress?.address || 'this property';
      sendMessage(`Tell me about ${address}.`, {
        propertyAddress: propertyOrAddress?.address,
        propertyDetails: details,
      });
    },
    [sendMessage],
  );

  const value = useMemo(
    () => ({
      isOpen,
      messages,
      typing,
      open,
      close,
      toggle,
      sendMessage,
      askAboutProperty,
      leadCaptured,
      stage,
    }),
    [askAboutProperty, close, isOpen, leadCaptured, messages, open, sendMessage, stage, toggle, typing],
  );

  return <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>;
}

export function useChatbot() {
  const context = useContext(ChatbotContext);

  if (!context) {
    throw new Error('useChatbot must be used inside ChatbotProvider');
  }

  return context;
}
