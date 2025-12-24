// Chat message interface
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  isStreaming?: boolean;
  citations?: Citation[];
}

// Citation interface
export interface Citation {
  id?: string;
  url: string;
  title: string;
  content_snippet: string;
  module: string;
  chapter: string;
  section_heading?: string;
  score?: number;
}

// Chat session interface
export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: Date;
  lastActive: Date;
  context?: string;
}

// Highlighted text context interface
export interface HighlightedTextContext {
  text: string;
  pageUrl: string;
  pageTitle: string;
  timestamp: Date;
}

// Chat request interface matching backend API
export interface ChatRequest {
  query: string;
  session_id?: string;
  selected_text_mode?: boolean;
  user_provided_context?: string;
}

// Chat response interface
export interface ChatResponse {
  type: 'response' | 'citations' | 'end' | 'error';
  data: any;
}

// Streaming response data
export interface ResponseData {
  content: string;
}

// Citation data
export interface CitationData {
  citations: Citation[];
}

// End data
export interface EndData {
  // Empty interface for end marker
}

// Error data
export interface ErrorData {
  error: string;
  details?: string;
}

// Event source message interface
export interface EventSourceMessage {
  type: 'response' | 'citations' | 'end' | 'error';
  data: ResponseData | CitationData | EndData | ErrorData;
}