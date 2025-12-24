# ChatKit Setup Instructions

This document explains how to set up the OpenAI Assistant for the ChatKit integration with the Physical AI & Humanoid Robotics textbook.

## Prerequisites

1. An OpenAI account with API access
2. OpenAI API key with Assistant API permissions
3. Textbook content in digital format for retrieval

## Creating the OpenAI Assistant

1. **Log into OpenAI Platform**
   - Go to https://platform.openai.com/
   - Sign in with your credentials

2. **Create a New Assistant**
   - Navigate to "Assistants" in the sidebar
   - Click "Create Assistant"
   - Fill in the details:
     - Name: "Physical AI & Humanoid Robotics Assistant"
     - Model: "gpt-4-turbo" or latest available
     - Instructions: "You are an expert assistant for the Physical AI & Humanoid Robotics textbook. Answer questions based on the textbook content and provide helpful explanations about robotics, AI, ROS 2, Gazebo, Isaac Sim, and related topics."

3. **Enable File Search**
   - In the Assistant settings, enable "File Search"
   - This allows the assistant to retrieve and reference textbook content

4. **Upload Textbook Content**
   - Prepare your textbook content in one of the supported formats:
     - PDF
     - TXT
     - MD (Markdown)
     - DOCX
   - Upload the files to the Assistant
   - Wait for processing to complete

5. **Get the Assistant ID**
   - After creating the assistant, copy the Assistant ID
   - It will look something like: `asst_XXXXXXXXXXXXXXXXXXXXXXXX`

6. **Update Configuration**
   - Replace `YOUR_ASSISTANT_ID_HERE` in `docusaurus.config.js` with your actual Assistant ID
   - Update `data-app-id` with your OpenAI project ID if required

## Configuration Example

In `docusaurus.config.js`, update the script configuration:

```javascript
scripts: [
  {
    src: 'https://cdn.openai.com/chat-widget/v1/chat-widget.js',
    async: true,
    'data-assistant-id': 'your-actual-assistant-id', // Replace with your Assistant ID
    'data-app-id': 'your-openai-project-id', // Replace with your project ID
    'data-theme': 'auto', // Will follow the site's theme
  }
]
```

## Testing the Assistant

1. Before deploying to production, test your assistant in the OpenAI Playground
2. Verify it can answer questions about your textbook content
3. Ensure it properly retrieves and references the uploaded content

## Important Notes

- The assistant needs proper permissions and billing set up in your OpenAI account
- File search capability is essential for RAG (Retrieval-Augmented Generation) functionality
- Make sure your textbook content is properly formatted and accessible
- The assistant will need to be reconfigured if you make significant changes to the textbook content