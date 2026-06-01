# Hiera ⚡

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Express-Node-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express Node" />
  <img src="https://img.shields.io/badge/Google_Gemini-AI_Grading-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/ElevenLabs-Voice_AI-F3A333?style=for-the-badge&logo=elevenlabs&logoColor=black" alt="ElevenLabs" />
</p>

### *The Adaptive, Voice-First AI Mock Interview Platform for Frontend Engineers.*

---

## 📺 Demo Video
> [!TIP]
> **[Watch Hiera in Action (Demo Video) 🎥](https://drive.google.com/file/d/1UfTy4UYBVWKr3PVdG4U2v1L7wt9CgIkG/view?usp=drive_link)**

---

## 🎯 Problem Statement
Preparing for tech interviews is often passive and unrealistic. Traditional platforms rely on static text questions, while peer mock interviews are hard to schedule and inconsistent. Candidates lack real-time vocal feedback, face no realistic time pressure simulation, and cannot practice the conversational aspect of explaining architectural tradeoffs to tough interviewers.

**Hiera** solves this by offering a fully immersive, voice-based interviewer that talks, listens, dynamically adapts question difficulty, and scores performance on the fly—providing realistic practice conditions.

---

## ✨ Features

*   🎙️ **Adaptive Voice Interviewer**: Natural-sounding conversations driven by ElevenLabs audio synthesis.
*   🧠 **Gemini-Powered Evaluation**: Instant semantic grading, clarity scoring, and actionable feedback.
*   📈 **Real-Time Readiness Scoring**: Continuous assessment metrics across domain knowledge, speaking clarity, and accuracy.
*   ⚡ **Adaptive Difficulty Engine**: The interview automatically scales up or down based on your previous answers.
*   ⏱️ **Time Pressure Simulation**: Smarter delay-triggered countdown timer starts only when the voice agent finishes speaking.
*   📊 **Skill-Wise Analytics**: Interactive dashboard displaying breakdown scores, conceptual strengths, and learning guides.

---

## 🛠️ Tech Stack

| Frontend | Backend | AI & APIs |
| :--- | :--- | :--- |
| **React 19** & Vite | **Node.js** & **Express** | **Google Gemini API** (Evaluation) |
| **Tailwind CSS** | Helmet & Rate Limiting | **ElevenLabs Voice AI** (Synthesis) |
| **Framer Motion** | Session State Engine | **HTML5 Speech Recognition** (STT) |

---

## 🔄 How It Works

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate (UI)
    participant Hiera as Hiera Server
    participant Gemini as Gemini AI
    participant Eleven as ElevenLabs

    Candidate->>Hiera: Setup Profile (Role, Difficulty, Persona)
    Hiera->>Gemini: Request Question (context-aware)
    Gemini-->>Hiera: Question Schema (JSON)
    Hiera->>Eleven: Convert Question Text to Speech
    Eleven-->>Hiera: Voice Audio Buffer
    Hiera-->>Candidate: Pipe Audio & Render Screen
    Note over Candidate: AI Finishes Speaking -> Timer Starts
    Candidate->>Candidate: Speak Answer (HTML5 Speech-to-Text)
    Candidate->>Hiera: Submit Transcript
    Hiera->>Gemini: Evaluate & Score Answer
    Gemini-->>Hiera: Score Card & Feedback
    Hiera->>Hiera: Adjust Difficulty
    Note over Candidate: Loop for 5 Questions
    Hiera-->>Candidate: Render Final Performance Dashboard
```

---

## 🎭 Interview Modes
Simulate real environments with three distinct industry tracks:
1.  **FAANG-Style Mode**: Focuses on algorithmic depth, optimization, browser mechanisms, rendering pipelines, and rigorous structural logic.
2.  **YC Startup Mode**: Rapid implementation tradeoffs, building speed, styling frameworks, client-side caching, and lightweight system state.
3.  **HR Behavioral Mode**: Guides you through the **STAR Method** (Situation, Task, Action, Result) to evaluate culture, conflict resolution, and leadership.

---

## 🗣️ Voice AI Features
Practice communicating complex topics with interviewer agents possessing unique personalities:
*   **Sarah Chen** (Google Principal Engineer): Focuses on core performance metrics, JS engines, and CSS layout engines. *Direct and demanding.*
*   **Marcus Vance** (Startup CTO): Evaluates pragmatism and execution velocity. *Fast-paced and collaborative.*
*   **Elena Rostova** (VP of HR): Evaluates soft skills, teamwork, and personal growth. *Empathetic and observant.*

---

## 📈 Adaptive Difficulty System
The interview automatically shifts gears to match your current performance:
*   **Dynamic Promotion**: An answer scoring **> 80%** shifts subsequent questions to higher complexity pools.
*   **Support Tuning**: An answer scoring **< 50%** lowers the difficulty to rebuild confidence.
*   **Scoring Weights**: Evaluation spans **Relevance** (40%), **Clarity** (30%), and **Precision** (30%).

---

## 📸 Screenshots

| 🎨 Modern Landing Page | 🎙️ Live Voice Interview |
| :---: | :---: |
| ![Landing](/Users/subhanshusingh/.gemini/antigravity/brain/ef5e060d-051f-4f9b-a90c-bff5e7c02715/hero_area_mockly_1780313088452.png) | *Speech visualization with animated waveform and countdown timers* |

---

## 🏛️ System Architecture

```
                       ┌─────────────────┐
                       │   Client App    │
                       │   (React 19)    │
                       └────────┬────────┘
                                │
               HTTP REST        │  STT Transcriptions
                                ▼
                       ┌─────────────────┐
                       │  Hiera Server   │
                       │ (Express Node)  │
                       └─┬─────────────┬─┘
                         │             │
        JSON Prompts &   │             │  Text Payload
        Structured Schema│             │
                         ▼             ▼
                 ┌───────────────┐     ┌───────────────┐
                 │ Google Gemini │     │  ElevenLabs   │
                 │   (Grading)   │     │  (Synthesis)  │
                 └───────────────┘     └───────────────┘
```

---

## 🔮 Future Improvements
*   [ ] **Custom PDF Resume Uploads**: Parsing candidates' resumes via Gemini to customize the question pool.
*   [ ] **IDE Code Editor Workspace**: Integrating a live coding sandbox side-by-side with the voice agent.
*   [ ] **Multiplayer Mock Rooms**: Practice rounds with peers spectating or co-interviewing.

---

## 👥 Team
*   **Subhanshu Singh** — Core Architecture, Frontend Designer, & AI Integrations

---
*Developed with ⚡ and Gemini AI.*
