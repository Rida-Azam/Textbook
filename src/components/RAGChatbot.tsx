import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { StreamingEventSource, createStreamingEventSource } from '../utils/event-source';
import { initializeTextSelection, cleanupTextSelection } from '../utils/text-selection';
import { ChatMessage, ChatSession, ChatRequest, HighlightedTextContext } from '../types/chat';
import styles from '../css/rag-chatbot.module.css';

interface RAGChatbotProps {
  backendUrl?: string;
}

const RAGChatbot: React.FC<RAGChatbotProps> = ({ backendUrl = 'http://localhost:8000/api/chat' }) => {
  // State for chat functionality
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const [selectedTextContext, setSelectedTextContext] = useState<HighlightedTextContext | null>(null);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const eventSourceRef = useRef<StreamingEventSource | null>(null);

  // Initialize text selection when component mounts
  useEffect(() => {
    initializeTextSelection(handleTextSelection);

    // Generate a session ID if one doesn't exist
    if (!sessionId) {
      setSessionId(`session_${Date.now()}`);
    }

    // Cleanup on unmount
    return () => {
      cleanupTextSelection();
      if (eventSourceRef.current) {
        eventSourceRef.current.disconnect();
      }
    };
  }, [sessionId]);

  // Scroll to bottom of messages when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Optimize for mobile performance - debounce scrolling
  useEffect(() => {
    const handleResize = () => {
      // This helps with mobile performance by ensuring proper sizing
      if (messagesEndRef.current) {
        scrollToBottom();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle selected text
  const handleTextSelection = (context: HighlightedTextContext) => {
    setSelectedTextContext(context);
    setIsOpen(true); // Open the chat if it's not already open

    // Optionally, we could pre-fill a message about the selected text
    setInputValue(`Explain this: ${context.text.substring(0, 100)}${context.text.length > 100 ? '...' : ''}`);

    // Focus the input field
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Scroll to bottom of messages container
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle sending a message
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    try {
      setIsLoading(true);
      setError(null);

      // Add user message to the chat
      const userMessage: ChatMessage = {
        id: `msg_${Date.now()}`,
        content: inputValue,
        role: 'user',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage]);

      // Prepare the request
      const chatRequest: ChatRequest = {
        query: inputValue,
        session_id: sessionId,
        selected_text_mode: !!selectedTextContext,
        user_provided_context: selectedTextContext?.text || undefined,
      };

      // Reset selected text context after using it
      setSelectedTextContext(null);

      // Create a new streaming event source
      if (eventSourceRef.current) {
        eventSourceRef.current.disconnect();
      }

      // Create assistant message placeholder
      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        content: '',
        role: 'assistant',
        timestamp: new Date(),
        isStreaming: true,
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Connect to the streaming endpoint
      eventSourceRef.current = createStreamingEventSource(
        backendUrl,
        chatRequest,
        {
          onOpen: () => {
            console.log('Connected to streaming endpoint');
          },
          onMessage: (message) => {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1];
              if (lastMessage.role === 'assistant' && lastMessage.isStreaming) {
                // Update the last message with new content
                const updatedMessages = [...prev];
                const updatedMessage = { ...lastMessage };

                if (message.type === 'response') {
                  updatedMessage.content += (message.data as any).content || '';
                } else if (message.type === 'citations') {
                  updatedMessage.citations = (message.data as any).citations;
                } else if (message.type === 'end') {
                  updatedMessage.isStreaming = false;
                }

                updatedMessages[updatedMessages.length - 1] = updatedMessage;
                return updatedMessages;
              }
              return prev;
            });
          },
          onError: (error) => {
            console.error('Streaming error:', error);
            // Provide more user-friendly error messages
            let errorMessage = 'Connection failed';
            if (error.message.includes('Failed to fetch')) {
              errorMessage = 'Unable to connect to the server. Please check if the backend is running.';
            } else if (error.message.includes('NetworkError')) {
              errorMessage = 'Network error occurred. Please check your connection.';
            } else {
              errorMessage = error.message;
            }
            setError(errorMessage);
            setIsLoading(false);

            // Update the last message to show it's no longer streaming
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1];
              if (lastMessage.role === 'assistant' && lastMessage.isStreaming) {
                const updatedMessages = [...prev];
                const updatedMessage = { ...lastMessage, isStreaming: false };
                updatedMessages[updatedMessages.length - 1] = updatedMessage;
                return updatedMessages;
              }
              return prev;
            });
          },
          onClose: () => {
            console.log('Streaming connection closed');
            setIsLoading(false);
          }
        }
      );

      // Clear input
      setInputValue('');
    } catch (err) {
      console.error('Error sending message:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setIsLoading(false);
    }
  };

  // Handle key press in input field
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Toggle chat panel open/closed
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Close chat panel
  const closeChat = () => {
    setIsOpen(false);
  };

  return (
    <div className={styles.chatbotContainer}>
      {/* Floating widget/panel */}
      <div
        className={`${styles.floatingWidget} ${isOpen ? styles.open : ''}`}
        onClick={isOpen ? undefined : toggleChat}
      >
        {isOpen ? (
          <div className={styles.chatPanel}>
            {/* Chat header */}
            <div className={styles.chatHeader}>
              <h3>Textbook Assistant</h3>
              <button className={styles.closeButton} onClick={closeChat} aria-label="Close chat">
                ×
              </button>
            </div>

            {/* Messages container */}
            <div className={styles.messagesContainer}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`${styles.message} ${styles[message.role]}`}
                >
                  {message.role === 'assistant' && message.content ? (
                    <div className={styles.markdownContent}>
                      <ReactMarkdown>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <div>{message.content}</div>
                  )}
                  {message.isStreaming && (
                    <div className={styles.streamingIndicator}>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className={styles.loadingState}>
                  <div className={styles.streamingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
              {error && (
                <div className={styles.errorState}>
                  Error: {error}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div className={styles.inputArea}>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about the textbook..."
                disabled={isLoading}
              />
              <button
                className={styles.sendButton}
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                aria-label="Send message"
              >
                &rarr;
              </button>
            </div>
          </div>
        ) : (
          // Just the floating button when closed
          <div className={styles.floatingWidget}>
            <span>🤖</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default RAGChatbot;