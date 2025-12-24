import React, { useEffect } from 'react';
import { initializeTextSelection, cleanupTextSelection, getSelectedTextContext } from '../utils/text-selection';
import { setupThemeHandler } from '../utils/theme-handler';
import { logChatKitError, showUserFriendlyError, isRecoverableError, ChatKitError } from '../utils/error-handler';

// Define types for ChatKit widget API
interface ChatKitWidget {
  open: () => void;
  close: () => void;
  sendMessage: (message: string) => void;
  setContext?: (context: string) => void;
}

declare global {
  interface Window {
    OpenAIChatWidget?: ChatKitWidget;
    __pendingSelectedText?: string;
  }
}

const ChatKitIntegration: React.FC = () => {
  useEffect(() => {
    // Function to get ChatKit widget instance
    const getChatKitWidget = (): ChatKitWidget | null => {
      return typeof window !== 'undefined' && window.OpenAIChatWidget ? window.OpenAIChatWidget : null;
    };

    // Function to check if ChatKit script is loaded
    const isChatKitScriptLoaded = (): boolean => {
      // Check if the script tag exists and has loaded
      const scriptTags = document.querySelectorAll('script[src*="chat-widget"]');
      return scriptTags.length > 0;
    };

    // Function to check if ChatKit widget is initialized
    const isChatKitWidgetReady = (): boolean => {
      return getChatKitWidget() !== null;
    };

    // Check if ChatKit script is loaded
    if (!isChatKitScriptLoaded()) {
      const scriptLoadError = logChatKitError(
        new Error('ChatKit script may not have loaded properly'),
        'widget',
        'ChatKitIntegration initialization'
      );
      showUserFriendlyError(scriptLoadError);
    }

    // Function to send selected text to ChatKit widget
    const sendSelectedTextToChatKit = (selectedText: string): void => {
      // Validate the selected text
      if (!selectedText || selectedText.trim().length === 0) {
        console.warn('Empty selected text, not sending to ChatKit');
        return;
      }

      // Limit text length to prevent potential issues
      const trimmedText = selectedText.length > 1000
        ? selectedText.substring(0, 1000) + '...'
        : selectedText;

      const chatKitWidget = getChatKitWidget();

      if (chatKitWidget) {
        try {
          // First, try to set the context directly if the API supports it
          if (chatKitWidget.setContext) {
            chatKitWidget.setContext(trimmedText);
          }

          // Then open the chat widget to show the user
          chatKitWidget.open();

          // Send the selected text as an initial message to the assistant
          const message = `I have selected this text: "${trimmedText}". Can you explain this or answer questions about it?`;
          chatKitWidget.sendMessage(message);
        } catch (error) {
          const chatKitError = logChatKitError(error, 'widget', 'sendSelectedTextToChatKit');
          showUserFriendlyError(chatKitError);

          // For recoverable errors, we can still try to open the widget
          if (isRecoverableError(chatKitError)) {
            try {
              chatKitWidget.open();
            } catch (openError) {
              logChatKitError(openError, 'widget', 'openChatKitAfterError');
              showUserFriendlyError(logChatKitError(openError, 'widget', 'openChatKitAfterError'));
            }
          }
        }
      } else {
        // If the widget isn't loaded yet, store the context for later use
        const widgetNotReadyError = logChatKitError(
          new Error('ChatKit widget not available yet'),
          'widget',
          'sendSelectedTextToChatKit'
        );
        showUserFriendlyError(widgetNotReadyError);

        // Store the context for when the widget becomes available
        if (typeof window !== 'undefined') {
          window.__pendingSelectedText = trimmedText;

          // Set up a listener for when the widget loads
          const checkWidgetInterval = setInterval(() => {
            const widget = getChatKitWidget();
            if (widget) {
              clearInterval(checkWidgetInterval);
              // Use a timeout to ensure the widget is fully initialized
              setTimeout(() => {
                sendSelectedTextToChatKit(trimmedText);
              }, 100);
            }
          }, 500); // Check every 500ms

          // Clear interval after 30 seconds to avoid memory leaks
          setTimeout(() => {
            clearInterval(checkWidgetInterval);
          }, 30000);
        }
      }
    };

    // Handler for when text is selected
    const handleTextSelection = () => {
      const context = getSelectedTextContext();
      if (context && context.text) {
        sendSelectedTextToChatKit(context.text);
      }
    };

    // Initialize text selection with our custom handler
    initializeTextSelection(handleTextSelection);

    // Setup theme handler to respond to theme changes
    const cleanupThemeHandler = setupThemeHandler();

    // Check if there's any pending selected text from before the component mounted
    if (typeof window !== 'undefined' && window.__pendingSelectedText) {
      sendSelectedTextToChatKit(window.__pendingSelectedText);
      window.__pendingSelectedText = undefined;
    }

    // Cleanup function
    return () => {
      cleanupTextSelection();
      if (cleanupThemeHandler) {
        cleanupThemeHandler();
      }
    };
  }, []);

  return null; // This component doesn't render anything, it just manages the integration
};

export default ChatKitIntegration;