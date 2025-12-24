# ChatKit Integration Testing Guide

This document provides comprehensive testing procedures for the ChatKit RAG Chatbot Integration.

## Prerequisites

Before running the tests, ensure:
1. OpenAI Assistant is properly configured with textbook content
2. Assistant ID is correctly set in `docusaurus.config.js`
3. Development server is running

## Test Cases

### T028: Query "what is ros" → correct answer with source

1. **Setup**:
   - Start the development server: `npm run start`
   - Navigate to any textbook page
   - Ensure the ChatKit widget is loaded and visible

2. **Test Steps**:
   - Open the ChatKit widget by clicking the chat icon or button
   - Type the query: "what is ros"
   - Submit the query
   - Wait for the response

3. **Expected Results**:
   - The assistant should provide a correct explanation of ROS (Robot Operating System)
   - The response should be grounded in the textbook content
   - If possible, the assistant should cite or reference the relevant sections

4. **Pass Criteria**:
   - Response is accurate and relevant to ROS
   - Response is based on textbook content (not hallucinated)
   - Response includes proper citations if the feature is supported

### Additional Test Cases

#### Basic Functionality Tests
1. **Widget Loading Test**:
   - Navigate to different textbook pages
   - Verify the ChatKit widget loads without errors on all pages
   - Check browser console for any errors

2. **Text Selection Test**:
   - Select text on any page
   - Verify the "Ask about this" button appears
   - Click the button and verify it opens the chat widget with the selected text context
   - Test with various text lengths (short, medium, long)

3. **Theme Consistency Test**:
   - Verify the ChatKit widget uses the #0055FF primary color
   - Switch between dark/light modes and verify the widget adapts
   - Check that animations and glowing effects are present

4. **Error Handling Test**:
   - Test the widget when the OpenAI Assistant is unavailable
   - Verify user-friendly error messages are displayed
   - Check that the application gracefully handles network errors

#### Edge Case Tests
1. **Long Text Selection**:
   - Select very long text passages (>1000 characters)
   - Verify the system handles it gracefully without performance issues
   - Check that text is properly truncated if needed

2. **Mobile Responsiveness**:
   - Test on various screen sizes (mobile, tablet, desktop)
   - Verify the widget is usable on touch devices
   - Check that the "Ask about this" button positions correctly on mobile

3. **Concurrent Usage**:
   - Test multiple interactions in sequence
   - Verify the system doesn't crash or become unresponsive

## Success Criteria Verification

Check that all the following success criteria are met:

- SC-001: Chatbot is available on every textbook page
- SC-002: Responses are grounded in textbook content
- SC-003: Text selection context is properly sent to assistant
- SC-004: UI matches the #0055FF theme consistently
- SC-005: Dark/light mode switching works properly
- SC-006: No "Failed to fetch" errors occur during normal operation
- SC-007: Mobile experience is responsive and usable
- SC-008: Error handling provides user-friendly messages

## Troubleshooting

If tests fail:

1. **Widget not loading**: Check that the Assistant ID is correct in `docusaurus.config.js`
2. **Wrong theme**: Verify `chatkit-theme.css` is properly loaded
3. **Text selection not working**: Check browser console for JavaScript errors
4. **No responses**: Verify the OpenAI Assistant has been properly trained with textbook content