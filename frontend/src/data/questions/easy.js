/**
 * EASY — Frontend Interview Questions
 * Covers: React, JavaScript, HTML/CSS, Browser APIs, System Design, Behavioral
 */
export const easyQuestions = [

  /* ── REACT ── */
  {
    id: 'fe-easy-r1',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'React',
    question: 'What is JSX and how does it work under the hood?',
    expectedTopics: ['React.createElement', 'Babel transpilation', 'virtual DOM nodes'],
    followUpHints: ['What happens if you return two sibling elements without a wrapper?', "Why can't you use class instead of className?"],
    interviewerIntent: 'Gauge foundational React knowledge and understanding of build tooling.',
    evaluationFocus: ['Accuracy of explanation', 'Awareness of transpilation'],
  },
  {
    id: 'fe-easy-r2',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'React',
    question: 'Explain the difference between props and state in React.',
    expectedTopics: ['immutability of props', 'local component state', 'unidirectional data flow'],
    followUpHints: ['Can a child component modify its own props?', 'When would you lift state up?'],
    interviewerIntent: 'Validate core mental model of React data flow.',
    evaluationFocus: ['Clear distinction', 'Real-world examples'],
  },
  {
    id: 'fe-easy-r3',
    track: 'Frontend', companyStyle: 'React Developer', difficulty: 'Easy', category: 'React',
    question: 'What is the purpose of the useEffect hook? Give a common use case.',
    expectedTopics: ['side effects', 'dependency array', 'cleanup function', 'data fetching'],
    followUpHints: ['What happens if you omit the dependency array?', 'How do you prevent a memory leak with useEffect?'],
    interviewerIntent: 'Check understanding of the React component lifecycle in functional components.',
    evaluationFocus: ['Dependency array understanding', 'Cleanup awareness'],
  },
  {
    id: 'fe-easy-r4',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'React',
    question: 'What is a controlled vs uncontrolled component in React?',
    expectedTopics: ['form elements', 'value + onChange', 'ref for uncontrolled', 'single source of truth'],
    followUpHints: ['When would you prefer an uncontrolled component?', 'How does React handle file inputs?'],
    interviewerIntent: 'Assess practical form-handling experience.',
    evaluationFocus: ['Concrete examples', 'Trade-off awareness'],
  },
  {
    id: 'fe-easy-r5',
    track: 'Frontend', companyStyle: 'React Developer', difficulty: 'Easy', category: 'React',
    question: 'What does the key prop do in a list of React elements, and why is it important?',
    expectedTopics: ['reconciliation', 'stable identity', 'avoid index as key pitfall'],
    followUpHints: ['What problems arise when you use array index as the key?', 'Does the key need to be globally unique?'],
    interviewerIntent: 'Test reconciliation understanding and list-rendering best practices.',
    evaluationFocus: ['Correctness', 'Understanding of diffing'],
  },

  /* ── JAVASCRIPT ── */
  {
    id: 'fe-easy-j1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Easy', category: 'JavaScript',
    question: 'What is the difference between == and === in JavaScript?',
    expectedTopics: ['type coercion', 'strict equality', 'common gotchas'],
    followUpHints: ['What does `null == undefined` evaluate to?', 'When would you intentionally use ==?'],
    interviewerIntent: 'Validate JS fundamentals and awareness of coercion bugs.',
    evaluationFocus: ['Precision', 'Ability to give examples'],
  },
  {
    id: 'fe-easy-j2',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'JavaScript',
    question: 'Explain the concept of hoisting in JavaScript.',
    expectedTopics: ['var hoisting', 'function declarations', 'let/const temporal dead zone'],
    followUpHints: ['Is let hoisted?', 'What is the temporal dead zone?'],
    interviewerIntent: 'Test depth of JS language understanding.',
    evaluationFocus: ['TDZ awareness', 'Differentiation between var/let/const'],
  },
  {
    id: 'fe-easy-j3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Easy', category: 'JavaScript',
    question: 'What are arrow functions and how do they differ from regular functions?',
    expectedTopics: ['lexical this', 'no arguments object', 'cannot be used as constructors'],
    followUpHints: ["Why can't you use an arrow function as a method in a class if you need dynamic `this`?"],
    interviewerIntent: 'Check understanding of `this` binding — a frequent React source of bugs.',
    evaluationFocus: ['`this` binding clarity', 'Practical implications'],
  },
  {
    id: 'fe-easy-j4',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'JavaScript',
    question: 'What is the difference between null, undefined, and NaN?',
    expectedTopics: ['intentional absence vs uninitialized', 'typeof quirks', 'NaN comparison behavior'],
    followUpHints: ['How do you reliably check for NaN?', 'What does `typeof null` return?'],
    interviewerIntent: 'Assess comfort with JS type system edge cases.',
    evaluationFocus: ['Accuracy', 'Awareness of typeof null bug'],
  },
  {
    id: 'fe-easy-j5',
    track: 'Frontend', companyStyle: 'React Developer', difficulty: 'Easy', category: 'JavaScript',
    question: 'Explain the concept of closures with a real-world frontend example.',
    expectedTopics: ['inner function access to outer scope', 'event handlers', 'module pattern', 'data privacy'],
    followUpHints: ['Have you ever hit a stale closure bug? How did you fix it?'],
    interviewerIntent: 'Gauge deeper JS understanding — closures underlie hooks and event handlers.',
    evaluationFocus: ['Clear explanation', 'Practical example quality'],
  },

  /* ── HTML/CSS ── */
  {
    id: 'fe-easy-h1',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'HTML/CSS',
    question: 'What is the CSS box model? Explain each layer.',
    expectedTopics: ['content', 'padding', 'border', 'margin', 'box-sizing: border-box'],
    followUpHints: ['What does box-sizing: border-box change?', 'How does margin collapsing work?'],
    interviewerIntent: 'Test layout fundamentals critical for pixel-perfect UI work.',
    evaluationFocus: ['Complete enumeration', 'box-sizing awareness'],
  },
  {
    id: 'fe-easy-h2',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'HTML/CSS',
    question: 'What is semantic HTML and why does it matter?',
    expectedTopics: ['accessibility', 'SEO', 'screen readers', 'article/section/nav/header/footer'],
    followUpHints: ['How does a screen reader interpret a button vs a div with onClick?'],
    interviewerIntent: 'Assess foundational HTML hygiene and accessibility awareness.',
    evaluationFocus: ['Real examples', 'Accessibility mention'],
  },
  {
    id: 'fe-easy-h3',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Easy', category: 'HTML/CSS',
    question: 'Explain Flexbox: what problem does it solve and what are the core properties?',
    expectedTopics: ['flex-direction', 'justify-content', 'align-items', 'flex-wrap', 'one-dimensional layout'],
    followUpHints: ['When would you choose Grid over Flexbox?'],
    interviewerIntent: 'Validate everyday layout skill.',
    evaluationFocus: ['Axis understanding', 'Common property recall'],
  },
  {
    id: 'fe-easy-h4',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'HTML/CSS',
    question: 'What is CSS specificity and how is it calculated?',
    expectedTopics: ['inline > ID > class > element', 'specificity score', '!important'],
    followUpHints: ['What happens when two rules have equal specificity?', 'How would you avoid specificity wars?'],
    interviewerIntent: 'Test debugging skill for styling conflicts.',
    evaluationFocus: ['Calculation accuracy', 'Real debugging implications'],
  },

  /* ── BROWSER/API ── */
  {
    id: 'fe-easy-b1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Easy', category: 'Browser/API',
    question: 'What happens when you type a URL in the browser and press Enter?',
    expectedTopics: ['DNS lookup', 'TCP handshake', 'HTTP request', 'HTML parsing', 'rendering'],
    followUpHints: ['Where does HTTPS/TLS fit in?', 'What is the critical rendering path?'],
    interviewerIntent: 'Holistic test of web fundamentals — common at FAANG-style interviews.',
    evaluationFocus: ['Coverage of steps', 'Depth of explanation'],
  },
  {
    id: 'fe-easy-b2',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'Browser/API',
    question: 'What is localStorage vs sessionStorage vs cookies? When would you use each?',
    expectedTopics: ['persistence scope', 'size limits', 'cookie HttpOnly/Secure flags', 'use cases'],
    followUpHints: ['Are cookies automatically sent with every request?', 'What are the security risks of localStorage?'],
    interviewerIntent: 'Assess client-side storage knowledge and security awareness.',
    evaluationFocus: ['Correct scoping', 'Security mention'],
  },

  /* ── SYSTEM DESIGN ── */
  {
    id: 'fe-easy-sd1',
    track: 'Frontend', companyStyle: 'Startup', difficulty: 'Easy', category: 'Frontend System Design',
    question: 'How would you structure the folder/component architecture of a small React app?',
    expectedTopics: ['pages vs components', 'hooks folder', 'utils', 'co-location', 'feature-based vs type-based'],
    followUpHints: ['At what point would you move to a feature-based structure?'],
    interviewerIntent: 'Gauge maturity and organizational thinking.',
    evaluationFocus: ['Reasoning', 'Scalability thinking'],
  },

  /* ── BEHAVIORAL ── */
  {
    id: 'fe-easy-beh1',
    track: 'Frontend', companyStyle: 'FAANG', difficulty: 'Easy', category: 'Behavioral',
    question: 'Tell me about a time you disagreed with a design decision on a frontend feature. How did you handle it?',
    expectedTopics: ['communication', 'data-driven argument', 'compromise', 'outcome'],
    followUpHints: ['Did you eventually agree with the final decision?', 'What would you do differently now?'],
    interviewerIntent: 'Assess collaboration style and communication.',
    evaluationFocus: ['Constructive approach', 'Resolution ownership'],
  },
];
