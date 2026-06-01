/**
 * HARD — Frontend Interview Questions
 * Covers: React Internals, Advanced JS, Browser Pipeline, Architecture, SSR/CSR, Behavioral
 */
export const hardQuestions = [

  /* ── REACT INTERNALS ── */
  {
    id: 'fe-hard-r1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'React',
    question: 'Walk me through how React Fiber works and what problems it solved over the original stack reconciler.',
    expectedTopics: ['stack reconciler blocking', 'incremental rendering', 'fiber as linked list', 'work-in-progress tree', 'lanes/priority', 'time-slicing'],
    followUpHints: [
      'What is the difference between the current tree and the work-in-progress tree?',
      'How do lanes (priority model) enable concurrent features like Suspense?',
      'What is the commit phase and why is it synchronous?',
    ],
    interviewerIntent: 'Separates engineers who truly understand React from those who just use it.',
    evaluationFocus: ['Fiber as unit of work', 'Incremental rendering explanation', 'Phase separation (render vs commit)'],
  },
  {
    id: 'fe-hard-r2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Hard', category: 'React',
    question: 'How does React Concurrent Mode work? Explain useTransition and Suspense in this context.',
    expectedTopics: ['interruptible rendering', 'startTransition', 'deferred updates', 'Suspense boundaries', 'streaming SSR with Suspense'],
    followUpHints: [
      'What UI patterns does useTransition enable that were impossible before?',
      'How does Suspense for data fetching differ from Suspense for lazy loading?',
    ],
    interviewerIntent: 'Tests cutting-edge React knowledge — Meta-style interview focus area.',
    evaluationFocus: ['Interruptibility concept', 'Suspense boundary placement strategy'],
  },
  {
    id: 'fe-hard-r3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'React',
    question: 'Design a scalable global state management solution for a large React app with 100+ components. Compare approaches.',
    expectedTopics: ['Context + useReducer', 'Zustand', 'Redux Toolkit', 'Jotai/Recoil atoms', 'server state (React Query)', 'state colocation principle'],
    followUpHints: [
      'How would you prevent the "context kills performance" problem at scale?',
      'How do you decide what goes into global state vs local state vs server state?',
      'How would you handle cross-cutting concerns like auth + notifications + theme?',
    ],
    interviewerIntent: 'Architecture judgment and trade-off thinking — senior/staff level question.',
    evaluationFocus: ['Server state vs client state distinction', 'Trade-off articulation', 'Colocation mention'],
  },
  {
    id: 'fe-hard-r4',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'React',
    question: 'You notice that a deeply nested React component tree is causing a 300ms render. Walk me through your complete optimization process.',
    expectedTopics: ['React DevTools Profiler', 'flame graph reading', 'memoization strategy', 'component splitting', 'virtualization', 'lazy loading', 'code splitting'],
    followUpHints: [
      'At what point does React.memo hurt more than it helps?',
      'How does code splitting affect Time to Interactive?',
      'Would you consider moving to a different rendering strategy for this component?',
    ],
    interviewerIntent: 'Full performance diagnostic walkthrough — tests systematic engineering process.',
    evaluationFocus: ['Measurement before optimization', 'Multiple lever awareness', 'Measurable outcome'],
  },
  {
    id: 'fe-hard-r5',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Hard', category: 'React',
    question: 'Implement a custom useAsync hook that handles loading, error, and data states with auto-retry and abort on unmount.',
    expectedTopics: ['AbortController', 'cleanup in useEffect', 'retry with exponential backoff', 'race condition prevention', 'mounted ref pattern'],
    followUpHints: [
      'How do you prevent a state update on an unmounted component?',
      'How do you handle a race condition if the same hook is called twice quickly?',
    ],
    interviewerIntent: 'Hands-on senior hook implementation challenge.',
    evaluationFocus: ['Abort on unmount', 'Race condition handling', 'Retry logic cleanliness'],
  },

  /* ── ADVANCED JAVASCRIPT ── */
  {
    id: 'fe-hard-j1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'JavaScript',
    question: 'Implement a deep-clone function that handles circular references, Maps, Sets, and Dates.',
    expectedTopics: ['WeakMap for circular reference tracking', 'typeof/instanceof checks', 'structuredClone limitations', 'recursive strategy'],
    followUpHints: [
      'How does structuredClone() handle circular references vs your implementation?',
      'What edge cases does JSON.parse(JSON.stringify()) miss?',
    ],
    interviewerIntent: 'Hands-on implementation that reveals deep JS object model knowledge.',
    evaluationFocus: ['Circular reference handling via WeakMap', 'Coverage of edge cases'],
  },
  {
    id: 'fe-hard-j2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Hard', category: 'JavaScript',
    question: 'Explain JavaScript memory management: garbage collection, common memory leak patterns in SPAs, and how to detect them.',
    expectedTopics: ['mark-and-sweep', 'detached DOM nodes', 'global variable leaks', 'closure retaining DOM', 'event listener leaks', 'Chrome Memory panel'],
    followUpHints: [
      'How does a WeakMap/WeakRef help prevent memory leaks?',
      'How would you find a memory leak in a React SPA in production?',
    ],
    interviewerIntent: 'Senior-level reliability and performance concern.',
    evaluationFocus: ['React-specific leak patterns', 'Tooling knowledge', 'WeakMap solution'],
  },
  {
    id: 'fe-hard-j3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'JavaScript',
    question: 'Implement Promise.all, Promise.race, and Promise.allSettled from scratch.',
    expectedTopics: ['new Promise', 'counter for all', 'first-resolution for race', 'settled tracking for allSettled', 'error propagation'],
    followUpHints: [
      'How does your Promise.all implementation handle an empty array?',
      'How would you implement Promise.any?',
    ],
    interviewerIntent: 'Deep async fundamentals and ability to reason about Promise mechanics.',
    evaluationFocus: ['Correctness of each', 'Edge case handling', 'Clean implementation'],
  },
  {
    id: 'fe-hard-j4',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'JavaScript',
    question: 'What are JavaScript generators and async generators? Where are they practically useful in frontend development?',
    expectedTopics: ['function*', 'yield', 'iterator protocol', 'async iteration', 'infinite data streams', 'cancellation'],
    followUpHints: [
      'How would you use an async generator to handle a streaming API response?',
      'How do generators compare to Observables for managing async event streams?',
    ],
    interviewerIntent: 'Tests knowledge of advanced async patterns beyond Promises.',
    evaluationFocus: ['Practical frontend use case', 'Async iterator distinction'],
  },

  /* ── BROWSER RENDERING PIPELINE ── */
  {
    id: 'fe-hard-b1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'Browser/API',
    question: 'Explain the complete browser rendering pipeline from HTML bytes to pixels on screen.',
    expectedTopics: ['byte → character → token → node → DOM', 'CSSOM construction', 'render tree', 'layout', 'paint', 'composite layers', 'GPU rasterization'],
    followUpHints: [
      'At what stage can JavaScript block rendering and how do you prevent it?',
      'What is the difference between a paint and a composite step?',
      'How does will-change: transform affect layer promotion?',
    ],
    interviewerIntent: 'Deep performance engineering knowledge — staff-level frontend question.',
    evaluationFocus: ['All pipeline stages', 'JS blocking mention', 'Layer promotion'],
  },
  {
    id: 'fe-hard-b2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Hard', category: 'Browser/API',
    question: 'How would you implement a performant real-time collaborative editor (like Notion) at the frontend architecture level?',
    expectedTopics: ['WebSockets / WebRTC', 'CRDT or OT', 'optimistic UI', 'conflict resolution', 'operational transforms', 'presence indicators'],
    followUpHints: [
      'How do you handle offline edits that reconnect with server edits in-flight?',
      'What is the difference between OT and CRDT for conflict resolution?',
    ],
    interviewerIntent: 'Advanced distributed systems thinking applied to frontend — staff engineer level.',
    evaluationFocus: ['CRDT/OT awareness', 'Offline-first thinking', 'WebSocket architecture'],
  },

  /* ── FRONTEND ARCHITECTURE / SSR ── */
  {
    id: 'fe-hard-sd1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'Frontend System Design',
    question: 'When would you choose SSR, SSG, ISR, or CSR for a large-scale application? Design the rendering strategy for a news platform with 10M daily users.',
    expectedTopics: ['SSR for dynamic personalization', 'SSG for static content', 'ISR for stale-ok content', 'CSR for interactive dashboards', 'edge rendering', 'CDN caching strategy'],
    followUpHints: [
      'How does ISR (Incremental Static Regeneration) balance freshness and performance?',
      'How would you handle authenticated vs public routes with different rendering strategies?',
      'What is React Server Components and where does it fit in this model?',
    ],
    interviewerIntent: 'Architecture-level rendering decision making — principal/staff level.',
    evaluationFocus: ['Correct strategy per use case', 'CDN and caching integration', 'RSC mention'],
  },
  {
    id: 'fe-hard-sd2',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'Frontend System Design',
    question: 'Design a component library and design system for a multi-product company (like Airbnb or Atlassian). What are the key architectural decisions?',
    expectedTopics: ['token-based theming', 'polymorphic components', 'compound components pattern', 'accessibility-first', 'versioning strategy', 'bundle size optimization', 'Storybook', 'monorepo'],
    followUpHints: [
      'How do you handle breaking changes in a library used by 10 teams?',
      'How would you implement dark mode without a flash of unstyled content?',
      'What is the compound component pattern and when is it useful?',
    ],
    interviewerIntent: 'Tests ability to think at org-wide infrastructure level.',
    evaluationFocus: ['Token system', 'Versioning strategy', 'Accessibility mention', 'Monorepo structure'],
  },
  {
    id: 'fe-hard-sd3',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Hard', category: 'Frontend System Design',
    question: 'Design the frontend architecture for a micro-frontend system where 5 independent teams own different parts of the same SPA.',
    expectedTopics: ['Module Federation (Webpack 5)', 'contract between teams', 'shared dependencies', 'routing ownership', 'independent deployment', 'iframe isolation (trade-offs)', 'shared state strategies'],
    followUpHints: [
      'How do you share authentication state across micro-frontends without coupling?',
      'What are the performance costs of Module Federation and how do you mitigate them?',
    ],
    interviewerIntent: 'Enterprise-scale frontend architecture — staff/principal level question.',
    evaluationFocus: ['Module Federation knowledge', 'Independent deployment', 'Shared state strategy'],
  },

  /* ── OPTIMIZATION ── */
  {
    id: 'fe-hard-opt1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'Frontend System Design',
    question: 'Your Core Web Vitals are failing: LCP is 4.2s, CLS is 0.18, INP is 380ms. Walk me through diagnosing and fixing each metric.',
    expectedTopics: [
      'LCP: largest image/hero preload, server response time, critical CSS',
      'CLS: reserved space for images/ads, font-display swap',
      'INP: long tasks, scheduler API, code splitting, Input event response time',
    ],
    followUpHints: [
      'What Chrome DevTools panels would you use for each metric?',
      'How does the scheduler.yield() API help with INP?',
      'What is the impact on SEO of failing Core Web Vitals?',
    ],
    interviewerIntent: 'Real-world production optimization knowledge aligned with Google search ranking.',
    evaluationFocus: ['Specific fixes per metric', 'Tooling familiarity', 'scheduler.yield mention'],
  },

  /* ── BEHAVIORAL ── */
  {
    id: 'fe-hard-beh1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Hard', category: 'Behavioral',
    question: 'Tell me about a time you had to make a high-impact architectural decision for a frontend system. How did you align stakeholders and handle uncertainty?',
    expectedTopics: ['trade-off analysis', 'stakeholder communication', 'data-driven decision', 'reversibility consideration', 'outcome measurement'],
    followUpHints: [
      'What would you do differently today?',
      'How did you handle pushback from engineers or PMs?',
      'How did you measure the success of the decision 6 months later?',
    ],
    interviewerIntent: 'Leadership potential and senior-level judgment.',
    evaluationFocus: ['Ownership', 'Communication', 'Quantified outcome', 'Learning from outcome'],
  },
  {
    id: 'fe-hard-beh2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Hard', category: 'Behavioral',
    question: 'Describe a time you significantly improved developer experience or team productivity for a frontend team.',
    expectedTopics: ['tooling investment', 'linting/CI improvements', 'component library', 'documentation', 'onboarding', 'measurable DX metric'],
    followUpHints: [
      'How did you measure the DX improvement?',
      'How did you get buy-in from the team for the investment?',
    ],
    interviewerIntent: 'Multiplier mindset — staff engineers invest in others, not just their own output.',
    evaluationFocus: ['Team impact (not just personal)', 'Measurement', 'Adoption story'],
  },
];
