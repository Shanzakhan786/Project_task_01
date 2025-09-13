# Prompt-to-JSON Enhancer

A web application that transforms plain text prompts into structured JSON format for better AI interactions.

## Features

- Convert plain text prompts to structured JSON
- Automatic platform detection (ChatGPT, Claude, Gemini)
- Context and metadata extraction
- User-friendly web interface
- Real-time JSON conversion

## Prerequisites

- Node.js
- npm

## Installation

1. Clone this repository
2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the server:
```bash
npm start
```

2. Open your browser and visit http://localhost:3000

## How to Use

1. Enter your prompt in the text area
2. Click "Convert to JSON" button
3. View the structured JSON output

## JSON Structure

The converted JSON includes:
- Context (platform, timestamp)
- Input (original prompt, language)
- Requirements (output format, constraints)
- Metadata (length, keywords)

## Technologies Used

- Node.js
- Express.js
- EJS templating
- JavaScript
