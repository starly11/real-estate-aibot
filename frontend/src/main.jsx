import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { ChatbotProvider } from './hooks/useChatbot';
import { ToastProvider } from './components/ui/ToastProvider';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ChatbotProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ChatbotProvider>
  </BrowserRouter>,
);
