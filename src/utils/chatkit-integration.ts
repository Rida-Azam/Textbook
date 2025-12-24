/**
 * Integration between text selection functionality and OpenAI ChatKit widget
 */

/**
 * Interface for ChatKit widget API (based on OpenAI documentation)
 */
interface ChatKitWidget {
  open: () => void;
  close: () => void;
  sendMessage: (message: string) => void;
  setContext: (context: string) => void;
}

/**
 * Get reference to the ChatKit widget instance
 * @returns ChatKit widget instance or null if not loaded
 */
export function getChatKitWidget(): ChatKitWidget | null {
  // The ChatKit widget should be available on the window object after loading
  // @ts-ignore - OpenAI ChatKit adds this to the window object
  return typeof window !== 'undefined' && window.OpenAIChatWidget ? window.OpenAIChatWidget : null;
}

/**
 * Send selected text as context to ChatKit widget
 * @param selectedTextContext - The selected text and context information
 */
export function sendSelectedTextToChatKit(selectedTextContext: string): void {
  const chatKitWidget = getChatKitWidget();

  if (chatKitWidget) {
    try {
      // First, try to set the context directly if the API supports it
      if (chatKitWidget.setContext) {
        chatKitWidget.setContext(selectedTextContext);
      }

      // Then open the chat widget to show the user
      chatKitWidget.open();

      // Optionally, we can also send the selected text as an initial message
      chatKitWidget.sendMessage(`I have selected this text: "${selectedTextContext}". Can you explain this or answer questions about it?`);
    } catch (error) {
      console.warn('Could not send selected text to ChatKit widget:', error);
    }
  } else {
    // If the widget isn't loaded yet, we could store the context for later use
    // or show a message to the user
    console.warn('ChatKit widget not available yet. Selected text will be available when widget loads.');

    // Store the context for when the widget becomes available
    if (typeof window !== 'undefined') {
      (window as any).__pendingSelectedText = selectedTextContext;

      // Set up a listener for when the widget loads
      const checkWidgetInterval = setInterval(() => {
        const widget = getChatKitWidget();
        if (widget) {
          clearInterval(checkWidgetInterval);
          sendSelectedTextToChatKit(selectedTextContext);
        }
      }, 500); // Check every 500ms

      // Clear interval after 30 seconds to avoid memory leaks
      setTimeout(() => {
        clearInterval(checkWidgetInterval);
      }, 30000);
    }
  }
}

/**
 * Initialize ChatKit integration with text selection
 * @param onTextSelected - Callback function to handle selected text
 */
export function initializeChatKitTextSelectionIntegration(onTextSelected: (context: any) => void): void {
  // This function can be used to integrate with the existing text selection functionality
  // For now, we'll just call the original callback and then send to ChatKit
  const originalCallback = onTextSelected;

  // Return a new callback that handles both the original functionality and ChatKit integration
  return function(context: any): void {
    // Call the original callback
    originalCallback(context);

    // Send the selected text to ChatKit
    if (context && context.text) {
      sendSelectedTextToChatKit(context.text);
    }
  };
}