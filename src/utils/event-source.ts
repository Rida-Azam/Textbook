import { ChatRequest, EventSourceMessage } from '../types/chat';

/**
 * Interface for EventSource wrapper options
 */
interface EventSourceOptions {
  onOpen?: () => void;
  onMessage: (message: EventSourceMessage) => void;
  onError?: (error: Error) => void;
  onClose?: () => void;
}

/**
 * A wrapper class for EventSource to handle streaming responses from the RAG backend
 */
export class StreamingEventSource {
  private eventSource: EventSource | null = null;
  private onMessageCallback: (message: EventSourceMessage) => void;
  private onErrorCallback?: (error: Error) => void;
  private onCloseCallback?: () => void;
  private onOpenCallback?: () => void;

  constructor(options: EventSourceOptions) {
    this.onMessageCallback = options.onMessage;
    this.onErrorCallback = options.onError;
    this.onCloseCallback = options.onClose;
    this.onOpenCallback = options.onOpen;
  }

  /**
   * Connect to the streaming endpoint
   * @param url The streaming endpoint URL
   * @param requestData The request data to send to the endpoint
   */
  connect(url: string, requestData: ChatRequest): void {
    // Close any existing connection
    this.disconnect();

    // Create the request body
    const body = JSON.stringify(requestData);

    // Create a new EventSource using a polyfill approach since native EventSource doesn't support POST
    this.createEventSourcePolyfill(url, body);
  }

  /**
   * Create an EventSource polyfill using fetch for POST requests
   * @param url The streaming endpoint URL
   * @param body The request body to send
   */
  private createEventSourcePolyfill(url: string, body: string): void {
    // Since native EventSource doesn't support POST requests, we'll use fetch with ReadableStream
    const controller = new AbortController();

    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'Cache': 'no-cache',
      },
      body: body,
      signal: controller.signal,
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (response.body) {
        // Call the onOpen callback
        if (this.onOpenCallback) {
          this.onOpenCallback();
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        const readStream = async () => {
          try {
            while (true) {
              const { done, value } = await reader.read();

              if (done) {
                break;
              }

              // Decode the chunk and add to buffer
              buffer += decoder.decode(value, { stream: true });

              // Process complete lines (SSE format)
              const lines = buffer.split('\n');
              buffer = lines.pop() || ''; // Keep the incomplete line in buffer

              for (const line of lines) {
                if (line.startsWith('data: ')) {
                  try {
                    // Parse the JSON data
                    const dataStr = line.slice(6); // Remove 'data: ' prefix
                    if (dataStr.trim()) {
                      const message: EventSourceMessage = JSON.parse(dataStr);
                      this.onMessageCallback(message);
                    }
                  } catch (e) {
                    console.error('Error parsing SSE data:', e);
                    if (this.onErrorCallback) {
                      this.onErrorCallback(new Error('Error parsing server response'));
                    }
                  }
                } else if (line.startsWith('event: ')) {
                  // Handle event type if needed
                  const eventType = line.slice(7); // Remove 'event: ' prefix
                  // Currently not used, but could be implemented for specific event types
                } else if (line.startsWith('error: ')) {
                  // Handle error messages from server
                  const errorMsg = line.slice(7); // Remove 'error: ' prefix
                  if (this.onErrorCallback) {
                    this.onErrorCallback(new Error(errorMsg));
                  }
                }
              }
            }

            // Process any remaining buffer content
            if (buffer.trim()) {
              const trimmedBuffer = buffer.trim();
              if (trimmedBuffer.startsWith('data: ')) {
                try {
                  const dataStr = trimmedBuffer.slice(6);
                  if (dataStr.trim()) {
                    const message: EventSourceMessage = JSON.parse(dataStr);
                    this.onMessageCallback(message);
                  }
                } catch (e) {
                  console.error('Error parsing remaining SSE data:', e);
                  if (this.onErrorCallback) {
                    this.onErrorCallback(new Error('Error parsing server response'));
                  }
                }
              }
            }
          } catch (error) {
            console.error('Error reading stream:', error);
            if (this.onErrorCallback) {
              this.onErrorCallback(error instanceof Error ? error : new Error('Stream error'));
            }
          } finally {
            // Call the onClose callback
            if (this.onCloseCallback) {
              this.onCloseCallback();
            }
          }
        };

        readStream();
      } else {
        if (this.onErrorCallback) {
          this.onErrorCallback(new Error('Response body is null'));
        }
      }
    })
    .catch(error => {
      console.error('Error connecting to stream:', error);
      if (this.onErrorCallback) {
        this.onErrorCallback(error instanceof Error ? error : new Error('Connection error'));
      }
    });
  }

  /**
   * Disconnect from the streaming endpoint
   */
  disconnect(): void {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }

  /**
   * Check if the connection is currently active
   * @returns True if connected, false otherwise
   */
  isConnected(): boolean {
    return this.eventSource !== null;
  }
}

/**
 * Convenience function to create and connect a streaming event source
 * @param url The streaming endpoint URL
 * @param requestData The request data to send
 * @param options EventSource options
 * @returns A StreamingEventSource instance
 */
export function createStreamingEventSource(
  url: string,
  requestData: ChatRequest,
  options: EventSourceOptions
): StreamingEventSource {
  const streamingEventSource = new StreamingEventSource(options);
  streamingEventSource.connect(url, requestData);
  return streamingEventSource;
}