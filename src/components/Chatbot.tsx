import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Input } from '@/components/ui/input';
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Minimize2,
  Maximize2,
  Zap,
  Lightbulb,
  Code,
  Cloud,
  PhoneCall,
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'action';
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm TRINEXTGEN's assistant. How can we help engineer your next project?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPhoneHovered, setIsPhoneHovered] = useState(false);
  const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const width = cardRef.current?.offsetWidth ?? 384;
      const height = (isMinimized ? 64 : 560) + 24;
      const x = Math.max(12, window.innerWidth - width - 24);
      const y = Math.max(12, window.innerHeight - height);
      setPosition(({ x: prevX, y: prevY }) => ({
        x: prevX || x,
        y: prevY || y,
      }));
    }
  }, [isOpen, isMinimized]);

  const onMouseDownHeader = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    setIsDragging(true);
    const rect = cardRef.current.getBoundingClientRect();
    setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    e.preventDefault();
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const width = cardRef.current?.offsetWidth ?? 384;
      const height = cardRef.current?.offsetHeight ?? (isMinimized ? 64 : 560);
      const nextX = e.clientX - dragOffset.x;
      const nextY = e.clientY - dragOffset.y;
      const clampedX = Math.min(Math.max(8, nextX), window.innerWidth - width - 8);
      const clampedY = Math.min(Math.max(8, nextY), window.innerHeight - height - 8);
      setPosition({ x: clampedX, y: clampedY });
    };
    const onMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging, dragOffset.x, dragOffset.y, isMinimized]);

  const quickActions = [
    { icon: Code, text: 'AI & Software' },
    { icon: Cloud, text: 'Cloud & SaaS' },
    { icon: Zap, text: 'Automation' },
    { icon: Lightbulb, text: 'Consultation' },
  ];

  const getBotReply = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('price') || q.includes('cost') || q.includes('quote')) {
      return 'Project scoping depends on architecture complexity and timeline. Share your requirements on the Contact page or reach us at trinextgen@gmail.com for a tailored estimate.';
    }
    if (q.includes('ai') || q.includes('ml') || q.includes('llm')) {
      return 'We engineer custom LLM orchestration, RAG pipelines, computer vision, and predictive ML systems in Python, PyTorch, and FastAPI.';
    }
    if (q.includes('contact') || q.includes('call') || q.includes('phone')) {
      return 'You can reach our engineering team directly at +91 62637 16688 or email trinextgen@gmail.com.';
    }
    return 'Thanks for reaching out to TRINEXTGEN! Our team specializes in AI engineering, custom software, SaaS platforms, and cloud DevOps. Use the Contact page or WhatsApp button for an immediate response.';
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping) return;

    const currentInput = inputValue.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      text: currentInput,
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotReply(currentInput),
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 650);
  };

  const handleQuickAction = (action: string) => {
    if (isTyping) return;
    const actionMessage: Message = {
      id: Date.now().toString(),
      text: `I'm interested in ${action}`,
      sender: 'user',
      timestamp: new Date(),
      type: 'action',
    };
    setMessages((prev) => [...prev, actionMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `${action} is one of our core engineering practices. Share your goals on our Contact page or call +91 62637 16688 to schedule an architecture review.`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 650);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col-reverse items-center gap-3">
          <Button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-electric-blue hover:bg-primary-dark text-on-electric-blue shadow-strong border border-border-dark transition-all duration-200 hover:scale-105"
            size="lg"
            aria-label="Open TRINEXTGEN assistant"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>

          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Button
                onMouseEnter={() => setIsPhoneHovered(true)}
                onMouseLeave={() => setIsPhoneHovered(false)}
                onClick={() => {
                  window.location.href = 'tel:+916263716688';
                }}
                className="w-11 h-11 rounded-full bg-primary-dark hover:bg-secondary-dark text-cyan border border-border-dark shadow-lg"
                size="icon"
                aria-label="Call us"
              >
                <PhoneCall className="w-5 h-5" />
              </Button>
              {isPhoneHovered && (
                <div className="absolute right-full top-1/2 -translate-y-1/2 mr-2 bg-primary-dark text-off-white font-label text-xs rounded-xs py-1 px-2 whitespace-nowrap z-50 border border-border-dark shadow-sm">
                  +91 62637 16688
                </div>
              )}
            </div>

            <div className="relative">
              <Button
                onMouseEnter={() => setIsWhatsAppHovered(true)}
                onMouseLeave={() => setIsWhatsAppHovered(false)}
                onClick={() => {
                  const text = encodeURIComponent("Hi TRINEXTGEN, I'm interested in your services.");
                  window.open(`https://wa.me/916263716688?text=${text}`, '_blank');
                }}
                className="w-11 h-11 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
                size="icon"
                aria-label="Message on WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </Button>
              {isWhatsAppHovered && (
                <div className="absolute right-full top-1/2 -translate-y-1/2 mr-2 bg-primary-dark text-off-white font-label text-xs rounded-xs py-1 px-2 whitespace-nowrap z-50 border border-border-dark shadow-sm">
                  WhatsApp
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <Card
          ref={cardRef}
          className={`fixed w-[min(384px,calc(100vw-24px))] shadow-strong border border-border-dark bg-light-surface-alt z-50 rounded-sm overflow-hidden transition-all duration-200 ${
            isMinimized ? 'h-16' : 'h-[560px]'
          }`}
          style={{
            left: position.x,
            top: position.y,
            cursor: isDragging ? ('grabbing' as const) : 'default',
          }}
        >
          <CardHeader
            onMouseDown={onMouseDownHeader}
            className="py-3 px-4 bg-primary-dark text-off-white border-b border-border-dark select-none cursor-move"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-electric-blue/20 border border-border-dark rounded-xs flex items-center justify-center text-cyan">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="font-headline text-sm font-semibold text-off-white">
                    TRINEXTGEN Assistant
                  </CardTitle>
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2 h-2 bg-cyan rounded-full animate-pulse" />
                    <span className="font-label text-[11px] text-muted-text uppercase">
                      Online
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-muted-text hover:text-off-white hover:bg-secondary-dark h-8 w-8 p-0"
                  aria-label="Minimize chat"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-muted-text hover:text-off-white hover:bg-secondary-dark h-8 w-8 p-0"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {!isMinimized && (
            <CardContent className="p-0 flex flex-col h-[calc(560px-62px)]">
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-light-surface">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`flex items-start space-x-2 max-w-[85%] ${
                        message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-xs flex items-center justify-center shrink-0 ${
                          message.sender === 'user'
                            ? 'bg-electric-blue text-on-electric-blue'
                            : 'bg-primary-dark text-cyan'
                        }`}
                      >
                        {message.sender === 'user' ? (
                          <User className="w-3.5 h-3.5" />
                        ) : (
                          <Bot className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div
                        className={`px-3.5 py-2.5 rounded-sm border ${
                          message.sender === 'user'
                            ? 'bg-electric-blue text-on-electric-blue border-electric-blue'
                            : 'bg-light-surface-alt text-light-on-surface border-light-border'
                        }`}
                      >
                        <p className="font-body text-body-sm">{message.text}</p>
                        <span className="font-label text-[10px] opacity-70 block mt-1">
                          {message.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="w-7 h-7 rounded-xs bg-primary-dark text-cyan flex items-center justify-center">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                      <div className="px-4 py-3 rounded-sm bg-light-surface-alt border border-light-border">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-light-on-surface-muted rounded-full animate-bounce" />
                          <div
                            className="w-1.5 h-1.5 bg-light-on-surface-muted rounded-full animate-bounce"
                            style={{ animationDelay: '0.1s' }}
                          />
                          <div
                            className="w-1.5 h-1.5 bg-light-on-surface-muted rounded-full animate-bounce"
                            style={{ animationDelay: '0.2s' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {messages.length === 1 && (
                <div className="p-3 border-t border-light-border bg-light-surface-alt">
                  <p className="font-label text-[11px] text-light-on-surface-muted uppercase mb-2">
                    Quick Topics
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleQuickAction(action.text)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 border border-light-border rounded-xs font-body text-xs text-light-on-surface hover:border-electric-blue hover:text-electric-blue transition-colors text-left"
                      >
                        <action.icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{action.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3 border-t border-light-border bg-light-surface-alt">
                <div className="flex space-x-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask about AI, software, or projects..."
                    className="flex-1 rounded-xs bg-light-surface border-light-border"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    size="sm"
                    className="bg-electric-blue hover:bg-primary-dark text-on-electric-blue rounded-xs"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      )}
    </>
  );
};

export default Chatbot;
