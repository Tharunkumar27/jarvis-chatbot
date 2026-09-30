# Jarvis Chatbot

A browser-based chatbot inspired by the Jarvis virtual assistant, built with HTML, CSS and JavaScript. Type a message and Jarvis replies instantly in a chat window.

## Overview
Jarvis runs entirely in the browser with no backend or installation. JavaScript reads the user's message, matches it against known queries and shows a response in the conversation view.

## Features
- Chat interface with separate user and bot message bubbles
- Instant replies to greetings and common questions
- Default reply for unrecognised input
- Send with the Enter key or the Send button
- Auto-scroll to the latest message
- Responsive layout for desktop and mobile

## Tech Stack
- HTML5: page structure
- CSS3: styling and responsive layout
- JavaScript (ES6): message handling and response logic

## Project Structure
```
├── index.html    # Chat page structure
├── style.css     # Styling and layout
├── script.js     # Chatbot logic
├── LICENSE
└── README.md
```

## Getting Started
1. Clone the repository:
```
   git clone https://github.com/Tharunkumar27/jarvis-chatbot.git
```
2. Open the folder and double-click `index.html` to launch it in your browser.
3. Type a message and press Enter.

## Live Demo
https://tharunkumar27.github.io/jarvis-chatbot/

## Example
```
You: hello
Jarvis: Hello! How can I help you today?
```

## How It Works
1. The user submits a message.
2. `script.js` converts it to lowercase and checks it against predefined keywords.
3. The matching reply is added to the chat window; otherwise a default reply is shown.

## Future Improvements
- Voice input and speech output using the Web Speech API
- Weather and news through external APIs
- Dark mode and saved chat history

## Author
**Tharunkumar S**
tharunsundaraj016@gmail.com | github.com/Tharunkumar27
