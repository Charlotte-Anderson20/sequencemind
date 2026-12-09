🧠 SequenceMind

Remember the Pattern. Challenge Your Memory.

SequenceMind is an interactive sequence-memory game built with React, JavaScript, and Vite. Players watch a sequence of illuminated tiles and reproduce the same pattern in the correct order. Each successful round adds another randomly generated step, gradually increasing the challenge.

The project focuses on interactive gameplay, responsive UI design, state management, animation, and browser-based data persistence.

🎮 Game Overview

SequenceMind challenges players to remember and reproduce increasingly longer sequences.

How to Play

Press Start Game to begin.

Watch carefully as the tiles light up one by one.

Remember the sequence and wait until playback finishes.

Repeat the sequence by selecting the corresponding tiles in the correct order.

Complete the sequence successfully to advance to the next level.

Each new level adds one additional step to the sequence.

The game ends when an incorrect tile is selected.

The objective is to complete the longest sequence possible and beat your personal best.

✨ Features

Core Gameplay

Random Sequence Generation: Generates sequences programmatically instead of relying on predetermined patterns.

Progressive Difficulty: Adds one new step after every successful round.

Animated Playback: Highlights each tile individually to display the sequence clearly.

Input Locking: Prevents player interaction while the sequence is being displayed.

Real-Time Validation: Checks each player selection immediately against the expected sequence.

Game State Management: Handles game progression, active playback, player input, and game-over states.

Statistics and Progress Tracking

Current Level: Displays the player's current game level.

Longest Sequence: Tracks the longest successfully completed sequence.

Mistake Counter: Records incorrect selections.

Personal Best: Saves the player's best result locally using browser localStorage.

User Interaction

Mouse and touch support for interactive tiles.

Keyboard controls using number keys 1–9.

Restart and replay functionality.

Optional sound effects with a mute toggle.

Visual feedback for correct and incorrect selections.

User Interface and Accessibility

Responsive design for desktop, tablet, and mobile devices.

Smooth tile animations and visual transitions.

Reduced-motion support for users who prefer fewer animations.

Clear game instructions and progress indicators.

Visible Powered by Codyza footer.

🛠️ Technologies Used

Technology

Purpose

React

Component-based user interface

JavaScript (ES6+)

Game logic and interactions

Vite

Development server and build tool

CSS3

Responsive styling and animations

HTML5

Application structure

Browser localStorage

Persistent personal-best storage

📂 Project Structure

sequencemind/
│
├── public/
│   └── ...
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

Note: The structure above represents the intended project organization. Additional assets or configuration files may vary depending on the implementation.

🚀 Getting Started

Follow these instructions to run SequenceMind on your local machine.

Prerequisites

Make sure you have installed:

Node.js (LTS version recommended)

npm (included with Node.js)

Git (optional, for cloning the repository)

A code editor such as Visual Studio Code

1. Clone the Repository

git clone https://github.com/Charlotte-Anderson20/sequencemind.git

2. Navigate to the Project Directory

cd sequencemind

3. Install Dependencies

npm install

This installs the dependencies specified in package.json.

4. Start the Development Server

npm run dev

Vite will start the local development server and display a URL in your terminal.

Open the displayed URL in your browser, usually:

http://localhost:5173

You can now play SequenceMind locally.

🕹️ Game Controls

Input

Action

Mouse click

Select a tile

Touch

Select a tile on mobile

Keyboard 1–9

Select the corresponding tile

Start Game

Begin a new game

Restart / Replay

Start a fresh sequence

Sound Toggle

Enable or disable sound effects

Keyboard controls are intended for use when the game is accepting player input.

💾 Data Storage

SequenceMind uses the browser's built-in localStorage API to preserve the player's personal-best record.

Storage key:

sequencemind-personal-best-v1

How It Works

The personal best is saved locally in the browser.

The saved record remains available after refreshing or reopening the application in the same browser.

No account registration is required.

No backend database is required.

Clearing browser storage or site data may remove the saved record.

Important: Personal-best records are device- and browser-local. They are not synchronized between devices and are not displayed as a global leaderboard.

🏗️ Production Build

To create an optimized production version, run:

npm run build

Vite generates the production files inside the dist/ directory.

To preview the production build locally:

npm run preview

🌐 Deployment

SequenceMind can be deployed using static hosting platforms such as:

Vercel

Netlify

GitHub Pages

Vercel Deployment

Push the project to a GitHub repository.

Sign in to Vercel.

Import the SequenceMind repository.

Configure the build settings:

Setting

Value

Framework Preset

Vite

Build Command

npm run build

Output Directory

dist

Install Command

npm install

Click Deploy.

After deployment, Vercel will provide a public URL for the application.


## 🧪 Testing

SequenceMind uses **Vitest** for unit testing its game logic and utility functions.

### Run Tests

Run tests in watch mode:

```bash
npm run test
```

Run all tests once:

```bash
npm run test:run
```

### Test Coverage

The test suite verifies:

- Random sequence generation
- Sequence length progression
- Player input validation
- Game progress calculations
- Personal-best retrieval
- Personal-best persistence
- Prevention of personal-best overwriting
- Playback timer functionality

Tests use mocked storage and fake timers to verify behavior without depending on actual browser storage or waiting for real playback delays.


🧩 Project Goals

SequenceMind was developed to demonstrate practical frontend development skills, including:

React component development.

JavaScript logic and array manipulation.

Random sequence generation.

State management and event handling.

Timed animations and asynchronous gameplay.

User input validation.

Browser storage and data persistence.

Responsive web design.

Accessibility considerations.

🔮 Possible Future Improvements

Potential enhancements include:

Multiple difficulty modes.

Additional visual themes.

Customizable tile grid sizes.

More sound options.

Optional game statistics and session history.

Additional accessibility settings.

These are potential improvements and are not necessarily part of the current implementation.

📄 License

This project is available for personal learning, portfolio demonstration, and further development. Add a formal license file if you intend to distribute it under specific reuse terms.

<div align="center">

🧠 SequenceMind

Remember the Pattern. Beat Your Best.

Powered by Codyza

</div>