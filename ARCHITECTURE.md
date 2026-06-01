# Hiera ⚡ — System Architecture Guide

This document outlines the architectural patterns, state managers, communication channels, and AI service configurations utilized across the **Hiera** codebase.

---

## 🏛️ System Overview

Hiera operates under a decoupled **Client-Server Architecture** separating user interaction state from assessment engines:

```
┌────────────────────────────────────────────────────────┐
│                        CLIENT                          │
│  React 19, Tailwind CSS, Framer Motion, HTML5 Speech   │
└───────────┬────────────────────────────────┬───────────┘
            │                                ▲
     Start & Submit                   Questions & Audio
            ▼                                │
┌───────────┴────────────────────────────────┴───────────┐
│                        SERVER                          │
│   Node.js / Express, Adaptive Difficulty, Timers       │
└───────────┬────────────────────────────────┬───────────┘
            │                                │
     Prompt Schema                    Text Synthesis
            ▼                                ▼
┌──────────────────────┐          ┌──────────────────────┐
│     GOOGLE GEMINI    │          │    ELEVENLABS API    │
│  Structural Grading  │          │   Vocal Synthesis    │
└──────────────────────┘          └──────────────────────┘
```

---

## 💻 Frontend Architecture (Client)

The frontend is built as a single-page application using **React 19**, structured into static showcase pages, dynamic configuration pages, and a persistent interview work session:

### 1. Route Routing & Layout Map
*   **`/`**: Landing Showcase with detailed overview grids (AI Agents, Tracks, Trends, Insights).
*   **`/login`**: Mock authentication gateway verifying credential inputs before redirection.
*   **`/setup`**: Candidate profile parameters (Difficulty, Target Role, AI Interviewer Agent selection).
*   **`/interview`**: Persistent canvas mounting the active speech session, timer controllers, and voice feedback waveform.
*   **`/dashboard`**: Report dashboard rendering scoring criteria, breakdown cards, and advice sections.

### 2. Audio & Speech Synthesizers
*   **Speech-to-Text (STT)**: Utilizes the browser's native `webkitSpeechRecognition` API. When transcription matches, state inputs are populated continuously in real-time.
*   **Waveform UI Visualizer**: Animated using framer-motion bars synchronized with the playback/recording status, displaying interactive talking and listening states.

---

## ⚙️ Backend Architecture (Server)

The backend is configured as a secure Express REST server, organizing business rules into isolated engines and handlers:

### 1. State & Assessment Engines (`/backend/src/engines`)
*   **Interview State Manager (`interviewStateManager.js`)**: Keeps track of current step indexes, question history, transcripts, and evaluation tallies.
*   **Adaptive Difficulty Engine (`adaptiveDifficultyEngine.js`)**: Analyzes the average accuracy rating of the last answer. If the performance grade is above `80%`, subsequent questions query higher difficulty pools; if below `50%`, it transitions down to build candidate momentum.
*   **Scoring Engine (`scoring.engine.js`)**: Evaluates semantic content matches based on keyword presence, completeness, clarity, and structural response guidelines.

### 2. AI Services Layer (`/backend/src/ai`)
*   **Gemini Service (`gemini.service.js`)**: Direct API interface configured with schema structures. Responses are forced into predictable JSON objects matching validator constraints.
*   **ElevenLabs Service (`ElevenLabsService.js`)**: Converts generated questions to audio binary streams with selected voice IDs corresponding to Sarah, Marcus, or Elena.

---

## ⚡ Data Flow Lifecycle

### 1. Launch Session
*   Client posts candidate profile parameters to `/api/interview/start`.
*   Server initializes state storage with custom token identifiers and returns the selected voice-agent configurations.

### 2. Question Cycle
*   Client requests a question via `/api/interview/question`.
*   Gemini service queries matching questions based on the active difficulty parameters.
*   ElevenLabs translates text into voice binaries and pipes the stream directly back to the Client.
*   Client plays the question voice stream. While active, the timer remains paused. Once playback ends, the speech input listener triggers and the countdown starts.

### 3. Submission & Grade
*   Client posts user answer transcription via `/api/interview/answer` and `/api/interview/evaluate`.
*   Gemini parses the transcript against reference answer definitions, scoring clarity and context alignment.
*   The scoring engine saves the result, adjusting difficulty levels for the next session index.

### 4. End Session & Report
*   After 5 iterations, Client posts `/api/interview/end`.
*   Server compiles transcripts and requests a comprehensive performance report from Gemini, returning grade cards, technical weaknesses, and actionable feedback items.
