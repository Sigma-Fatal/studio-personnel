'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageSquare, X } from 'lucide-react';
import Chatbot from './Chatbot';

export default function ChatbotTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="rounded-full w-14 h-14 bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 transform transition-transform hover:scale-110"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Fermer le chatbot' : 'Ouvrir le chatbot'}
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </Button>
      </div>
      {isOpen && <Chatbot closeChat={() => setIsOpen(false)} />}
    </>
  );
}
