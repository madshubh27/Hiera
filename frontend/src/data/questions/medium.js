/**
 * MEDIUM — Frontend Interview Questions
 * Covers: React, JavaScript, HTML/CSS, Browser APIs, System Design, Behavioral
 */
export const mediumQuestions = [

  /* ── REACT ── */
  {
    id: 'fe-med-r1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'React',
    question: 'Explain React reconciliation and the diffing algorithm.',
    expectedTopics: ['virtual DOM', 'fiber', 'same type assumption', 'key-based identification', 'O(n) algorithm'],
    followUpHints: [
      'What happens when a component type changes at the same tree position?',
      'How do keys help the diffing algorithm?',
      'What is the role of React Fiber in reconciliation?',
    ],
    interviewerIntent: 'Assess deep React internals understanding — separates senior from junior candidates.',
    evaluationFocus: ['Fiber mention', 'Key role clarity', 'Performance implications'],
  },
  {
    id: 'fe-med-r2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Medium', category: 'React',
    question: 'What is the problem that useMemo and useCallback solve? When should you NOT use them?',
    expectedTopics: ['referential equality', 'preventing child re-renders', 'expensive computations', 'premature optimization'],
    followUpHints: [
      'Can overusing useMemo hurt performance?',
      'How does React.memo relate to useCallback?',
      'What profiler tool would you use to decide if memoization is needed?',
    ],
    interviewerIntent: 'Test practical performance optimization judgment.',
    evaluationFocus: ['Not just what — but when NOT to use', 'React DevTools Profiler mention'],
  },
  {
    id: 'fe-med-r3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'React',
    question: 'How does React Context work and what are its performance pitfalls?',
    expectedTopics: ['provider/consumer', 'all consumers re-render on value change', 'splitting contexts', 'memoizing context value'],
    followUpHints: [
      'How would you prevent unnecessary re-renders when using Context?',
      'When would you choose Zustand or Redux over Context?',
    ],
    interviewerIntent: 'Distinguish developers who use Context from those who understand its trade-offs.',
    evaluationFocus: ['Performance pitfall awareness', 'Alternative solution mention'],
  },
  {
    id: 'fe-med-r4',
    track: 'Frontend', companyStyle: 'React Developer', difficulty: 'Medium', category: 'React',
    question: 'What are custom hooks? Walk me through building one for debounced search.',
    expectedTopics: ['reusable stateful logic', 'useEffect + useRef + useState', 'debounce pattern', 'cleanup on unmount'],
    followUpHints: [
      'How would you expose the debounced value vs the raw input?',
      'How do you handle an API call inside this hook?',
    ],
    interviewerIntent: 'Evaluate ability to abstract logic into reusable units.',
    evaluationFocus: ['Clean hook structure', 'Cleanup correctness', 'Testability'],
  },
  {
    id: 'fe-med-r5',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Medium', category: 'React',
    question: 'Explain the React component lifecycle for both class and functional components. How do they map?',
    expectedTopics: ['mount/update/unmount', 'useEffect equivalents', 'getDerivedStateFromProps', 'componentDidCatch'],
    followUpHints: ['Is there a functional equivalent for getSnapshotBeforeUpdate?', 'How do error boundaries work in functional components today?'],
    interviewerIntent: 'Check breadth of React knowledge and ability to work on mixed codebases.',
    evaluationFocus: ['Mapping accuracy', 'Error boundary awareness'],
  },
  {
    id: 'fe-med-r6',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'React',
    question: 'You have a form with 50 fields and every keystroke re-renders all 50. How do you diagnose and fix this?',
    expectedTopics: ['React DevTools Profiler', 'React.memo', 'useCallback on handlers', 'uncontrolled inputs', 'form libraries like react-hook-form'],
    followUpHints: [
      'When would switching to uncontrolled inputs be the right call?',
      'How does react-hook-form avoid these re-renders by design?',
    ],
    interviewerIntent: 'Real-world debugging + optimization scenario.',
    evaluationFocus: ['Diagnostic process', 'Multiple solution awareness'],
  },

  /* ── JAVASCRIPT ── */
  {
    id: 'fe-med-j1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'JavaScript',
    question: 'Explain the JavaScript event loop. How do the call stack, task queue, and microtask queue interact?',
    expectedTopics: ['single-threaded', 'macro tasks vs microtasks', 'Promise resolution order', 'setTimeout(fn,0) behavior'],
    followUpHints: [
      'What will this log in order: setTimeout, Promise.resolve, console.log?',
      'What is queueMicrotask?',
    ],
    interviewerIntent: 'Core async mental model — critical for understanding Promises, async/await, React batching.',
    evaluationFocus: ['Microtask vs macrotask order', 'Ability to trace execution'],
  },
  {
    id: 'fe-med-j2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Medium', category: 'JavaScript',
    question: 'Implement a debounce function from scratch.',
    expectedTopics: ['closure', 'clearTimeout/setTimeout', 'delay parameter', 'returning wrapped function'],
    followUpHints: [
      'How would you add a leading-edge option?',
      'How does this differ from throttle?',
    ],
    interviewerIntent: 'Hands-on JS implementation — tests closure mastery.',
    evaluationFocus: ['Correct closure usage', 'Clean implementation'],
  },
  {
    id: 'fe-med-j3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'JavaScript',
    question: 'What is prototypal inheritance in JavaScript and how does it differ from classical inheritance?',
    expectedTopics: ['prototype chain', 'Object.create', 'constructor functions', '__proto__ vs prototype', 'class syntax sugar'],
    followUpHints: ['What does Object.create(null) give you?', 'How does hasOwnProperty help when iterating prototype chain?'],
    interviewerIntent: 'Separates deep JS knowledge from surface-level class syntax users.',
    evaluationFocus: ['Prototype chain tracing', 'Class as syntax sugar recognition'],
  },
  {
    id: 'fe-med-j4',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Medium', category: 'JavaScript',
    question: 'What are Promises? How does async/await improve on callbacks and raw Promises?',
    expectedTopics: ['callback hell', 'Promise chaining', 'async/await syntax', 'error handling with try/catch', 'Promise.all vs Promise.allSettled'],
    followUpHints: [
      'What is Promise.allSettled useful for that Promise.all is not?',
      'How does error propagation work in an async function?',
    ],
    interviewerIntent: 'Validate async pattern fluency — critical for data fetching in React.',
    evaluationFocus: ['Error handling depth', 'Promise.all/allSettled distinction'],
  },
  {
    id: 'fe-med-j5',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'JavaScript',
    question: 'Explain how `this` works in JavaScript across different contexts.',
    expectedTopics: ['global context', 'method calls', 'explicit binding (call/apply/bind)', 'arrow functions', 'class methods'],
    followUpHints: ['What is the value of `this` inside a setTimeout callback?', 'How do you fix `this` binding in a React event handler?'],
    interviewerIntent: '`this` confusion causes real React bugs — critical to get right.',
    evaluationFocus: ['Context enumeration', 'Arrow function `this` clarity'],
  },

  /* ── HTML/CSS ── */
  {
    id: 'fe-med-h1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'HTML/CSS',
    question: 'How does CSS Grid differ from Flexbox? When would you choose Grid?',
    expectedTopics: ['2D vs 1D', 'grid-template-areas', 'auto-placement', 'subgrid', 'overlap support'],
    followUpHints: ['Can you use Grid and Flexbox together?', 'What is the fr unit?'],
    interviewerIntent: 'Assess layout system mastery beyond flex.',
    evaluationFocus: ['2D vs 1D distinction', 'Practical use-case examples'],
  },
  {
    id: 'fe-med-h2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Medium', category: 'HTML/CSS',
    question: 'Explain CSS stacking context. What creates one and how does z-index interact with it?',
    expectedTopics: ['position + z-index', 'opacity < 1', 'transform', 'isolation: isolate', 'nested stacking'],
    followUpHints: ['Why might a z-index of 9999 not work as expected?'],
    interviewerIntent: 'Tests deep CSS debugging knowledge — stacking context is a common source of UI bugs.',
    evaluationFocus: ['Multiple stacking context triggers', 'Isolation property'],
  },
  {
    id: 'fe-med-h3',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Medium', category: 'HTML/CSS',
    question: 'What is CSS specificity and cascade? How do you manage specificity in a large codebase?',
    expectedTopics: ['specificity score', 'cascade order', 'BEM', 'CSS Modules', 'utility-first CSS'],
    followUpHints: ['How do CSS Modules solve the specificity problem?', 'When is !important acceptable?'],
    interviewerIntent: 'Tests scalability thinking for CSS architecture.',
    evaluationFocus: ['Methodology awareness (BEM/Modules)', 'Scalability argument'],
  },

  /* ── BROWSER/API ── */
  {
    id: 'fe-med-b1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'Browser/API',
    question: 'What is CORS and how does it work? How do you debug a CORS error?',
    expectedTopics: ['same-origin policy', 'preflight request', 'Access-Control-Allow-Origin', 'simple vs complex requests', 'credentials'],
    followUpHints: [
      'When is a preflight OPTIONS request triggered?',
      'Can you solve CORS on the frontend alone?',
    ],
    interviewerIntent: 'CORS is a daily reality — tests practical API integration knowledge.',
    evaluationFocus: ['Preflight explanation', 'Correct solution (server-side)'],
  },
  {
    id: 'fe-med-b2',
    track: 'Frontend', companyStyle: 'Meta', difficulty: 'Medium', category: 'Browser/API',
    question: 'Explain the difference between repaint and reflow. How do you minimize them?',
    expectedTopics: ['layout reflow triggers', 'paint-only changes', 'composite-only', 'will-change', 'batching DOM reads/writes'],
    followUpHints: [
      'Which CSS properties only trigger compositing?',
      'What is layout thrashing and how do you avoid it?',
    ],
    interviewerIntent: 'Performance-critical browser rendering knowledge.',
    evaluationFocus: ['Composite layer mention', 'Layout thrashing awareness'],
  },
  {
    id: 'fe-med-b3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'Browser/API',
    question: 'How does the Fetch API differ from XMLHttpRequest? What improvements does it bring?',
    expectedTopics: ['Promises-based', 'Request/Response objects', 'streaming', 'CORS mode', 'no automatic cookies'],
    followUpHints: ['How do you handle request cancellation with fetch?', 'What is AbortController?'],
    interviewerIntent: 'Tests modern API knowledge vs legacy patterns.',
    evaluationFocus: ['AbortController mention', 'Streaming capability'],
  },

  /* ── FRONTEND SYSTEM DESIGN ── */
  {
    id: 'fe-med-sd1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'Frontend System Design',
    question: 'Design the frontend for an infinite-scroll news feed (like Twitter/X). Walk me through your component and data architecture.',
    expectedTopics: ['virtualization (react-window)', 'pagination strategy', 'loading states', 'error states', 'intersection observer', 'cache invalidation'],
    followUpHints: [
      'How would you handle new posts appearing at the top without disrupting scroll position?',
      'How would you implement "scroll to top" efficiently?',
    ],
    interviewerIntent: 'End-to-end frontend design thinking — performance, UX, data management.',
    evaluationFocus: ['Virtualization mention', 'UX edge cases', 'Data fetching strategy'],
  },
  {
    id: 'fe-med-sd2',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Medium', category: 'Frontend System Design',
    question: 'How would you implement client-side caching for an API-heavy dashboard?',
    expectedTopics: ['React Query / SWR stale-while-revalidate', 'cache invalidation', 'background refetching', 'optimistic updates'],
    followUpHints: [
      'How do you handle cache invalidation after a mutation?',
      'What is the stale-while-revalidate strategy?',
    ],
    interviewerIntent: 'Tests data fetching architecture maturity.',
    evaluationFocus: ['SWR/React Query awareness', 'Optimistic update understanding'],
  },

  /* ── BEHAVIORAL ── */
  {
    id: 'fe-med-beh1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Medium', category: 'Behavioral',
    question: 'Describe a frontend performance problem you identified and fixed in a production application.',
    expectedTopics: ['measurement first', 'profiling tools', 'specific fix', 'before/after metrics'],
    followUpHints: ['How did you measure the improvement?', 'Did the fix have any trade-offs?'],
    interviewerIntent: 'Real-world impact and systematic problem solving.',
    evaluationFocus: ['Metrics-driven approach', 'Tool usage', 'Quantifiable result'],
  },
];
