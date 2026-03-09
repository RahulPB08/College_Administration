import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Loader2, User, Bot, MessageCircle, X, Maximize2, Minimize2 } from 'lucide-react';

const ChatPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const abortControllerRef = useRef(null);
  const chatboxRef = useRef(null);

  // Request timeout - 30 seconds
  const REQUEST_TIMEOUT = 30000;

  // Handle opening and closing the chat
  const toggleChat = () => {
    setIsOpen(prev => !prev);
  };

  // Toggle expanded mode
  const toggleExpanded = () => {
    setIsExpanded(prev => !prev);
  };

  // Handle clicks outside the chatbox to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && chatboxRef.current && !chatboxRef.current.contains(event.target)) {
        // Don't close if clicking on the chat icon itself
        const target = event.target;
        if (target.closest('[data-chat-toggle]')) return;

        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle chat submission
  const handleChat = async (e) => {
    e.preventDefault();
    const queryText = query.trim();
    if (!queryText) return;

    // Add user message
    setMessages(prev => [...prev, {
      text: queryText,
      sender: 'user',
      timestamp: new Date(),
      isError: false
    }]);

    setQuery('');
    setIsLoading(true);
    setError(null);

    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    try {
      // Get AI response with extended timeout
      const res = await Promise.race([
        fetch('http://127.0.0.1:8000/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `query=${encodeURIComponent(queryText)}`,
          signal
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Request timeout')), REQUEST_TIMEOUT)
        )
      ]);

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      const data = await res.json();
      const responseText = data.response || "I couldn't process that request";

      setMessages(prev => [...prev, {
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
        isError: !!data.error
      }]);
    } catch (err) {
      if (err.name !== 'AbortError') {
        const errorMsg = `Error: ${err.message}`;
        setError(err.message);
        setMessages(prev => [...prev, {
          text: errorMsg,
          sender: 'bot',
          timestamp: new Date(),
          isError: true
        }]);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  // Auto-scroll with throttling
  useEffect(() => {
    if (messages.length > 0 && isOpen) {
      const timeoutId = setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [messages, isOpen]);

  // Memoize message formatting function
  const formatResponse = useCallback((text) => {
    return text.split('\n').map((para, i) => (
      <p key={i} className="mb-2 last:mb-0">{para || <br />}</p>
    ));
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Auto-resize textarea
  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, []);

  // Update textarea height when input changes
  useEffect(() => {
    adjustTextareaHeight();
  }, [query, adjustTextareaHeight]);

  // Focus textarea when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  return (
    <>
      {/* Chat Icon Button */}
      <button
        data-chat-toggle
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div
          ref={chatboxRef}
          className={`fixed transition-all duration-300 ease-in-out ${
            isExpanded 
              ? 'bottom-12 right-12 w-3/4 max-w-4xl h-3/4 sm:w-2/3 md:w-3/5 lg:w-1/2'
              : 'bottom-24 right-6 w-80 sm:w-96 h-96'
          } bg-gray-900 rounded-xl shadow-2xl flex flex-col overflow-hidden border ${
            isExpanded ? 'border-blue-500' : 'border-gray-700'
          } animate-slide-up z-40`}
          style={{
            boxShadow: isExpanded ? '0 0 20px rgba(59, 130, 246, 0.5)' : undefined
          }}
        >
          {/* Chat Header */}
          <div className={`p-3 flex justify-between items-center transition-colors duration-300 ${
            isExpanded ? 'bg-gradient-to-r from-blue-700 to-blue-900' : 'bg-gray-800'
          } border-b ${
            isExpanded ? 'border-blue-600' : 'border-gray-700'
          }`}>
            <h2 className="text-white font-medium flex items-center">
              <Bot className={`w-5 h-5 mr-2 ${isExpanded ? 'text-blue-300' : 'text-blue-400'}`} />
              <span className={`${isExpanded ? 'text-lg' : 'text-base'}`}>Sggs Chat</span>
            </h2>
            <div className="flex items-center space-x-2">
              {/* Expand/Collapse Button */}
              <button
                onClick={toggleExpanded}
                className={`text-gray-400 hover:text-white transition-colors p-1 rounded-md ${
                  isExpanded ? 'bg-blue-700 hover:bg-blue-800' : 'hover:bg-gray-700'
                }`}
                aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
              >
                {isExpanded ? (
                  <Minimize2 size={18} />
                ) : (
                  <Maximize2 size={18} />
                )}
              </button>
              
              {/* Close Button */}
              <button
                onClick={toggleChat}
                className={`text-gray-400 hover:text-white transition-colors rounded-md p-1 ${
                  isExpanded ? 'hover:bg-blue-700' : 'hover:bg-gray-700'
                }`}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className={`flex-1 overflow-y-auto p-4 bg-gray-900 ${
            isExpanded ? 'custom-scrollbar' : ''
          }`}>
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <Bot className={`${isExpanded ? 'w-16 h-16' : 'w-12 h-12'} text-blue-400 mb-3`} />
                <h3 className={`${isExpanded ? 'text-xl' : 'text-lg'} font-medium text-white mb-2`}>
                  Hey, I'm Sggs Chat
                </h3>
                <p className={`${isExpanded ? 'text-base' : 'text-sm'} text-gray-300`}>
                  How can I help you today?
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`${
                      isExpanded ? 'max-w-[80%] p-4' : 'max-w-[85%] p-3'
                    } rounded-lg shadow-md ${
                      msg.sender === 'user'
                        ? `${isExpanded ? 'bg-blue-600 bg-gradient-to-br from-blue-500 to-blue-700' : 'bg-blue-600'} rounded-bl-lg rounded-tr-lg text-white`
                        : msg.isError
                          ? `${isExpanded ? 'bg-red-900 bg-gradient-to-br from-red-800 to-red-950' : 'bg-red-900'} rounded-br-lg rounded-tl-lg text-red-100`
                          : `${isExpanded ? 'bg-gray-800 bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gray-800'} rounded-br-lg rounded-tl-lg text-white`
                    }`}>
                      <div className={`${msg.isError ? 'text-red-200' : ''} ${isExpanded ? 'text-base' : 'text-sm'}`}>
                        {formatResponse(msg.text)}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
                {isLoading && (
                  <div className="flex justify-start">
                    <div className={`${
                      isExpanded ? 'p-4' : 'p-3'
                    } bg-gray-800 rounded-br-lg rounded-tl-lg max-w-[85%]`}>
                      <div className="flex space-x-2">
                        {[0, 150, 300].map(delay => (
                          <div
                            key={delay}
                            className={`${isExpanded ? 'w-3 h-3' : 'w-2 h-2'} rounded-full bg-blue-400 animate-bounce`}
                            style={{ animationDelay: `${delay}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className={`p-3 ${
            isExpanded ? 'bg-gradient-to-r from-gray-800 to-gray-900 p-4' : 'bg-gray-800 p-3'
          } border-t ${
            isExpanded ? 'border-blue-800' : 'border-gray-700'
          }`}>
            <form onSubmit={handleChat} className="flex space-x-2">
              <div className="relative flex-1">
                <textarea
                  ref={textareaRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleChat(e);
                    }
                  }}
                  placeholder="Type your message..."
                  className={`w-full py-2 px-3 bg-gray-700 border ${
                    isExpanded ? 'border-blue-600 focus:ring-2 focus:ring-blue-500' : 'border-gray-600 focus:ring-1 focus:ring-blue-500'
                  } rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-transparent resize-none ${
                    isExpanded ? 'text-base' : 'text-sm'
                  }`}
                  rows={1}
                  style={{ minHeight: '36px', maxHeight: isExpanded ? '150px' : '120px' }}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !query.trim()}
                className={`${
                  isExpanded ? 'p-3 rounded-lg' : 'p-2 rounded-lg'
                } transition-all duration-200 self-end ${
                  isLoading || !query.trim()
                    ? 'bg-gray-600 opacity-50 cursor-not-allowed'
                    : isExpanded 
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg'
                      : 'bg-blue-500 hover:bg-blue-600'
                }`}
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 size={isExpanded ? 20 : 18} className="animate-spin" />
                ) : (
                  <Send size={isExpanded ? 20 : 18} className="text-white" />
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CSS Animations and Custom Styles */}
      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2563eb;
        }
      `}</style>
    </>
  );
};

export default ChatPopup;