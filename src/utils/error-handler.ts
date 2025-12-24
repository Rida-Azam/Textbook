/**
 * Error handling utilities for ChatKit integration
 */

// Define error types for better error handling
export interface ChatKitError {
  type: 'network' | 'widget' | 'assistant' | 'user';
  message: string;
  timestamp: Date;
  originalError?: any;
}

/**
 * Log an error with proper categorization
 * @param error The error to log
 * @param type The type of error
 * @param context Additional context about where the error occurred
 */
export function logChatKitError(error: any, type: ChatKitError['type'], context: string = ''): ChatKitError {
  const chatKitError: ChatKitError = {
    type,
    message: error.message || String(error) || 'Unknown error occurred',
    timestamp: new Date(),
    originalError: error
  };

  console.error(`ChatKit Error [${type}] in ${context}:`, chatKitError);

  // In a production environment, you might want to send this to an error tracking service
  // Example: sendErrorToAnalytics(chatKitError);

  return chatKitError;
}

/**
 * Show a user-friendly error message
 * @param error The error that occurred
 */
export function showUserFriendlyError(error: ChatKitError): void {
  let userMessage = '';

  switch (error.type) {
    case 'network':
      userMessage = 'There was a network issue connecting to the assistant. Please check your internet connection and try again.';
      break;
    case 'widget':
      userMessage = 'The chat widget is having trouble loading. Please refresh the page or try again later.';
      break;
    case 'assistant':
      userMessage = 'The assistant is temporarily unavailable. Please try again in a few moments.';
      break;
    case 'user':
      userMessage = error.message;
      break;
    default:
      userMessage = 'An unexpected error occurred. Please try again.';
  }

  // In a real implementation, you might want to show this error in a UI element
  // For now, we'll log it and potentially show a browser alert in development
  console.warn('User-friendly error message:', userMessage);

  // In production, you would show this in an appropriate UI element
  // For example, you could create a temporary notification or update a status element
}

/**
 * Validate if the error is likely recoverable
 * @param error The error to check
 * @returns True if the error is recoverable, false otherwise
 */
export function isRecoverableError(error: ChatKitError): boolean {
  // Network errors are often recoverable
  if (error.type === 'network') {
    return true;
  }

  // Some assistant errors might be temporary
  if (error.type === 'assistant') {
    const lowerMessage = error.message.toLowerCase();
    return lowerMessage.includes('rate limit') ||
           lowerMessage.includes('temporarily') ||
           lowerMessage.includes('busy');
  }

  // Widget errors might be recoverable depending on the specific issue
  if (error.type === 'widget') {
    const lowerMessage = error.message.toLowerCase();
    return lowerMessage.includes('not loaded') ||
           lowerMessage.includes('not initialized');
  }

  return false;
}