# Ant Design Pro Dashboard with AI Chat Integration

This project is a modern web application built using **Ant Design Pro**, a comprehensive UI solution for enterprise applications. It leverages a robust frontend stack including React, Ant Design, UmiJS, and TypeScript.

## Key Features

-   **AI Chat Integration**: A custom AI chat window integrated into the dashboard's app bar.
    -   **n8n Webhook Connectivity**: Communicates with a local n8n webhook for AI responses.
    -   **Markdown Support**: Displays AI responses with full Markdown rendering (tables, links, images).
    -   **Resizable Window**: The chat window can be resized by dragging its left edge.
    -   **Auto-Scrolling**: Automatically scrolls to the latest message.
    -   **Conversation Reset**: A button to clear the chat history and start a new session.
-   **Ant Design Pro Base**: Provides a rich set of UI components and a structured framework for enterprise applications.

## Screenshot

Here's a glimpse of the dashboard:

![Dashboard Screenshot](dashboard.png)

## Building and Running

### Prerequisites

*   Node.js (version >= 20.0.0)
*   npm or yarn

### Installation

```bash
npm install
```

### Development

To start the development server, run:

```bash
npm start
```

This will start the development server on `http://localhost:8000`.

### Build

To build the project for production, run:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Testing

To run the tests, run:

```bash
npm test
```