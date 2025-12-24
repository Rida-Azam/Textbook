import { HighlightedTextContext } from '../types/chat';

// Reference to the "Ask about this" button element
let askButton: HTMLElement | null = null;

// Reference to the callback function that will handle the selected text
let onTextSelectedCallback: ((context: HighlightedTextContext) => void) | null = null;

/**
 * Initialize text selection functionality
 * @param onTextSelected - Callback function to handle selected text
 */
export function initializeTextSelection(onTextSelected: (context: HighlightedTextContext) => void): void {
  onTextSelectedCallback = onTextSelected;

  // Add event listeners for mouseup and selectionchange
  document.addEventListener('mouseup', handleTextSelection);
  document.addEventListener('selectionchange', handleTextSelectionChange);
}

/**
 * Clean up text selection functionality
 */
export function cleanupTextSelection(): void {
  document.removeEventListener('mouseup', handleTextSelection);
  document.removeEventListener('selectionchange', handleTextSelectionChange);

  // Remove the ask button if it exists
  if (askButton && askButton.parentNode) {
    askButton.parentNode.removeChild(askButton);
    askButton = null;
  }

  onTextSelectedCallback = null;
}

/**
 * Handle text selection on mouseup event
 */
function handleTextSelection(): void {
  setTimeout(() => {
    const selection = window.getSelection();
    if (!selection) return;

    const selectedText = selection.toString().trim();

    if (selectedText && selectedText.length > 0) {
      // Show the "Ask about this" button near the selection
      showAskButton(selection);
    } else {
      // Hide the button if no text is selected
      hideAskButton();
    }
  }, 0);
}

/**
 * Handle text selection on selectionchange event
 */
function handleTextSelectionChange(): void {
  // This function can be used for additional selection handling if needed
}

/**
 * Show the "Ask about this" button near the text selection
 * @param selection - The current text selection
 */
function showAskButton(selection: Selection): void {
  // Remove existing button if present
  if (askButton && askButton.parentNode) {
    askButton.parentNode.removeChild(askButton);
  }

  // Get the selected text to ensure it's not empty
  const selectedText = selection.toString().trim();
  if (!selectedText) {
    return; // Don't show button if no text is selected
  }

  // Limit the button display to reasonable text lengths
  if (selectedText.length > 1000) {
    console.warn('Selected text is too long (>1000 characters), not showing ask button');
    return;
  }

  // Create the button element
  askButton = document.createElement('button');
  askButton.className = 'askAboutThisButton';
  askButton.innerHTML = '🤖 Ask about this';
  askButton.setAttribute('aria-label', 'Ask about selected text');
  askButton.setAttribute('role', 'button');
  askButton.setAttribute('tabindex', '0');

  // Add click event to send the selected text
  askButton.addEventListener('click', handleAskButtonClick);
  askButton.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleAskButtonClick();
    }
  });

  // Position the button near the selection
  try {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    // Position the button above the selection with bounds checking
    const topPosition = Math.max(10, rect.top + window.scrollY - 40);
    const leftPosition = Math.max(10, Math.min(window.innerWidth - 100, rect.left + window.scrollX + rect.width / 2));

    askButton.style.position = 'fixed';
    askButton.style.top = `${topPosition}px`;
    askButton.style.left = `${leftPosition}px`;
    askButton.style.zIndex = '10000';

    // Add to document body
    document.body.appendChild(askButton);
  } catch (e) {
    // If getting range fails, don't show the button
    console.warn('Could not position ask button at selection, skipping display');
  }
}

/**
 * Hide the "Ask about this" button
 */
function hideAskButton(): void {
  if (askButton && askButton.parentNode) {
    askButton.parentNode.removeChild(askButton);
    askButton = null;
  }
}

/**
 * Handle click on the "Ask about this" button
 */
function handleAskButtonClick(): void {
  const selection = window.getSelection();
  if (!selection) return;

  const selectedText = selection.toString().trim();
  if (!selectedText) return;

  // Create context object with the selected text and page information
  const context: HighlightedTextContext = {
    text: selectedText,
    pageUrl: window.location.href,
    pageTitle: document.title,
    timestamp: new Date()
  };

  // Call the callback function if available
  if (onTextSelectedCallback) {
    onTextSelectedCallback(context);
  }

  // Clear the selection
  selection.removeAllRanges();

  // Hide the button
  hideAskButton();
}

/**
 * Get the currently selected text
 * @returns The selected text or empty string if no text is selected
 */
export function getSelectedText(): string {
  const selection = window.getSelection();
  return selection ? selection.toString().trim() : '';
}

/**
 * Check if text is currently selected
 * @returns True if text is selected, false otherwise
 */
export function isTextSelected(): boolean {
  return getSelectedText().length > 0;
}

/**
 * Get the context of currently selected text
 * @returns HighlightedTextContext object or null if no text is selected
 */
export function getSelectedTextContext(): HighlightedTextContext | null {
  const selectedText = getSelectedText();
  if (!selectedText) return null;

  return {
    text: selectedText,
    pageUrl: window.location.href,
    pageTitle: document.title,
    timestamp: new Date()
  };
}