// React questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which statement best describes a React component?",
    "options": [
      "A function or class that returns React elements describing a piece of UI",
      "A CSS rule applied to a DOM node",
      "A build tool that bundles JavaScript files",
      "A database table storing UI state"
    ],
    "correctIndex": 0,
    "explanation": "A React component is a reusable UI unit that accepts inputs and returns elements describing what should appear on screen.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "What does JSX compile to in a typical React setup?",
    "options": [
      "Raw HTML strings inserted into the DOM",
      "CSS-in-JS style objects",
      "Calls to React.createElement or the automatic jsx runtime",
      "JSON objects representing server responses"
    ],
    "correctIndex": 2,
    "explanation": "JSX is syntax sugar transformed into element creation calls or the modern jsx runtime, producing plain JavaScript objects React can render.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "How does a parent component pass data to a child component?",
    "options": [
      "By mutating the child state directly",
      "By passing attributes that become the props object",
      "By calling useState inside the child",
      "By exporting a global variable"
    ],
    "correctIndex": 1,
    "explanation": "Props flow down the tree: attributes written on a component become properties of the props object received by the child.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What is the key difference between state and props?",
    "options": [
      "Props are mutable; state is read-only",
      "Props only work in class components",
      "State can only hold strings",
      "State is local component memory that can change, while props are inputs from the parent"
    ],
    "correctIndex": 3,
    "explanation": "State is data a component owns and updates over time, while props are values supplied by the parent and should not be mutated.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which JSX attribute attaches a click handler to a React element?",
    "options": [
      "onClick",
      "onclick",
      "click",
      "handleClick"
    ],
    "correctIndex": 0,
    "explanation": "React uses camelCase event props such as onClick and expects a function as the handler value.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "jsx"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What is rendered by {isVisible && <Panel />} when isVisible is false?",
    "options": [
      "An empty <Panel />",
      "The string false",
      "Nothing",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "When the left operand is false, the && expression evaluates to false and React ignores false as a child.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Why does React need a key when rendering a list?",
    "options": [
      "To sort the list automatically",
      "To give each element a stable identity across re-renders",
      "To style list items",
      "To make the list accessible"
    ],
    "correctIndex": 1,
    "explanation": "Keys tell React which items changed, were added, or were removed, allowing it to match elements across renders.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What makes an input a controlled component in React?",
    "options": [
      "It has a ref attached",
      "It is inside a form element",
      "It uses defaultValue",
      "Its value is driven by state and changes via onChange"
    ],
    "correctIndex": 3,
    "explanation": "A controlled input takes its value from React state and updates that state in an onChange handler.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "state"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Which pattern is most idiomatic for a component that wraps arbitrary content?",
    "options": [
      "Using props.children to render nested JSX",
      "Copying the child markup into the parent file",
      "Cloning the DOM after mount",
      "Passing HTML as a string"
    ],
    "correctIndex": 0,
    "explanation": "Children let a wrapper component render whatever JSX the parent places between its opening and closing tags.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does <React.Fragment> or <></> provide?",
    "options": [
      "A real DOM wrapper element",
      "A new component instance",
      "Grouping multiple children without adding a DOM node",
      "A CSS layout box"
    ],
    "correctIndex": 2,
    "explanation": "Fragments group several children in JSX while adding no extra element to the DOM tree.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "In <Card>Hello</Card>, how does Card access the text Hello?",
    "options": [
      "Via props.text",
      "Via props.children",
      "Via this.innerHTML",
      "Via useRef"
    ],
    "correctIndex": 1,
    "explanation": "Nested JSX is passed to a component as the special children prop, which the component can place in its output.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "props"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Where may a React Hook be called?",
    "options": [
      "Inside loops",
      "Inside nested functions",
      "Inside event handlers",
      "At the top level of a function component or custom Hook"
    ],
    "correctIndex": 3,
    "explanation": "Hooks must be called in the same order on every render, so they belong at the top level of components or custom Hooks.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What happens to the initial value passed to useState(initial)?",
    "options": [
      "It is used only for the first render",
      "It is applied on every render",
      "It is ignored unless the component is a class",
      "It resets whenever props change"
    ],
    "correctIndex": 0,
    "explanation": "The initial argument is used when the state is created; later renders read the current state value instead.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "When does the function passed to useEffect run by default?",
    "options": [
      "Before every render",
      "Synchronously during render",
      "After the component is committed to the DOM",
      "Only on unmount"
    ],
    "correctIndex": 2,
    "explanation": "Effects run after React has committed the render to the DOM, keeping them out of the render phase.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What happens when you write to ref.current?",
    "options": [
      "The component re-renders immediately",
      "The value changes without triggering a re-render",
      "React throws an error",
      "The value is cleared on the next render"
    ],
    "correctIndex": 1,
    "explanation": "Refs are mutable containers whose updates do not schedule a re-render, unlike state updates.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What does useMemo(fn, deps) return?",
    "options": [
      "A memoized callback function",
      "A ref object",
      "A state setter",
      "The cached result of calling fn when deps are unchanged"
    ],
    "correctIndex": 3,
    "explanation": "useMemo caches the computed value and recomputes it only when one of the dependencies changes.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What does useCallback(fn, deps) cache?",
    "options": [
      "The function identity between renders",
      "The value returned by fn",
      "The render output of a component",
      "A DOM node"
    ],
    "correctIndex": 0,
    "explanation": "useCallback returns the same function object between renders while dependencies stay equal.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What arguments does a reducer function receive?",
    "options": [
      "props and state",
      "action only",
      "state and action",
      "dispatch and state"
    ],
    "correctIndex": 2,
    "explanation": "A reducer has the signature (state, action) => newState and is called by useReducer for each dispatched action.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does useContext(MyContext) return?",
    "options": [
      "A dispatcher function",
      "The nearest matching Provider value",
      "The context object itself",
      "A ref to the DOM"
    ],
    "correctIndex": 1,
    "explanation": "useContext reads the value supplied by the closest Provider above the calling component.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What naming convention identifies a custom Hook?",
    "options": [
      "Starts with get, like getState",
      "Must be a class method",
      "Must be exported as default",
      "Starts with use and may call other Hooks"
    ],
    "correctIndex": 3,
    "explanation": "Custom Hooks are functions whose names begin with use, which also lets lint rules verify Hook call order.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Why is useId useful?",
    "options": [
      "It generates stable IDs that match between server and client rendering",
      "It creates a unique DOM node",
      "It replaces keys in lists",
      "It stores state in localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useId produces IDs that are unique in the tree and consistent during hydration, avoiding accessibility mismatches.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What does startTransition do?",
    "options": [
      "Cancels pending network requests",
      "Delays rendering until unmount",
      "Marks state updates as non-urgent so they can be interrupted",
      "Creates a new root"
    ],
    "correctIndex": 2,
    "explanation": "Updates inside startTransition are treated as lower priority so urgent interactions can render first.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which usage violates the Rules of Hooks?",
    "options": [
      "Calling useState at the top of a component",
      "Calling useState inside an if statement",
      "Calling useEffect inside a custom Hook",
      "Calling useRef twice in one component"
    ],
    "correctIndex": 1,
    "explanation": "Conditional calls change Hook order between renders and break the positional matching React relies on.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What is the commit phase in React?",
    "options": [
      "Computing the element tree",
      "Running the build step",
      "Serializing HTML on the server",
      "Applying changes to the DOM after render"
    ],
    "correctIndex": 3,
    "explanation": "Render computes the desired tree, then commit applies the resulting DOM mutations and runs layout effects.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Why are stable keys important during reconciliation?",
    "options": [
      "They let React reuse component instances and preserve state",
      "They increase render speed by skipping all comparisons",
      "They are required for CSS classes",
      "They remove the need for props"
    ],
    "correctIndex": 0,
    "explanation": "A stable key lets React recognize the same logical item across renders, so its component state and DOM node can be preserved.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "At a high level, what is a Fiber in React?",
    "options": [
      "A CSS animation primitive",
      "A browser API for event listening",
      "The internal unit of work used for incremental rendering",
      "A testing utility"
    ],
    "correctIndex": 2,
    "explanation": "React represents work as fiber nodes so rendering can be split, paused, and resumed rather than running as one blocking call.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What does automatic batching do in React 18?",
    "options": [
      "Removes the need for state setters",
      "Combines multiple state updates into a single re-render",
      "Runs effects before render",
      "Disables Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Batching groups state updates from the same event into one render pass, avoiding intermediate inconsistent views.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What does Strict Mode do in development?",
    "options": [
      "Hides all console warnings",
      "Minifies the production bundle",
      "Disables event handlers",
      "Double-invokes renders and effects to surface unsafe patterns"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode intentionally runs extra checks in development to expose impure renders and missing effect cleanup.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What is true about a portal?",
    "options": [
      "It renders children into a different DOM node while keeping the React tree",
      "It changes the React tree hierarchy",
      "It only works in class components",
      "It cannot receive events"
    ],
    "correctIndex": 0,
    "explanation": "createPortal places DOM children elsewhere but React events and context still follow the component tree.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Which components can act as error boundaries?",
    "options": [
      "Any function component using useState",
      "Only components wrapped in Suspense",
      "Class components with getDerivedStateFromError or componentDidCatch",
      "Only the root component"
    ],
    "correctIndex": 2,
    "explanation": "Error boundaries are class components that catch rendering errors in their subtree and display fallback UI.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does Suspense allow a component to do?",
    "options": [
      "Catch all runtime errors",
      "Display a fallback while child components wait for something",
      "Memoize expensive functions",
      "Render into a portal"
    ],
    "correctIndex": 1,
    "explanation": "Suspense shows fallback content while descendants suspend during data fetching or lazy loading.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Which pair is typically used to code split a component?",
    "options": [
      "memo and useMemo",
      "useRef and createPortal",
      "useState and useEffect",
      "React.lazy and Suspense"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy loads a component dynamically, and Suspense provides the fallback while that module loads.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What problem does Context solve?",
    "options": [
      "Passing data deeply without threading props through every level",
      "Making state immutable",
      "Bundling CSS with components",
      "Rendering lists faster"
    ],
    "correctIndex": 0,
    "explanation": "Context lets a Provider supply values that deeply nested consumers can read without prop drilling.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "props"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Which is a valid use for a ref?",
    "options": [
      "Triggering a render on every change",
      "Replacing state for form values in all cases",
      "Storing a previous value without re-rendering",
      "Creating a new component"
    ],
    "correctIndex": 2,
    "explanation": "Refs can hold mutable values such as timers or previous values that should not cause a re-render.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Where should state live when two sibling components need the same value?",
    "options": [
      "In each sibling independently",
      "In their closest common parent",
      "In a global CSS variable",
      "In a ref attached to the document"
    ],
    "correctIndex": 1,
    "explanation": "Lifting state to the nearest common parent lets both children read the value and receive a setter through props.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "For a controlled text input, what should change when the user types?",
    "options": [
      "The DOM only, with no state update",
      "The defaultValue attribute",
      "The input key",
      "The state holding the value, via the onChange handler"
    ],
    "correctIndex": 3,
    "explanation": "The onChange handler stores the new text in state, and that state flows back into the value prop.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Why must state objects be replaced rather than mutated?",
    "options": [
      "React compares references to detect changes",
      "Mutation is slower in all cases",
      "Objects cannot be stored in state",
      "React freezes all state by default"
    ],
    "correctIndex": 0,
    "explanation": "React uses reference comparison, so mutating an existing object may not schedule a re-render; create a new object instead.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What does React.memo(Component) do?",
    "options": [
      "Prevents the component from ever re-rendering",
      "Converts it to a class component",
      "Skips re-rendering when props are shallowly equal",
      "Caches effects automatically"
    ],
    "correctIndex": 2,
    "explanation": "React.memo compares incoming props and skips the render when they are shallowly equal to the last render.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Which statement about Server Components is accurate?",
    "options": [
      "They run only in the browser",
      "They render on the server and can keep their code out of the client bundle",
      "They require a class component",
      "They cannot use props"
    ],
    "correctIndex": 1,
    "explanation": "Server Components execute on the server, so their code and dependencies need not be shipped to the browser.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which React DOM server API renders a component tree to a string?",
    "options": [
      "createRoot",
      "hydrateRoot",
      "createPortal",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString produces HTML from a React tree on the server for initial page delivery.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What does hydrateRoot do?",
    "options": [
      "Attaches React to existing server-rendered HTML and enables interactivity",
      "Deletes server HTML and renders from scratch",
      "Compiles JSX to JavaScript",
      "Creates a CSS stylesheet"
    ],
    "correctIndex": 0,
    "explanation": "Hydration reuses server HTML and attaches event handlers and state to it in the browser.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What is Vite commonly used for in React projects?",
    "options": [
      "A React state container",
      "A CSS preprocessor only",
      "A fast dev server with hot module replacement",
      "A database driver"
    ],
    "correctIndex": 2,
    "explanation": "Vite provides a fast development server with hot module replacement and bundles production builds.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What can React Developer Tools inspect?",
    "options": [
      "Only network requests",
      "The component tree, props, state, and hooks values",
      "Only CSS styles",
      "Only build output"
    ],
    "correctIndex": 1,
    "explanation": "The React DevTools extension shows component hierarchy and lets you inspect props, state, and hook values.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Why is act() used when testing React components?",
    "options": [
      "To create a new React root per test",
      "To disable effects",
      "To render server HTML",
      "To flush pending React updates before assertions"
    ],
    "correctIndex": 3,
    "explanation": "act ensures React has processed updates and effects so assertions observe the committed UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which capability is associated with concurrent rendering?",
    "options": [
      "Pausing and resuming render work based on priority",
      "Rendering without any state",
      "Removing the need for keys",
      "Only synchronous DOM updates"
    ],
    "correctIndex": 0,
    "explanation": "Concurrent React can interrupt render work, prioritize urgent updates, and resume later without blocking input.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "rendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What is expected of a React component render function?",
    "options": [
      "It should always mutate global variables",
      "It should write directly to the DOM",
      "It should be pure: same props and state produce the same output",
      "It should call setState unconditionally"
    ],
    "correctIndex": 2,
    "explanation": "Purity lets React re-render components safely at any time without changing observable behavior.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Which attribute sets a CSS class name on a React element?",
    "options": [
      "class",
      "className",
      "cssClass",
      "style"
    ],
    "correctIndex": 1,
    "explanation": "JSX uses className, which React maps to the class attribute in the DOM.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "In React 17 and later, is synthetic event pooling still used?",
    "options": [
      "Yes, events are always pooled",
      "Only for keyboard events",
      "Only in production builds",
      "No, event pooling was removed"
    ],
    "correctIndex": 3,
    "explanation": "Event pooling was removed in React 17, so event properties are no longer nulled out after the handler returns.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Why use the functional form setCount(c => c + 1)?",
    "options": [
      "It computes the next value from the latest state, avoiding stale closures",
      "It is required for every state update",
      "It skips re-rendering",
      "It resets the state to zero"
    ],
    "correctIndex": 0,
    "explanation": "React passes the most recent queued state to the updater function, so multiple updates compose correctly.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "useState"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What is the purpose of a cleanup function returned from useEffect?",
    "options": [
      "To run before each render",
      "To reset all component state",
      "To undo subscriptions or timers when dependencies change or on unmount",
      "To prevent the effect from running"
    ],
    "correctIndex": 2,
    "explanation": "Cleanup runs before an effect re-runs and on unmount so resources such as subscriptions and timers are released.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What element is rendered by this component?\\nfunction Badge() {\\n  return <strong className=\"tag\">Ready</strong>;\\n}",
    "options": [
      "A <strong> element with class \"tag\" containing Ready",
      "A <div> containing the string className",
      "Nothing, because className is invalid",
      "A <strong> element with a style attribute"
    ],
    "correctIndex": 0,
    "explanation": "React maps className to the DOM class attribute, so a strong element with class tag and text Ready is produced.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What does this component render?\\nfunction Sum() {\\n  return <p>{2 + 3}</p>;\\n}",
    "options": [
      "<p>2 + 3</p>",
      "<p>23</p>",
      "<p>5</p>",
      "An error, because expressions are not allowed in JSX"
    ],
    "correctIndex": 2,
    "explanation": "Expressions inside JSX braces are evaluated as JavaScript, so 2 + 3 renders as 5.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What is displayed by <Greeting name=\"Ada\" /> with this component?\\nfunction Greeting(props) {\\n  return <h1>Hello, {props.name}</h1>;\\n}",
    "options": [
      "Hello, props.name",
      "Hello, Ada",
      "Hello, undefined",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "The name attribute becomes props.name, which is interpolated into the heading as Ada.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "What is the initial text rendered by this component?\\nfunction Counter() {\\n  const [count, setCount] = useState(10);\\n  return <span>{count}</span>;\\n}",
    "options": [
      "0",
      "undefined",
      "An error because useState needs an object",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "useState accepts any value as its initial state, so the first render shows 10.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "state"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "After one click on the button, what does it show?\\nfunction Counter() {\\n  const [count, setCount] = useState(0);\\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\\n}",
    "options": [
      "1",
      "0",
      "2",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The click handler queues a state update from 0 to 1, and the next render displays the new value.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "useState"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What is rendered when show is false?\\nfunction Note({ show }) {\\n  return <div>{show && <p>Visible</p>}</div>;\\n}",
    "options": [
      "A <p> with Visible",
      "The word false",
      "An empty <div>",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "The false && expression resolves to false, which React omits, leaving an empty div in the DOM.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Which output is produced when loggedIn is true?\\nfunction Status({ loggedIn }) {\\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\\n}",
    "options": [
      "<p>Out</p>",
      "<p>In</p>",
      "<p>true</p>",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The ternary condition is true, so the first branch string In is rendered inside the paragraph.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What text appears in the list?\\nfunction List() {\\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\\n}",
    "options": [
      "a only",
      "The strings a and b joined without elements",
      "An error because keys must be numbers",
      "a and b as separate list items"
    ],
    "correctIndex": 3,
    "explanation": "map returns two li elements with distinct string keys, so the list shows a and b as separate items.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What is stored in value after the user types \"Z\" into the empty input?\\nfunction Field() {\\n  const [value, setValue] = useState(\"\");\\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\\n}",
    "options": [
      "\"Z\"",
      "\"\"",
      "undefined",
      "\"z\""
    ],
    "correctIndex": 0,
    "explanation": "onChange reads e.target.value and stores it in state, so the controlled input holds the exact typed character Z.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "What does <Panel><b>Hi</b></Panel> render with this Panel?\\nfunction Panel({ children }) {\\n  return <section>{children}</section>;\\n}",
    "options": [
      "The literal text <b>Hi</b> inside a section",
      "Just Hi without markup",
      "<section><b>Hi</b></section>",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "Nested JSX arrives as children and is inserted into the section, preserving the bold element.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "How many extra wrapper DOM elements does this component add?\\nfunction Pair() {\\n  return <><dt>A</dt><dd>1</dd></>;\\n}",
    "options": [
      "One div",
      "None",
      "One Fragment element in the DOM",
      "Two"
    ],
    "correctIndex": 1,
    "explanation": "Fragments let multiple children be returned without creating any additional DOM node.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What does this Wrap display for <Wrap><a /><b /></Wrap>?\\nimport { Children } from \"react\";\\nfunction Wrap(props) {\\n  return <div>{Children.count(props.children)}</div>;\\n}",
    "options": [
      "1",
      "3",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Children.count counts the two nested JSX children passed to Wrap, so the div displays 2.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What is the displayed count after one click?\\nfunction C() {\\n  const [n, setN] = useState(0);\\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\\n  return <button onClick={go}>{n}</button>;\\n}",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Both updater functions receive the latest queued value, so the count increases twice to 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "When is the log line emitted?\\nfunction App() {\\n  useEffect(() => { console.log(\"effect\"); }, []);\\n  return <p>App</p>;\\n}",
    "options": [
      "During render before the paragraph commits",
      "Only on unmount",
      "After the paragraph commits to the DOM",
      "No log occurs"
    ],
    "correctIndex": 2,
    "explanation": "useEffect runs after commit, so the paragraph is already in the DOM when the message is logged.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What happens to the displayed count when the button is clicked?\\nfunction C() {\\n  const r = useRef(0);\\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\\n}",
    "options": [
      "It increments on each click",
      "It stays at 0 because no re-render is triggered",
      "It becomes undefined",
      "It throws an error"
    ],
    "correctIndex": 1,
    "explanation": "Writing to ref.current does not schedule a render, so the displayed value remains 0 even though the ref changed.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "How often is compute called across re-renders?\\nfunction C({ a }) {\\n  const v = useMemo(() => compute(a), [a]);\\n  return <p>{v}</p>;\\n}",
    "options": [
      "On every render",
      "Never",
      "On every event",
      "Only when a changes"
    ],
    "correctIndex": 3,
    "explanation": "useMemo reuses the cached result until a dependency changes, so compute runs only when a is different.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "What stays referentially stable when x is unchanged?\\nfunction C({ x }) {\\n  const fn = useCallback(() => doThing(x), [x]);\\n  return <button onClick={fn}>Go</button>;\\n}",
    "options": [
      "The fn function object",
      "The value returned by doThing",
      "The x variable",
      "The whole component"
    ],
    "correctIndex": 0,
    "explanation": "useCallback preserves the same function object between renders while its dependencies remain equal.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "What is state after one dispatch?\\nfunction reducer(s, a) {\\n  return a === \"inc\" ? s + 1 : s;\\n}\\nfunction C() {\\n  const [state, dispatch] = useReducer(reducer, 0);\\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\\n}",
    "options": [
      "0",
      "\"inc\"",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The reducer receives the current state and the action, returning 1 for the inc action.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What does Child display without a Provider?\\nconst Ctx = createContext(\"light\");\\nfunction Child() {\\n  const theme = useContext(Ctx);\\n  return <p>{theme}</p>;\\n}",
    "options": [
      "Ctx",
      "\"light\"",
      "undefined",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "useContext returns the context default value when no matching Provider exists above the component.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "What does this custom Hook return initially?\\nfunction useToggle() {\\n  const [on, setOn] = useState(false);\\n  return [on, () => setOn(v => !v)];\\n}",
    "options": [
      "true and a toggling function",
      "undefined",
      "A DOM node",
      "false and a toggling function"
    ],
    "correctIndex": 3,
    "explanation": "The initial state is false and the second array element is a function that flips the boolean.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "What warning does React emit for this list?\\nitems.map((x) => <li key=\"same\">{x}</li>)",
    "options": [
      "A duplicate key warning",
      "No warning",
      "A missing key warning",
      "A prop type warning"
    ],
    "correctIndex": 0,
    "explanation": "Every item has the identical key, and React warns that keys must be unique among siblings.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What happens after submitting this form?\\nfunction F() {\\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\\n}",
    "options": [
      "The page reloads",
      "An error is thrown",
      "The default submission is cancelled and no navigation occurs",
      "The button is disabled"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault stops the browser default form submission, so the page does not reload.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What is logged when the button is clicked once?\\nfunction C() {\\n  const [n, setN] = useState(0);\\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\\n}",
    "options": [
      "1",
      "0",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "The handler closes over the current render value 0, and the state update is only visible on the next render.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What is user.name after this update?\\n// user starts as { name: \"Ada\", age: 30 }\\nsetUser({ ...user, name: \"Grace\" });",
    "options": [
      "\"Ada\"",
      "undefined",
      "30",
      "\"Grace\""
    ],
    "correctIndex": 3,
    "explanation": "Spreading the old object copies the age field, and the later name property overrides Ada with Grace.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "How many list items are rendered?\\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)",
    "options": [
      "2",
      "4",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "The filter keeps the even numbers 2 and 4, so map produces two list items.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "What is the rendered output?\\nfunction Inner() { return <em>inner</em>; }\\nfunction Outer() { return <div><Inner /></div>; }",
    "options": [
      "<div>&lt;Inner /&gt;</div>",
      "Just inner",
      "<div><em>inner</em></div>",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "A component used as JSX is invoked and its returned element is placed inside the div.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "jsx"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "What DOM attribute does this JSX produce?\\n<div className=\"box\" />",
    "options": [
      "className=\"box\"",
      "class=\"box\"",
      "style=\"box\"",
      "No attribute"
    ],
    "correctIndex": 1,
    "explanation": "React translates the JSX className prop into the standard DOM class attribute.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "What inline style is applied?\\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>",
    "options": [
      "color: red; font-size: 14",
      "color: red; fontSize: 14",
      "An error",
      "color: red; font-size: 14px"
    ],
    "correctIndex": 3,
    "explanation": "Style keys are camelCased and numeric values are treated as pixels, producing font-size: 14px.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Is the button disabled?\\n<button disabled={false}>Save</button>",
    "options": [
      "No",
      "Yes",
      "It throws an error",
      "It depends on the browser only"
    ],
    "correctIndex": 0,
    "explanation": "React omits boolean attributes whose value is false, so the button remains enabled.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "events"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What appears in the DOM?\\nfunction Nothing() {\\n  return null;\\n}",
    "options": [
      "An empty div",
      "The word null",
      "Nothing",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "Returning null tells React to render no visible output for that component.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "What is the purpose of the key in this list item?\\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)",
    "options": [
      "It creates a DOM wrapper",
      "It gives the sibling group a stable identity",
      "It styles the pair",
      "It sorts the list"
    ],
    "correctIndex": 1,
    "explanation": "Short syntax fragments cannot take keys, so the explicit Fragment form supplies an identity for each pair.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "How many times is the initializer called on the first render?\\nconst [value, setValue] = useState(() => expensive());",
    "options": [
      "Twice",
      "On every render",
      "Never",
      "Once"
    ],
    "correctIndex": 3,
    "explanation": "React calls a lazy initializer only when the state is created, avoiding repeated expensive work.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What does the returned function do?\\nfunction C() {\\n  useEffect(() => {\\n    const id = setInterval(tick, 1000);\\n    return () => clearInterval(id);\\n  }, []);\\n  return null;\\n}",
    "options": [
      "Clears the interval on unmount",
      "Runs before every render",
      "Starts a new interval on unmount",
      "Throws an error"
    ],
    "correctIndex": 0,
    "explanation": "The cleanup function cancels the interval when the component unmounts, preventing stale timers.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What does inputRef.current refer to after mount?\\nfunction F() {\\n  const inputRef = useRef(null);\\n  return <input ref={inputRef} />;\\n}",
    "options": [
      "A plain object with no DOM access",
      "The component instance",
      "The DOM input element",
      "null forever"
    ],
    "correctIndex": 2,
    "explanation": "A ref passed as the ref prop is populated with the underlying DOM element after mount.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What must the parent provide so the child can update shared state?\\nfunction Parent() {\\n  const [text, setText] = useState(\"\");\\n  return <Child value={text} onChange={setText} />;\\n}",
    "options": [
      "Only the value",
      "A callback setter as a prop",
      "A ref to the parent DOM",
      "Nothing, children can mutate state directly"
    ],
    "correctIndex": 1,
    "explanation": "Passing the setter down as a prop lets the child request an update while the parent remains the state owner.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "What happens with this input?\\n<input value=\"fixed\" />",
    "options": [
      "It becomes freely editable",
      "It throws an error",
      "It renders an empty input",
      "It is read-only in React and warns about a missing onChange"
    ],
    "correctIndex": 3,
    "explanation": "A value prop without onChange produces a read-only field and a React warning about a missing change handler.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "When does the memoized child skip re-rendering?\\nconst MemoChild = memo(Child);\\n<MemoChild name=\"Ada\" />",
    "options": [
      "When its props are shallowly equal to the previous render",
      "When the parent re-renders with new props",
      "When state changes inside it",
      "Never"
    ],
    "correctIndex": 0,
    "explanation": "React.memo compares props shallowly and reuses the previous render result when they match.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Where is the modal content placed?\\nfunction Modal() {\\n  return createPortal(<div>Hi</div>, document.body);\\n}",
    "options": [
      "Inside its React parent DOM node",
      "Nowhere until clicked",
      "Into document.body in the DOM",
      "Into a new window"
    ],
    "correctIndex": 2,
    "explanation": "The portal inserts the JSX into document.body while keeping events and context tied to the React tree.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "In development Strict Mode, how many times does this effect run on mount?\\n<StrictMode><App /></StrictMode>\\n// App calls useEffect(() => { ping(); }, [])",
    "options": [
      "Once",
      "Twice",
      "Three times",
      "Zero"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode remounts components once in development, so setup and cleanup run an extra time.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "How many re-renders occur for this click handler?\\nfunction C() {\\n  const [a, setA] = useState(0);\\n  const [b, setB] = useState(0);\\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\\n}",
    "options": [
      "Two, one per setter",
      "Zero",
      "Four",
      "One, because updates are batched"
    ],
    "correctIndex": 3,
    "explanation": "React 18 batches both updates from the event into a single render pass.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Which property applies to the value returned by useId?\\nfunction F() {\\n  const id = useId();\\n  return <label htmlFor={id}>Name</label>;\\n}",
    "options": [
      "They are stable and unique across server and client",
      "They are random on every render",
      "They are numeric indices",
      "They are identical for all components"
    ],
    "correctIndex": 0,
    "explanation": "useId produces a deterministic unique identifier that matches during hydration and across the tree.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "What is logged after typing \"x\" into the input?\\n<input onChange={(e) => console.log(e.target.value)} />",
    "options": [
      "\"\"",
      "The input element",
      "\"x\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The change event target is the input element, and its value at that moment is the typed character x.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Which row keeps its DOM node when the order changes?\\nitems.map(item => <Row key={item.id} data={item} />)",
    "options": [
      "The one with the smallest index",
      "The one whose key matches the previous render",
      "Always the last one",
      "None of them"
    ],
    "correctIndex": 1,
    "explanation": "React matches elements by key, so a row with the same key reuses its existing instance and DOM node.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "What is rendered when user is null?\\nfunction Greet({ user }) {\\n  return <div>{user ? user.name : null}</div>;\\n}",
    "options": [
      "The string null",
      "The word undefined",
      "An error",
      "An empty div"
    ],
    "correctIndex": 3,
    "explanation": "React ignores null children, so the div is present but contains no text.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "How often does this effect run?\\nfunction C() {\\n  useEffect(() => {\\n    console.log(\"mounted\");\\n  }, []);\\n  return null;\\n}",
    "options": [
      "Once after the initial mount",
      "After every render",
      "Only on unmount",
      "Never in development"
    ],
    "correctIndex": 0,
    "explanation": "An empty dependency array makes the effect run once after mount, with an extra dev-only Strict Mode pass when enabled.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Why does changing this key reset the component state?\\n<Counter key={userId} />",
    "options": [
      "Keys are passed as props to Counter",
      "It does not reset state",
      "React treats a new key as a new component instance",
      "Keys clear all state globally"
    ],
    "correctIndex": 2,
    "explanation": "A changed key makes React unmount the old instance and mount a fresh one, so its state starts over.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "What does this submit handler prevent?\\nfunction F() {\\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\\n}",
    "options": [
      "The save() call",
      "The browser default form submission and page reload",
      "The click event entirely",
      "React rendering"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault blocks the browsers default navigation while save still runs in the handler.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "What element is rendered?\\nfunction F() {\\n  const Tag = \"section\";\\n  return <Tag className=\"box\">Hi</Tag>;\\n}",
    "options": [
      "A <Tag> element",
      "An error, because Tag must be uppercase",
      "Nothing",
      "A <section class=\"box\"> containing Hi"
    ],
    "correctIndex": 3,
    "explanation": "A variable used as a JSX tag name selects the element type, so a section with class box is rendered.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "What is the value of the title prop on the button?\\nfunction F() {\\n  const props = { title: \"Save\", disabled: true };\\n  return <button {...props}>Go</button>;\\n}",
    "options": [
      "\"Save\"",
      "undefined",
      "\"Go\"",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "JSX spread syntax passes every enumerable property of the object as a prop, so title is Save and the button is disabled.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "What is shown before and after one click?\\nfunction App() {\\n  const [n, setN] = useState(1);\\n  return (\\n    <>\\n      <p>{n * 2}</p>\\n      <button onClick={() => setN(n + 1)}>Next</button>\\n    </>\\n  );\\n}",
    "options": [
      "1 then 2 after the click",
      "4 then 6 after the click",
      "2 then 4 after the click",
      "Nothing until a key is pressed"
    ],
    "correctIndex": 2,
    "explanation": "The initial paragraph shows 1 * 2 = 2, and one click changes n to 1 + 1 = 2, so the paragraph then shows 4.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "useState",
      "events"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "When the dependency array passed to useMemo is unchanged between two renders of the same component instance, what does useMemo return?",
    "options": [
      "A newly computed value from the factory on every render",
      "A ref object whose current property holds the cached value",
      "The value cached from the last render whose dependencies changed",
      "undefined until the component unmounts"
    ],
    "correctIndex": 2,
    "explanation": "useMemo reuses the stored factory result while every dependency is Object.is equal to the previous render. React can discard the cache, so treat it as a performance optimization rather than a semantic guarantee.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What does useCallback return when its dependency array is unchanged across renders?",
    "options": [
      "The exact same function reference from the previous render",
      "A new function with the same body on every render",
      "A boolean indicating whether the callback changed",
      "A memoized copy of the component props"
    ],
    "correctIndex": 0,
    "explanation": "useCallback caches the function identity itself, not its result. With unchanged dependencies React returns the same reference, which helps memoized children skip re-renders.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Which statement about the reducer passed to useReducer is accurate?",
    "options": [
      "It is invoked once on mount and never again",
      "It may mutate the state object in place to improve performance",
      "It receives dispatch as its first argument and state as its second",
      "It receives the current state and the dispatched action and returns the next state"
    ],
    "correctIndex": 3,
    "explanation": "A reducer is a pure function of (state, action) that produces the next state. React calls it during render when an action has been dispatched.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What value does useContext return for a component that has no matching Provider above it?",
    "options": [
      "null in every case",
      "The default value supplied to createContext",
      "The value from the nearest Provider regardless of context identity",
      "An empty object"
    ],
    "correctIndex": 1,
    "explanation": "When no Provider matches, useContext reads the default value given to createContext. If no default was provided the result is undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Which rule applies to custom Hooks?",
    "options": [
      "Their names must start with use and they may call other Hooks unconditionally",
      "They must be defined inside a component function",
      "They can only be called from event handlers",
      "They share the same state instance across every component that calls them"
    ],
    "correctIndex": 0,
    "explanation": "Custom Hooks are functions whose names start with use and that can call other Hooks. Each call gets its own isolated state; they reuse stateful logic, not state itself.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What is useId designed for?",
    "options": [
      "Generating stable keys for mapped list items",
      "Producing unique DOM ids that match between server and client rendering",
      "Creating a unique identifier for each dispatch call",
      "Replacing the key prop on fragments"
    ],
    "correctIndex": 1,
    "explanation": "useId generates ids that are stable across hydration, avoiding accessibility attribute mismatches. It is not intended for list keys, which must come from your data.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "How does useTransition change a state update?",
    "options": [
      "It delays the update until the component unmounts",
      "It disables all re-renders for the rest of the session",
      "It converts the update into a ref mutation",
      "It marks the update as non-urgent and exposes an isPending flag"
    ],
    "correctIndex": 3,
    "explanation": "startTransition from useTransition marks updates as non-urgent so React can interrupt them in favor of user input. isPending tells you while that transition is still in progress.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which call site obeys the Rules of Hooks?",
    "options": [
      "Calling a Hook inside a loop that iterates over props",
      "Calling a Hook at the top level of a function component",
      "Calling a Hook inside a nested if block",
      "Calling a Hook inside a class component render method"
    ],
    "correctIndex": 1,
    "explanation": "Hooks must be called at the top level of function components or custom Hooks, never inside conditions, loops, or nested functions. Stable call order is what lets React associate state with a component.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What happens during the render phase compared with the commit phase?",
    "options": [
      "Render writes to the DOM and commit calls components",
      "Render calls components to build an element tree while commit applies DOM changes and runs effects",
      "Render only runs effects and commit only computes styles",
      "Render and commit are identical names for the same synchronous step"
    ],
    "correctIndex": 1,
    "explanation": "Rendering calls your components and React reconciles the resulting element trees without touching the DOM. The commit phase then applies host mutations and runs layout and passive effects.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "fiber"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "When does React preserve a component state during reconciliation?",
    "options": [
      "When the element at the same position has the same type and key",
      "Whenever the component function body is unchanged",
      "Only when the component has no props",
      "When the parent component is a class component"
    ],
    "correctIndex": 0,
    "explanation": "React matches children by position, type, and key. Matching elements reuse their existing fiber and state; changing the type or key unmounts the previous subtree.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What is a Fiber in React internals?",
    "options": [
      "A DOM node created by createPortal",
      "A special Hook used to cancel pending transitions",
      "The browser API that schedules animation frames",
      "A unit of work representing a component instance with links to child, sibling, and parent fibers"
    ],
    "correctIndex": 3,
    "explanation": "Fibers are the nodes of React incremental render tree, each holding component state, pending props, and pointers to related fibers. This structure lets React pause and resume rendering work.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "reconciliation"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which update pattern is automatically batched by React 18?",
    "options": [
      "Only updates inside React event handlers",
      "Updates inside promises, timeouts, native handlers, and React events",
      "Only updates performed during the commit phase",
      "Updates made directly to a ref current property"
    ],
    "correctIndex": 1,
    "explanation": "Automatic batching in React 18 covers updates in promises, setTimeout, native event handlers, and React events. All updates in the same tick are flushed together in one render.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does StrictMode do in development?",
    "options": [
      "It removes all effects from the production bundle",
      "It converts every component into a server component",
      "It double invokes renders, state initializers, and effect setup and cleanup to expose impure code",
      "It automatically adds keys to list items"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode is development only and intentionally re-runs render and effect lifecycles so side effects in render or missing cleanup become visible. It has no effect in production builds.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Which statement about portals created with createPortal is correct?",
    "options": [
      "Children are inserted into a different DOM node but events bubble through the React tree",
      "Children are rendered into a separate React root with isolated context",
      "Portals bypass React reconciliation entirely",
      "Portal contents cannot receive click events"
    ],
    "correctIndex": 0,
    "explanation": "createPortal places children in a different DOM container while they remain part of the same React tree. Event bubbling and context therefore follow the React hierarchy, not the DOM hierarchy.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Which errors can an error boundary catch?",
    "options": [
      "Errors thrown in event handlers",
      "Errors thrown in asynchronous callbacks",
      "Errors thrown by the boundary itself",
      "Errors thrown while rendering its child components"
    ],
    "correctIndex": 3,
    "explanation": "Class-based error boundaries catch errors in the render, lifecycle, and constructors of descendants via getDerivedStateFromError and componentDidCatch. They do not catch event handler or async errors.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "When is the function passed to useState as a lazy initializer executed?",
    "options": [
      "On every render before React compares dependencies",
      "Only during the initial mount of that state",
      "Whenever the component receives new props",
      "Only inside useEffect after the first commit"
    ],
    "correctIndex": 1,
    "explanation": "React calls a lazy initializer once on mount and stores its result as the initial state. Later renders ignore the function, which makes expensive initialization cheap.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "When does a useEffect cleanup function run?",
    "options": [
      "Immediately after the effect body on the same commit",
      "Only when the application is closed",
      "Before the effect runs again due to changed dependencies and on unmount",
      "During the render phase before commit"
    ],
    "correctIndex": 2,
    "explanation": "React runs cleanup before re-running an effect whose dependencies changed and once more when the component unmounts. This lets subscriptions and timers be released correctly.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What is the effect of assigning to ref.current during render?",
    "options": [
      "It does not schedule a re-render by itself",
      "It always triggers an immediate re-render",
      "It resets the component state",
      "It throws because refs are immutable"
    ],
    "correctIndex": 0,
    "explanation": "Refs are mutable containers outside the render data flow. Writing ref.current does not notify React, so the UI will not update unless a separate state change causes a render.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Why must a custom component name start with an uppercase letter in JSX?",
    "options": [
      "JavaScript forbids lowercase function names",
      "Lowercase tags are reserved for host elements like div",
      "Uppercase names are required for Hooks to work",
      "React only supports uppercase CSS class names"
    ],
    "correctIndex": 1,
    "explanation": "JSX treats lowercase tags as intrinsic host elements and capitalized tags as component bindings in scope. Writing <myComponent /> would look for an HTML element named myComponent.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What do modern JSX transforms compile JSX into?",
    "options": [
      "Raw HTML strings inserted with innerHTML",
      "Calls to jsx or jsxs runtime functions producing React elements",
      "A JSON description stored in component state",
      "CSS-in-JS style objects"
    ],
    "correctIndex": 1,
    "explanation": "With the automatic runtime, JSX becomes calls to jsx or jsxs from react/jsx-runtime. The result is a plain React element object describing the host or component to render.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "rendering"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Which statement about props is accurate?",
    "options": [
      "A child can mutate its props to update the parent",
      "Props are stored in a ref and persist across all renders",
      "Props are read-only snapshots passed from parent to child",
      "Props are only available in class components"
    ],
    "correctIndex": 2,
    "explanation": "Props are inputs to a component and must be treated as immutable. When a parent needs to change them it re-renders with new values, and the child receives the updated snapshot.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What does calling preventDefault on a React synthetic event do?",
    "options": [
      "Stops the browser default action such as form submission",
      "Prevents the event from reaching parent components",
      "Unmounts the component that handled the event",
      "Cancels all state updates queued in that handler"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault suppresses the browser default behavior, for example navigating when a form is submitted. To stop propagation through the React tree use stopPropagation instead.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does {count && <p>ready</p>} render when count is 0?",
    "options": [
      "Nothing, because 0 is falsy",
      "The text ready",
      "The string 0 only in development",
      "The number 0"
    ],
    "correctIndex": 3,
    "explanation": "The && operator returns the falsy left operand itself, and React renders the number 0. Use count > 0 && ... to avoid accidentally rendering zero.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Why is an array index a poor key when list items can be reordered?",
    "options": [
      "Indices are always strings and React requires numbers",
      "The key stays attached to the position, so React reuses the wrong component state",
      "React rejects numeric keys at runtime",
      "Indices are only allowed in server components"
    ],
    "correctIndex": 1,
    "explanation": "Keys identify items across renders. When ordering changes, an index key points at a different item, so React may preserve state that belongs to the old item or remount nodes unnecessarily.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Which input is a controlled component?",
    "options": [
      "An input with a defaultValue and no onChange handler",
      "An input whose value is read from a ref on submit",
      "An input whose value prop is driven by state and updated in onChange",
      "An input rendered inside a server component"
    ],
    "correctIndex": 2,
    "explanation": "A controlled input takes its current value from React state and updates that state through onChange. React then owns the value at all times.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What does the children prop provide?",
    "options": [
      "The JSX nested between a component opening and closing tags",
      "A list of all Hooks used by the component",
      "The component display name in DevTools",
      "A reference to the parent DOM node"
    ],
    "correctIndex": 0,
    "explanation": "children is a special prop containing the nested JSX passed by the parent. It lets components compose without explicitly naming every piece of content.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Which attribute is supported on a Fragment?",
    "options": [
      "className",
      "style",
      "id",
      "key"
    ],
    "correctIndex": 3,
    "explanation": "Fragments group children without producing a DOM node, so only key is meaningful, for example when rendering a list of fragments. DOM attributes must go on real elements inside.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What does React.Children.toArray do to the returned children?",
    "options": [
      "Sorts children alphabetically by text content",
      "Flattens and assigns stable prefixed keys to each child",
      "Converts every child into a plain string",
      "Removes all null children and keeps original keys unchanged"
    ],
    "correctIndex": 1,
    "explanation": "Children.toArray flattens nested arrays and assigns keys to each top-level child so they remain stable when children move. It also drops null and undefined entries.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Why do Hooks rely on call order?",
    "options": [
      "Because React stores hook state by the function name of the hook",
      "Because React stores hook state in a linked list keyed by position in the fiber",
      "Because JavaScript does not allow nested functions",
      "Because Hooks are only valid inside class render methods"
    ],
    "correctIndex": 1,
    "explanation": "React tracks hook state by the order in which Hooks are called during a render. Changing that order makes a later Hook read another Hook state slot, so call sites must be unconditional.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "How does React.memo decide to skip a re-render?",
    "options": [
      "It compares props with shallow equality",
      "It compares the rendered DOM with deep equality",
      "It only skips components that use no state",
      "It caches the component return value forever"
    ],
    "correctIndex": 0,
    "explanation": "React.memo wraps a component and bails out when the new props are shallowly equal to the previous ones. A custom comparison function can be supplied as the second argument.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "When do useContext consumers re-render?",
    "options": [
      "Whenever any component in the app re-renders",
      "Only when the Provider unmounts",
      "When the Provider value changes according to Object.is comparison",
      "Never, because context values are static"
    ],
    "correctIndex": 2,
    "explanation": "React re-renders consumers when the Provider value changes identity according to Object.is. Passing a freshly created object as value will therefore re-render them on every parent render.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Where should state live when two sibling components need the same value?",
    "options": [
      "In each sibling independently",
      "In their closest common parent",
      "In a module level ref outside React",
      "In a portal container"
    ],
    "correctIndex": 1,
    "explanation": "Lifting state up places shared state in the nearest common ancestor, which passes the value and an updater down as props. This keeps a single source of truth.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which state update is immutable?",
    "options": [
      "state.items.push(newItem); setState(state)",
      "setState({ ...state, items: state.items })",
      "setState({ ...state, items: [...state.items, newItem] })",
      "state.count++"
    ],
    "correctIndex": 2,
    "explanation": "An immutable update creates new copies of the objects or arrays being changed. React relies on new references to detect that a state update occurred.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does Suspense display while a child component suspends?",
    "options": [
      "A blank page until the promise resolves",
      "An error boundary fallback",
      "The previous committed UI with no indicator",
      "The fallback prop until the child can render"
    ],
    "correctIndex": 3,
    "explanation": "Suspense shows its fallback while a descendant reads a thenable that is not ready. Once the resource resolves, React renders the child content and hides the fallback.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What does React.lazy require from its dynamic import?",
    "options": [
      "A module with a named export called Component",
      "A module that exports a default component",
      "A module that exports a JSON object",
      "A module with no exports"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy takes a function returning a promise that resolves to a module with a default export. The exported value must be a React component.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which API is unavailable in a React Server Component?",
    "options": [
      "async await",
      "fetch",
      "useState",
      "JSX composition"
    ],
    "correctIndex": 2,
    "explanation": "Server Components run only on the server and cannot use interactive state or effects such as useState and useEffect. They can be async and can fetch data directly.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which React DOM server function produces an HTML string for the initial render?",
    "options": [
      "hydrateRoot",
      "createRoot",
      "flushSync",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString renders a React tree to an HTML string on the server. Effects do not run during server rendering, so browser-only APIs must not be used in render.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "What does hydrateRoot do?",
    "options": [
      "Attaches React event handlers to markup generated by the server",
      "Deletes all server markup and rebuilds the DOM from scratch",
      "Serializes the component tree into an HTML string",
      "Creates a portal into the document head"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot tells React to take over existing server HTML and attach event handlers and state. The client markup should match the server markup to avoid hydration mismatches.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Which feature does Vite provide for React development?",
    "options": [
      "Automatic error boundaries",
      "A virtual DOM replacement",
      "Built in GraphQL server",
      "Fast dev server with Hot Module Replacement and Fast Refresh"
    ],
    "correctIndex": 3,
    "explanation": "Vite serves modules natively during development and integrates React Fast Refresh so component edits appear without a full reload. Production builds are bundled with Rollup.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What can React Developer Tools inspect?",
    "options": [
      "Only CSS styles applied to DOM nodes",
      "The component tree, props, state, and hook values",
      "The final bundler output only",
      "Only console messages emitted by the app"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools shows the component hierarchy and lets you inspect props, state, and hooks for each selected component. The profiler also records render timings.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which utility ensures React updates are flushed before test assertions?",
    "options": [
      "ErrorBoundary",
      "act",
      "Suspense",
      "React.memo"
    ],
    "correctIndex": 1,
    "explanation": "The act helper wraps render and interaction code so React flushes state updates and effects before the test continues. It prevents warnings about updates outside act.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "How does startTransition differ from a normal state update?",
    "options": [
      "It marks the update as non-urgent so React may interrupt it",
      "It runs the update synchronously inside the event handler",
      "It stores the new state in a ref instead of state",
      "It only works in class components"
    ],
    "correctIndex": 0,
    "explanation": "startTransition wraps an update to mark it as non-urgent, allowing React to keep the interface responsive. Urgent updates such as typing can interrupt an in-progress transition.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What is a callback ref?",
    "options": [
      "A ref created with useRef that stores a DOM node",
      "A Hook that cancels pending effects",
      "An event handler attached to a portal",
      "A function passed as ref that React calls with the element on mount and null on unmount"
    ],
    "correctIndex": 3,
    "explanation": "A callback ref is a function React invokes with the DOM element when it is attached and with null when detached. It lets code run directly on mount and unmount of the node.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Which pair of props makes a text input controlled?",
    "options": [
      "defaultValue and onBlur",
      "value and onChange",
      "ref and onFocus",
      "children and onClick"
    ],
    "correctIndex": 1,
    "explanation": "A controlled input receives its current value through the value prop and reports changes through onChange. React state then becomes the single source of truth for the field.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What happens when an element at a given position changes type from div to span?",
    "options": [
      "The div is styled as a span and state is kept",
      "The element moves into a portal automatically",
      "React unmounts the old subtree and its state is lost",
      "React throws a reconciliation error"
    ],
    "correctIndex": 2,
    "explanation": "A different element type means the old fiber tree cannot be reused, so React tears down the previous subtree and builds a new one. Any state held inside is discarded.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "How many renders do two setState calls inside one React 18 event handler cause?",
    "options": [
      "One render with both updates applied",
      "Two separate renders",
      "Zero renders until the next event",
      "Ten renders"
    ],
    "correctIndex": 0,
    "explanation": "React 18 batches all state updates that happen in the same event, even across multiple components. They are processed together in a single render pass.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Why might a render function be called twice in development?",
    "options": [
      "Because StrictMode deliberately checks for impure rendering",
      "Because React caches props in production only",
      "Because every component is rendered twice to measure performance",
      "Because keys are missing from a list"
    ],
    "correctIndex": 0,
    "explanation": "StrictMode re-invokes render functions in development to expose side effects and non-deterministic output. This double invocation does not happen in production builds.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which lint plugin enforces the Rules of Hooks at build time?",
    "options": [
      "eslint-plugin-react-hooks",
      "eslint-plugin-jsx-a11y alone",
      "TypeScript compiler only",
      "Vite plugin-react-snapshot"
    ],
    "correctIndex": 0,
    "explanation": "eslint-plugin-react-hooks supplies the rules-of-hooks and exhaustive-deps checks. It catches conditional hook calls and missing effect dependencies during development.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Is useMemo a semantic guarantee that the cache is never dropped?",
    "options": [
      "Yes, React promises the value is computed exactly once",
      "Yes, but only inside StrictMode",
      "No, React may discard the cached value and recompute it",
      "No, because useMemo always recomputes on every render"
    ],
    "correctIndex": 2,
    "explanation": "React documents useMemo as a performance optimization, not a guarantee. React may choose to forget cached values, for example after memory pressure or offscreen work.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "When is useCallback most useful?",
    "options": [
      "When passing a stable callback to a memoized child that compares props",
      "When reading a value from the DOM",
      "When defining a component local constant",
      "When rendering Server Components"
    ],
    "correctIndex": 0,
    "explanation": "useCallback preserves a function reference across renders so a child wrapped in React.memo can skip re-rendering. Without that stable identity the child would see a new prop each time.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nStarting from 0, what text appears after two clicks?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Each click reads the current n and queues n + 1, so the displayed value advances from 0 to 1 and then to 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "function r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\nWhat number is shown after one click?",
    "options": [
      "5",
      "6",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "The reducer receives state 5 and the action inc, returning 6. React re-renders with that new state.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "function App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\nIf a stays 3 while label changes twice, how many times does the memo factory run across the three renders?",
    "options": [
      "Once",
      "Twice",
      "Three times",
      "Zero times"
    ],
    "correctIndex": 0,
    "explanation": "Only a is in the dependency list, so changing label does not invalidate the cached value. The factory runs once on the first render.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nAfter n changes from 0 to 1, which statement about cb is true?",
    "options": [
      "cb is the same reference and still returns 0",
      "cb is the same reference and returns 1",
      "cb is a new reference and returns 1",
      "cb becomes undefined"
    ],
    "correctIndex": 2,
    "explanation": "Because n is a dependency, the callback is recreated when n changes. The new closure captures the updated value 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\nWhat text does Child render?",
    "options": [
      "light",
      "dark",
      "undefined",
      "C"
    ],
    "correctIndex": 1,
    "explanation": "useContext reads the nearest matching Provider value, which is dark here. The createContext default is used only when no Provider matches.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "function useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\nWhat is shown after one click?",
    "options": [
      "0",
      "1",
      "2",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The custom Hook owns its own state slot. Calling inc increments n from 0 to 1, so the button shows 1.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "function Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nWhen two Fields render, which statement about the ids is true?",
    "options": [
      "Both ids are empty strings",
      "Both ids are identical to save DOM space",
      "Each Field gets a unique id that stays the same on client hydration",
      "ids change on every re-render"
    ],
    "correctIndex": 2,
    "explanation": "useId produces a distinct id per component instance and guarantees the same id on server and client. It is designed for accessibility attributes.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\nWhile the transition is pending, what can the button show?",
    "options": [
      "busy while the old list is still displayed",
      "The new length immediately and never busy",
      "An error because start cannot wrap setList",
      "Nothing, since transitions hide all UI"
    ],
    "correctIndex": 0,
    "explanation": "isPending becomes true while the non-urgent update is in progress, so the button can show busy. The committed list still holds the old value until the transition finishes.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "function App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\nWhat happens when ok flips from true to false?",
    "options": [
      "It renders none normally",
      "It renders 0 forever",
      "React ignores the prop change",
      "React reports a hook order error because fewer hooks are called"
    ],
    "correctIndex": 3,
    "explanation": "Calling a Hook conditionally changes the hook call order between renders. React detects the mismatch and throws an invalid hook order error.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "function App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nWhat is the console order on the initial mount?",
    "options": [
      "effect then render",
      "render then effect",
      "Only effect",
      "Only render"
    ],
    "correctIndex": 1,
    "explanation": "The component body runs during the render phase and logs first. Passive effects run after commit, so effect is logged second.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "useEffect"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "function App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nAfter setItems([\"X\", \"A\", \"B\"]), what happens to the li DOM nodes?",
    "options": [
      "All three li nodes are recreated",
      "No DOM node changes at all",
      "The first two li nodes are reused with new text and a third is created",
      "React throws a key error"
    ],
    "correctIndex": 2,
    "explanation": "Index keys 0 and 1 still exist, so React updates their text from A to X and B to A. A new li is inserted for the new key 2.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\nHow many renders does one click cause in React 18?",
    "options": [
      "One",
      "Two",
      "Three",
      "Zero"
    ],
    "correctIndex": 0,
    "explanation": "React 18 batches both updates from the same event into one render. The button ends up showing 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\nHow many renders result from the timeout in React 18?",
    "options": [
      "Zero",
      "One",
      "Two",
      "Four"
    ],
    "correctIndex": 1,
    "explanation": "Automatic batching also applies inside setTimeout callbacks. Both set calls are flushed in a single render, showing 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nWrapped in StrictMode, what does development log on initial mount?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode simulates an unmount and remount in development, so the effect setup runs, cleanup runs, and setup runs again.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nWhere is the p element placed and where do its click events bubble?",
    "options": [
      "Inside the root div and through the DOM tree only",
      "Inside document.body and outside the React tree",
      "Inside document.body but through the React component tree",
      "Nowhere until a portal root is created"
    ],
    "correctIndex": 2,
    "explanation": "The DOM node is appended to document.body, but event propagation follows the React component hierarchy, so ancestors of Modal still receive the click.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "class B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\nIf a child of B throws during render, what appears?",
    "options": [
      "The child output anyway",
      "fallback",
      "An uncaught error with no UI",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError sets state during the error render, so the boundary renders its fallback UI instead of the failed child subtree.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "function App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\nWhat does the div contain?",
    "options": [
      "The number 0",
      "Nothing",
      "The text hi",
      "An empty p element"
    ],
    "correctIndex": 0,
    "explanation": "The && expression evaluates to 0 because 0 is falsy, and React renders the numeric value 0 as text.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "function App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\nWhich console message does React emit?",
    "options": [
      "No message",
      "A warning about invalid HTML",
      "A warning that each child needs a unique key prop",
      "A warning about missing state"
    ],
    "correctIndex": 2,
    "explanation": "Mapped elements need a stable key prop. React warns in development that each child in a list should have a unique key.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "rendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "function App() {\n  return <><td>A</td><td>B</td></>;\n}\nWhat extra DOM element does this render?",
    "options": [
      "A div wrapper",
      "A span wrapper",
      "A fragment element",
      "None; only the two td elements are created"
    ],
    "correctIndex": 3,
    "explanation": "Fragments let you return multiple siblings without creating a host element, so only the two td nodes exist in the DOM.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nAfter the user types x, what is true?",
    "options": [
      "v stays empty because React ignores typing",
      "v becomes x and the input displays x",
      "The input displays x but v stays empty",
      "React throws because value must be a number"
    ],
    "correctIndex": 1,
    "explanation": "onChange copies the typed value into state, and the next render passes that value back through the value prop, keeping input and state in sync.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "function App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\nWhat happens on submit?",
    "options": [
      "The page navigates and logs go",
      "The page reloads without logging",
      "No default navigation occurs and go is logged",
      "The button is disabled"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault cancels the browser form submission, and the handler still runs its own code, logging go.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "function Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\nWhat does this render and what does not change?",
    "options": [
      "Renders 5 and mutates the parent prop to 5",
      "Renders 1 and throws an error",
      "Renders 5 in this render while the parent prop stays 1",
      "Renders nothing"
    ],
    "correctIndex": 2,
    "explanation": "Reassigning the local parameter changes what this render outputs, but props are values passed from the parent and the parent prop remains 1.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nWhat number appears after one click?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Both calls use the same captured value n = 0, so each queues 1. The final state is 1, not 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nWhat number appears after one click?",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Functional updaters receive the latest queued state, so the two increments compose into 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nWhen does the effect body run?",
    "options": [
      "Before every render",
      "Only on unmount",
      "After the commit when n changed",
      "Never because the dependency is a number"
    ],
    "correctIndex": 2,
    "explanation": "The effect runs after the first commit and again after any commit where n differs from the previous render. It writes the latest n into the document title.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nAfter two clicks what is logged and displayed?",
    "options": [
      "Logs 1 then 2 and the button still shows 0",
      "Logs 1 then 2 and the button shows 2",
      "Logs nothing and shows 0",
      "Throws because refs cannot be changed"
    ],
    "correctIndex": 0,
    "explanation": "Ref mutations do not schedule a render, so the logs advance while the button keeps displaying the value captured at the last render.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "function App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\nAfter one click, what is true about the state?",
    "options": [
      "The same object was mutated and renders are skipped",
      "The state becomes undefined",
      "A new object is stored and the button shows 2",
      "React throws because objects cannot be state"
    ],
    "correctIndex": 2,
    "explanation": "The spread creates a fresh object, which React sees as a new state value. The component re-renders and shows 2.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nAfter toggling flag, is child logged again?",
    "options": [
      "Yes, because every parent render re-renders children",
      "Yes, because memo only works in class components",
      "No, because the fragment remounts the child",
      "No, because the n prop is shallowly equal"
    ],
    "correctIndex": 3,
    "explanation": "React.memo compares the new props shallowly with the old ones. Since n is still 1, the child render is skipped and no log appears.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nWhat happens to consumers of C on the state update?",
    "options": [
      "They never re-render",
      "They re-render because value is a new object each render",
      "They re-render only if n is used inside them",
      "They throw a context error"
    ],
    "correctIndex": 1,
    "explanation": "A new object literal is created on every render, so the Provider value changes by Object.is. React re-renders all consumers of that context.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\nWhile the Panel module is still loading, what is shown?",
    "options": [
      "Nothing",
      "An error boundary fallback",
      "load",
      "The cached previous Panel"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy suspends until the dynamic import resolves, and the nearest Suspense boundary displays its fallback, which is the text load.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nIf Panel.js exports only export function Panel(), what happens when Lazy renders?",
    "options": [
      "It works because lazy accepts named exports",
      "React treats it as a server component",
      "React automatically wraps named exports",
      "An error occurs because a default export is required"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy resolves the module and reads its default export. A module with only a named export does not satisfy that contract.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nIf server HTML and client markup differ in text content, what does React do in development?",
    "options": [
      "It silently replaces the whole document",
      "It reports a hydration mismatch warning and may repair the text",
      "It throws a syntax error at build time",
      "It skips all event handlers"
    ],
    "correctIndex": 1,
    "explanation": "A hydration mismatch produces a development warning and React may patch the affected text content. Matching markup avoids the warning.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "import { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\nWhich statement about this call is true?",
    "options": [
      "useEffect callbacks run after renderToString",
      "The result is an HTML string and effects do not run",
      "The result is a React element tree",
      "The result includes event handlers as inline JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "renderToString produces an HTML string on the server. Effects are client-only and never run during this call.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "async function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\nWhich statement about Page as a Server Component is true?",
    "options": [
      "It must be wrapped in Suspense to use fetch",
      "It cannot return JSX",
      "It must call useState to read data",
      "It can await data on the server and cannot use useState"
    ],
    "correctIndex": 3,
    "explanation": "Server Components may be async and await data directly on the server, but they cannot use interactive Hooks such as useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "act(() => {\n  root.render(<App />);\n});\nWhat is the main purpose of wrapping the render in act in tests?",
    "options": [
      "To disable StrictMode",
      "To flush React updates before assertions",
      "To create a portal root",
      "To memoize the component"
    ],
    "correctIndex": 1,
    "explanation": "act ensures all scheduled React work, including effects, is flushed before the test continues. Assertions then observe the committed UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nHow is the setPage(2) update treated?",
    "options": [
      "It is discarded",
      "It runs synchronously before the click handler returns",
      "It is converted into a ref write",
      "It is non-urgent and may be interrupted by newer input"
    ],
    "correctIndex": 3,
    "explanation": "startTransition marks the state update as non-urgent, so React can interrupt it if a more urgent update arrives.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "function App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\nWhat is the problem with this code?",
    "options": [
      "Buttons cannot have function props",
      "useFetch is called outside a component or custom Hook call path, so React reports an invalid hook call",
      "setD is never used so it is a syntax error",
      "React treats useFetch as a server component"
    ],
    "correctIndex": 1,
    "explanation": "An event handler is not a render path for a component or custom Hook. Calling useState from there violates the Rules of Hooks.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "function App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\nWhat is wrong here?",
    "options": [
      "useId always returns the same string",
      "React rejects li elements inside ul",
      "A Hook is called in a loop and useId is not meant for list keys",
      "map requires a numeric key"
    ],
    "correctIndex": 2,
    "explanation": "Hooks cannot be called inside a loop, and useId is intended for accessibility ids rather than list keys. Keys should come from stable item data.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks-rules"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nWhy is this input pattern discouraged?",
    "options": [
      "Transitions cannot call setState at all",
      "Controlled inputs need urgent updates, so a transition can make typing feel laggy",
      "useTransition cannot be used with strings",
      "The input will be read-only"
    ],
    "correctIndex": 1,
    "explanation": "Typing should update state urgently so the field responds immediately. Wrapping that update in a transition can delay the displayed value.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "controlled-components"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nWhat does the button show after the click?",
    "options": [
      "1",
      "An error",
      "0 because the callback keeps the initial n",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "An empty dependency array keeps the first callback, whose closure captured n = 0. Later renders still display 0.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nHow often does the factory run across repeated renders?",
    "options": [
      "Once only",
      "Never",
      "Every other render",
      "On every render because the dependency object is new each time"
    ],
    "correctIndex": 3,
    "explanation": "The dependency array contains a fresh object literal every render, which is never Object.is equal to the previous one, so useMemo recomputes.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "immutable-updates"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "function App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\nWhat is the initial rendered value?",
    "options": [
      "0",
      "42",
      "null",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "useReducer calls the third argument as a lazy initializer on mount, so the initial state is 42 rather than the second argument 0.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "const C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nWhat does Child render?",
    "options": [
      "x",
      "null",
      "undefined",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "With no matching Provider, useContext returns the default value passed to createContext, which is x.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "function Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nClicking go, does parent log?",
    "options": [
      "No, because the button DOM node is outside the div",
      "No, because portals stop events",
      "Yes, because events bubble through the React tree",
      "Only in production"
    ],
    "correctIndex": 2,
    "explanation": "Portal children stay in the React tree under the div, so the click bubbles to the div handler even though the DOM node lives in document.body.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nWrapped in an error boundary, what happens on click?",
    "options": [
      "The boundary renders its fallback",
      "React logs a warning and continues",
      "The click is ignored",
      "The error is not caught by the boundary"
    ],
    "correctIndex": 3,
    "explanation": "Error boundaries do not catch errors thrown in event handlers. Such errors must be handled locally with try and catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "function App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\nIn development StrictMode, how many times is init logged on mount?",
    "options": [
      "Zero",
      "Two",
      "One",
      "Four"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode double invokes state initializers during development to reveal impurity, so the initializer logs twice while only one state value is kept.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useState"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\nHow many renders does the promise callback cause in React 18?",
    "options": [
      "One",
      "Two",
      "Three",
      "Zero"
    ],
    "correctIndex": 0,
    "explanation": "Automatic batching covers promise callbacks too, so both updates are applied in a single render showing 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "function App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\nWhen flag changes from true to false, what happens to Counter state?",
    "options": [
      "It is preserved in the span",
      "It moves to a portal",
      "It is discarded because the element type changed",
      "It becomes a ref"
    ],
    "correctIndex": 2,
    "explanation": "Switching from Counter to span changes the element type at that position, so React unmounts the Counter subtree and destroys its state.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "function Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\nWhat is logged during the render phase?",
    "options": [
      "child then parent",
      "Only parent",
      "Only child",
      "parent then child"
    ],
    "correctIndex": 3,
    "explanation": "React renders the parent first, which then renders its child, so the logs appear as parent followed by child before commit.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "function App() {\n  return <SlowList />;\n}\nIf SlowList renders inside a startTransition, what can React do during that render?",
    "options": [
      "Cancel all future renders permanently",
      "Pause and resume work on fibers while keeping the current UI visible",
      "Mutate the DOM before finishing the render",
      "Skip rendering SlowList entirely"
    ],
    "correctIndex": 1,
    "explanation": "Concurrent rendering works on fibers, allowing React to pause a non-urgent render and resume later without showing a partially updated interface.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What does Suspense render while a child suspends during its initial render?",
    "options": [
      "An error boundary fallback",
      "The previous committed UI with no indicator",
      "The fallback prop",
      "Nothing until the promise rejects"
    ],
    "correctIndex": 2,
    "explanation": "During an initial render, Suspense displays its fallback while a descendant is not ready. Once the awaited resource resolves, React renders the child content instead.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "What must the promise passed to React.lazy resolve to?",
    "options": [
      "A module with a named export called Component",
      "A module with a default export that is a React component",
      "A JSON object containing rendered HTML",
      "A module with no exports"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy calls the loader and uses the module default export as the component. A named export alone does not satisfy that contract.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Why can passing a fresh object literal as a Provider value cause extra re-renders?",
    "options": [
      "Context values are always deeply compared and copied",
      "Providers cannot accept object values",
      "Object values are converted into refs",
      "The new object identity differs by Object.is, so consumers see a changed value"
    ],
    "correctIndex": 3,
    "explanation": "React compares context values with Object.is. A new object literal on every parent render is a new value, so consumers re-render even if the fields are identical.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What does useContext return when no matching Provider exists above the component?",
    "options": [
      "The default value passed to createContext",
      "null in every case",
      "The value from the nearest Provider of any context",
      "An empty object"
    ],
    "correctIndex": 0,
    "explanation": "useContext falls back to the default supplied to createContext when no Provider matches. If no default was given, the result is undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What happens when ref.current is assigned during a React event handler?",
    "options": [
      "React immediately re-renders the component",
      "React clears all state in the component",
      "The value changes without scheduling a render by itself",
      "React throws because refs are read only"
    ],
    "correctIndex": 2,
    "explanation": "Refs are mutable containers that sit outside the render data flow. Writing ref.current does not notify React, so a separate state update is needed to change the UI.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What is a callback ref in React?",
    "options": [
      "A ref that stores a function but is never attached to DOM",
      "A function passed as ref that React calls with the node on attach and null on detach",
      "An event handler attached through a portal",
      "A Hook that cancels pending effects"
    ],
    "correctIndex": 1,
    "explanation": "A callback ref lets React invoke a function when a DOM node is attached and detached. It is useful when code must run directly at those points in the lifecycle.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Where should state be placed when two sibling components need the same value?",
    "options": [
      "Separately inside each sibling",
      "Inside a portal container",
      "In a module level variable",
      "In their closest common parent"
    ],
    "correctIndex": 3,
    "explanation": "Lifting state up means storing shared state in the nearest common ancestor. The parent passes the value and updater down as props, creating a single source of truth.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Which combination makes a text input controlled?",
    "options": [
      "A value prop driven by state and an onChange handler that updates it",
      "A defaultValue prop with no handler",
      "A ref used to read the input on submit",
      "A readOnly attribute and no state"
    ],
    "correctIndex": 0,
    "explanation": "A controlled input receives its current value from React state and reports changes through onChange. React then owns the field value during every render.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Which array state update follows immutable update rules?",
    "options": [
      "items.push(next); setItems(items)",
      "items[0] = next; setItems(items)",
      "setItems([...items, next])",
      "delete items[0]; setItems(items)"
    ],
    "correctIndex": 2,
    "explanation": "An immutable update creates a new array instead of mutating the existing one. React sees the new reference and schedules a re-render.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "How does React.memo decide whether a wrapped component may skip rendering?",
    "options": [
      "It compares the rendered DOM with deep equality",
      "It compares props with shallow equality by default",
      "It stores the component output forever",
      "It only works for components without props"
    ],
    "correctIndex": 1,
    "explanation": "React.memo bails out when the new props are shallowly equal to the previous props. A custom comparison function may be supplied as the second argument.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Is useMemo a semantic guarantee that React will never discard a cached value?",
    "options": [
      "Yes, React guarantees exactly one factory call per mount",
      "Yes, but only when StrictMode is present",
      "No, because it recomputes on every render",
      "No, React may discard the cache and recompute the value"
    ],
    "correctIndex": 3,
    "explanation": "React documents useMemo as a performance optimization rather than a guarantee. React may forget cached values, so code must remain correct if the factory runs again.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "memoization",
      "useMemo"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Which API is unavailable in a React Server Component?",
    "options": [
      "useState",
      "async and await",
      "fetch",
      "JSX composition"
    ],
    "correctIndex": 0,
    "explanation": "Server Components run only on the server and cannot use interactive state or effects. They can be async, fetch data directly, and compose JSX.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Which statement about data loading in Server Components is accurate?",
    "options": [
      "They must load data in useEffect",
      "They cannot return JSX from an async function",
      "They may await data on the server before returning JSX",
      "They must wrap every fetch in a client component"
    ],
    "correctIndex": 2,
    "explanation": "Server Components may be async functions and can await data on the server. The resulting JSX is sent to the client with the server component payload.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does renderToString from react-dom/server return?",
    "options": [
      "A React element tree",
      "An HTML string for the initial render",
      "A browser root object",
      "A stream that must be piped manually"
    ],
    "correctIndex": 1,
    "explanation": "renderToString renders a tree to an HTML string on the server. Effects do not run during server rendering.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What is the purpose of hydrateRoot?",
    "options": [
      "It deletes all server markup and rebuilds the DOM from scratch",
      "It serializes components into HTML",
      "It creates a React root that renders into a new empty container",
      "It attaches React to existing server-rendered HTML and makes it interactive"
    ],
    "correctIndex": 3,
    "explanation": "hydrateRoot tells React to take over existing markup and attach event handlers and state. Client output should match the server output to avoid mismatches.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What usually happens when client markup differs from server HTML during hydration?",
    "options": [
      "React reports a hydration mismatch in development and may repair affected content",
      "React silently skips all future renders",
      "React converts the tree into a Server Component",
      "The browser blocks the script before React runs"
    ],
    "correctIndex": 0,
    "explanation": "Hydration mismatches are reported in development. React may patch some differences, but matching markup is the correct way to avoid inconsistent UI.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which development feature does Vite provide for React projects?",
    "options": [
      "A built in graph database",
      "Automatic error boundaries for every component",
      "A fast dev server with Hot Module Replacement and React Fast Refresh",
      "A replacement for the React reconciler"
    ],
    "correctIndex": 2,
    "explanation": "Vite serves modules quickly during development and supports React Fast Refresh through HMR. Component edits can appear without a full page reload.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What can React Developer Tools inspect?",
    "options": [
      "Only CSS rules applied to DOM nodes",
      "The component tree, props, state, and hook values",
      "Only final production bundle output",
      "Only console messages emitted by React"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools shows the component hierarchy and lets you inspect props, state, and hooks. Its profiler records render timings for performance work.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Why is the act helper used in React tests?",
    "options": [
      "It disables StrictMode for the test file",
      "It memoizes every component in the tree",
      "It creates a portal root for assertions",
      "It flushes React updates and effects before assertions run"
    ],
    "correctIndex": 3,
    "explanation": "act wraps render and interaction code so React can flush pending work before a test continues. This prevents assertions from observing half-applied updates.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "How does startTransition affect a state update?",
    "options": [
      "It marks the update as non-urgent so React may interrupt it",
      "It makes the update synchronous and blocking",
      "It stores the new state in a ref instead of state",
      "It only works in class components"
    ],
    "correctIndex": 0,
    "explanation": "startTransition marks updates as non-urgent so React can keep input responsive. Urgent updates can interrupt an in-progress transition.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does the isPending value from useTransition indicate?",
    "options": [
      "Whether an error boundary has caught an error",
      "Whether the component is currently mounted",
      "Whether a transition is still waiting to finish",
      "Whether a ref has been attached to a DOM node"
    ],
    "correctIndex": 2,
    "explanation": "isPending is true while the non-urgent transition has not committed. Interfaces often use it to show a busy indicator while keeping the previous UI visible.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does StrictMode do in development to help find impure components?",
    "options": [
      "It permanently disables all effects",
      "It double invokes renders, initializers, and effect setup and cleanup",
      "It converts every component into a memoized component",
      "It adds keys to every mapped element"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode intentionally re-runs several development-only checks to expose side effects and missing cleanup. These extra invocations do not happen in production.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which set of updates is automatically batched by React 18?",
    "options": [
      "Only updates inside React event handlers",
      "Only updates performed during the commit phase",
      "Only updates that use functional state updaters",
      "Updates in promises, timeouts, native handlers, and React events"
    ],
    "correctIndex": 3,
    "explanation": "React 18 batches updates from many asynchronous contexts, not just React events. Updates in the same tick are processed together in one render.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Why is an array index a risky key when list items can be reordered?",
    "options": [
      "Because the key follows the position, so state may stick to the wrong item",
      "Because React rejects numeric keys",
      "Because index keys are only valid in server components",
      "Because keys must always be strings"
    ],
    "correctIndex": 0,
    "explanation": "Keys identify items across renders. An index key points at a new item after reordering, so React can preserve state that belongs to a different entry.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "When does React preserve component state during reconciliation?",
    "options": [
      "Whenever the parent component re-renders",
      "Only when the component has no props",
      "When the element at the same position has the same type and key",
      "Only when the element uses a fragment"
    ],
    "correctIndex": 2,
    "explanation": "React matches children by position, type, and key. Matching elements reuse the existing fiber and state, while type or key changes unmount the old subtree.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Which errors can a class error boundary catch?",
    "options": [
      "Errors thrown in event handlers",
      "Errors thrown while rendering descendant components",
      "Errors thrown in asynchronous callbacks",
      "Errors thrown by the boundary itself"
    ],
    "correctIndex": 1,
    "explanation": "Error boundaries catch errors in the render, lifecycle, and constructors of descendants. They do not catch event handler or asynchronous errors.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "How should an error thrown inside a click handler be handled?",
    "options": [
      "By wrapping the button in Suspense",
      "By adding a key to the button",
      "By moving the handler into a Server Component",
      "With local try and catch, because error boundaries do not catch event handler errors"
    ],
    "correctIndex": 3,
    "explanation": "React error boundaries do not catch errors from event handlers. Handler code should handle expected failures locally with try and catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What extra DOM element does a Fragment create?",
    "options": [
      "None; it groups children without a host node",
      "A div wrapper",
      "A span wrapper",
      "A custom fragment element"
    ],
    "correctIndex": 0,
    "explanation": "Fragments let a component return multiple siblings without adding a DOM wrapper. The key prop is the only meaningful prop on a Fragment.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What does the children prop contain?",
    "options": [
      "A list of all Hooks used by the component",
      "A reference to the parent DOM node",
      "The JSX nested between the opening and closing tags of the component",
      "The component display name shown in DevTools"
    ],
    "correctIndex": 2,
    "explanation": "children is the special prop receiving nested JSX from the parent. It enables composition without naming every piece of content explicitly.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Why must a custom component name start with an uppercase letter in JSX?",
    "options": [
      "Uppercase names are required for Hooks to work",
      "Lowercase tags are treated as intrinsic host elements",
      "JavaScript forbids lowercase function names",
      "React only supports uppercase CSS class names"
    ],
    "correctIndex": 1,
    "explanation": "JSX treats lowercase tags as host elements such as div. Capitalized tags are resolved as component bindings in scope.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Why use a functional updater such as setCount(c => c + 1)?",
    "options": [
      "It is required for every useState call",
      "It skips all re-renders",
      "It converts state into a ref",
      "It receives the latest queued state instead of a stale captured value"
    ],
    "correctIndex": 3,
    "explanation": "Functional updaters receive the most recent queued state value. They are important when multiple updates are batched from the same event or async callback.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "When does a useEffect cleanup function run?",
    "options": [
      "Before the effect runs again after dependencies change and on unmount",
      "Immediately after the effect body on the same commit",
      "During the render phase before commit",
      "Only when the browser tab is closed"
    ],
    "correctIndex": 0,
    "explanation": "Cleanup runs before React re-runs an effect with changed dependencies and once on unmount. It lets subscriptions, timers, and listeners be released.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which Hook call site follows the Rules of Hooks?",
    "options": [
      "Inside a loop over props",
      "Inside an event handler",
      "At the top level of a function component or custom Hook",
      "Inside a nested if block"
    ],
    "correctIndex": 2,
    "explanation": "Hooks must be called unconditionally at the top level so the call order is stable. Loops, conditions, and nested functions can change that order.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What do custom Hooks share between components?",
    "options": [
      "State automatically, because each call reads the same value",
      "Reusable stateful logic, while each call gets isolated state",
      "DOM nodes through a single shared ref",
      "The entire component tree"
    ],
    "correctIndex": 1,
    "explanation": "Custom Hooks are functions that may call other Hooks to reuse logic. Each component instance that calls the Hook gets its own state and refs.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What is useId intended for?",
    "options": [
      "Generating stable keys for list items",
      "Creating unique accessibility ids that match between server and client",
      "Tracking dispatched actions in useReducer",
      "Replacing the key prop on fragments"
    ],
    "correctIndex": 1,
    "explanation": "useId generates ids that are stable across hydration, which is useful for accessibility attributes. List keys should come from stable data instead.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "How do events from portal children propagate?",
    "options": [
      "Through the React component tree even if the DOM node is elsewhere",
      "Only through the DOM tree containing the portal node",
      "They are always stopped by the portal",
      "They are delivered to the root document only"
    ],
    "correctIndex": 0,
    "explanation": "createPortal changes the DOM destination but keeps the child in the same React tree. Event bubbling and context therefore follow the React hierarchy.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which statement describes a React component as a pure function of inputs?",
    "options": [
      "It should write directly to the DOM during render",
      "It should mutate props when parent values are wrong",
      "For the same props and state, it should return the same element description",
      "It should create a new root on every render"
    ],
    "correctIndex": 2,
    "explanation": "React components should be pure with respect to props and state. Side effects belong in handlers or effects, not in the render body.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Which JSX child value produces no visible output?",
    "options": [
      "The number 0",
      "null",
      "A non-empty string",
      "A React element"
    ],
    "correctIndex": 1,
    "explanation": "React ignores null, undefined, and booleans as children. The number 0 is rendered as text, so comparisons often need an explicit condition.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What does preventDefault do in a React form submit handler?",
    "options": [
      "It stops the event from reaching parent components",
      "It disables all inputs in the form",
      "It unmounts the form",
      "It prevents the browser default submission or navigation"
    ],
    "correctIndex": 3,
    "explanation": "preventDefault cancels the browser default action, such as a full page navigation on submit. stopPropagation is the API for stopping React event bubbling.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What is a Fiber in React rendering internals?",
    "options": [
      "A unit of work representing a component instance with links to related fibers",
      "A DOM node inserted by createPortal",
      "A CSS layout primitive",
      "A special Hook used to cancel transitions"
    ],
    "correctIndex": 0,
    "explanation": "Fibers are the nodes React uses to represent work and component instances. Their links let React pause, resume, and reconcile parts of the tree.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "rendering"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Which property must a reducer passed to useReducer satisfy?",
    "options": [
      "It must always return a promise",
      "It must mutate state in place for performance",
      "It must be pure and return the next state from state and action",
      "It must call dispatch exactly once"
    ],
    "correctIndex": 2,
    "explanation": "A reducer is a pure function of the current state and dispatched action. React calls it during render to compute the next state.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What does useCallback cache between renders?",
    "options": [
      "The rendered DOM for a component",
      "The function identity when dependencies are unchanged",
      "The state object passed to a reducer",
      "The result of every function call"
    ],
    "correctIndex": 1,
    "explanation": "useCallback returns the same function reference while dependencies are unchanged. It is useful when a stable callback prop helps a memoized child skip work.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "When do consumers of a context normally re-render?",
    "options": [
      "Whenever any component anywhere in the app re-renders",
      "Only when the Provider unmounts",
      "Never, because context values are static",
      "When the Provider value changes according to Object.is"
    ],
    "correctIndex": 3,
    "explanation": "React re-renders consumers when the Provider value changes identity by Object.is. Stable values or memoized objects help avoid unnecessary updates.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Which statement best describes lifting state up?",
    "options": [
      "Moving shared state to a common ancestor and passing it down as props",
      "Moving all state into a single global ref",
      "Replacing state with context in every component",
      "Rendering two copies of state and synchronizing them with effects"
    ],
    "correctIndex": 0,
    "explanation": "Lifting state up creates one authoritative copy of shared state in a parent. Children receive the value and callbacks through props.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which input is uncontrolled?",
    "options": [
      "An input whose value comes from state and changes through onChange",
      "An input whose checked value comes from state",
      "An input with defaultValue that is read from a ref on submit",
      "An input with a value prop and no onChange handler"
    ],
    "correctIndex": 2,
    "explanation": "An uncontrolled input stores its value in the DOM and can be read with a ref. defaultValue supplies the initial DOM value without making React own each keystroke.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which object state update preserves untouched fields with immutable syntax?",
    "options": [
      "state.user.name = next; setState(state)",
      "setState({ ...state, user: { ...state.user, name: next } })",
      "Object.assign(state.user, { name: next }); setState(state)",
      "setState(state.user)"
    ],
    "correctIndex": 1,
    "explanation": "Each changed object level should be copied. The update creates a new top level object and a new nested user object while leaving other fields intact.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What arguments does a custom comparison function for React.memo receive?",
    "options": [
      "The previous and next DOM nodes",
      "The previous and next context values",
      "The previous and next element types",
      "The previous and next props objects"
    ],
    "correctIndex": 3,
    "explanation": "A React.memo comparator receives old props and new props and returns true when they are equivalent. Returning true lets React skip rendering that component.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Why do effects not run during renderToString?",
    "options": [
      "Effects are client-only and require a committed browser environment",
      "Effects are converted into static HTML comments",
      "Effects run only in class components",
      "Effects are skipped only when the component has no props"
    ],
    "correctIndex": 0,
    "explanation": "Server rendering produces markup without committing to a browser DOM. Effects are deliberately client-only, so server output must not depend on them.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Which testing warning usually means a React update happened outside act?",
    "options": [
      "A warning about missing list keys",
      "A warning about deprecated lifecycle methods",
      "An update not wrapped in act warning",
      "A warning about invalid CSS properties"
    ],
    "correctIndex": 2,
    "explanation": "React warns when an update occurs outside act in a test environment. Wrapping renders and interactions in act lets React flush work before assertions.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which statement about key stability is most accurate?",
    "options": [
      "Keys only matter for Server Components",
      "Keys should be stable, unique among siblings, and derived from data identity",
      "Keys must be regenerated on every render",
      "Keys must always be random strings"
    ],
    "correctIndex": 1,
    "explanation": "Keys tell React which item is which across renders. Stable data based ids among siblings let React reconcile and preserve state correctly.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nWhile the module is pending, what text is shown?",
    "options": [
      "Nothing",
      "An error boundary fallback",
      "loading",
      "The previous Panel output"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy suspends until the dynamic import resolves. The nearest Suspense boundary shows its fallback, which is the text loading.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Widget\"));\nIf Widget.js has only export function Widget() {}, what happens when Lazy renders?",
    "options": [
      "It works because lazy accepts named exports",
      "React wraps the named export automatically",
      "React treats the module as a Server Component",
      "An error occurs because a default component export is required"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy reads the default export from the resolved module. A module with only a named export does not meet that requirement.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nWhat happens to consumers when the button is clicked?",
    "options": [
      "They never re-render",
      "They re-render because the Provider value object is new",
      "They re-render only if they use n directly",
      "They throw a context error"
    ],
    "correctIndex": 1,
    "explanation": "The object literal creates a fresh Provider value on each render. Its identity changes by Object.is, so React re-renders consumers of C.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "const C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nWhat text renders?",
    "options": [
      "guest",
      "null",
      "undefined",
      "C"
    ],
    "correctIndex": 0,
    "explanation": "No Provider matches in this tree, so useContext returns the default value given to createContext. That default is guest.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nAfter two clicks, what is logged and shown?",
    "options": [
      "Logs 1 then 2 and the button still shows 0",
      "Logs 1 then 2 and the button shows 2",
      "Logs nothing and the button shows 0",
      "An error because refs cannot change"
    ],
    "correctIndex": 0,
    "explanation": "Ref mutation does not schedule a render. The console sees updated values, while the button keeps displaying the value captured at the last render.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "function App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\nWhat does the initial mount log?",
    "options": [
      "Nothing",
      "attached",
      "detached",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "React calls a callback ref with the DOM node when it is attached. It calls the function with null when the node is detached.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "function Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\nAfter one click, what is shown?",
    "options": [
      "Button 1 and total 1",
      "Button 1 and total 2",
      "Button 2 and total 2",
      "Button 2 and total 1"
    ],
    "correctIndex": 2,
    "explanation": "The state lives in Parent and is passed down as props. The click updates that shared state, so both the button label and total label become 2.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nAfter the user types z, what is true?",
    "options": [
      "v stays empty and the input stays empty",
      "v becomes z and the input displays z",
      "The input displays z while v stays empty",
      "React throws because value must be a number"
    ],
    "correctIndex": 1,
    "explanation": "onChange writes the typed text into state. The next render passes that state back as the value prop, keeping field and state synchronized.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "function App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\nAfter one click, what text appears?",
    "options": [
      "A",
      "Nothing",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The handler copies both the top level object and the nested user object. React sees a new state value and renders the updated name B.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nAfter toggling flag, is child logged again?",
    "options": [
      "Yes, because every parent render re-renders children",
      "Yes, because memo only works in class components",
      "No, because the fragment remounts the child",
      "No, because the n prop is shallowly equal"
    ],
    "correctIndex": 3,
    "explanation": "React.memo compares the new props with the previous ones. Since n is still 1, React skips the child render and no log appears.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nHow often does the factory run across repeated renders?",
    "options": [
      "Once only",
      "Never",
      "Every other render",
      "On every render because the dependency object is new each time"
    ],
    "correctIndex": 3,
    "explanation": "The dependency array contains a fresh object literal on every render. It is never Object.is equal to the previous object, so useMemo recomputes.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\nDuring the pending update, what can the button show?",
    "options": [
      "wait while the old committed state is still displayed",
      "The new value immediately and never wait",
      "An error because start cannot wrap setN",
      "Nothing because transitions hide all UI"
    ],
    "correctIndex": 0,
    "explanation": "isPending becomes true while the transition has not committed. The button can show wait while the previously committed UI remains available.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nWhy is this input pattern discouraged?",
    "options": [
      "Transitions cannot call setState at all",
      "Typing should update urgently so the displayed value does not lag",
      "useTransition cannot be used with strings",
      "The input becomes read only"
    ],
    "correctIndex": 1,
    "explanation": "The field value should update urgently in response to typing. Wrapping that update in a transition can delay the displayed text and feel laggy.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "import { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\nWhat is true?",
    "options": [
      "The effect runs after renderToString",
      "html is an HTML string and the effect never runs",
      "html is a React element tree",
      "The event handlers are included as inline JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "renderToString produces HTML on the server. Effects are client-only and do not run during this call.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "function App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\nWhat can happen in development?",
    "options": [
      "React skips all client event handlers",
      "React converts the page into a Server Component",
      "A hydration mismatch is reported because client and server text differ",
      "React guarantees a silent match"
    ],
    "correctIndex": 2,
    "explanation": "Math.random produces different values during server and client rendering. The text mismatch is reported during hydration in development.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "async function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\nWhich statement is true for Page as a Server Component?",
    "options": [
      "It must load data in useEffect",
      "It cannot use await before returning JSX",
      "It must call useState before fetching",
      "It may await data on the server and cannot use useState"
    ],
    "correctIndex": 3,
    "explanation": "Server Components can be async and await server data directly. They cannot use interactive Hooks such as useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nWhat does the directive enable?",
    "options": [
      "It marks this module as a Client Component boundary that can use state and handlers",
      "It forces the component to render only on the server",
      "It disables all event handlers in the component",
      "It turns useState into a ref"
    ],
    "correctIndex": 0,
    "explanation": "The use client directive marks the module for the client bundle. That allows interactive state and event handlers inside this component.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "state"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "import { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\nWhat does this API provide?",
    "options": [
      "A client root that hydrates existing markup",
      "A streaming server render that can send HTML progressively",
      "A memoized component factory",
      "A portal into the server response"
    ],
    "correctIndex": 1,
    "explanation": "renderToPipeableStream streams server-rendered HTML to a Node response. It allows content to be flushed progressively instead of waiting for one string.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nIn React DevTools Profiler, what can be observed after clicking the button?",
    "options": [
      "The source map of the build only",
      "Only network requests made by the app",
      "A recorded commit with render timing for the component tree",
      "The final bundle size of the app"
    ],
    "correctIndex": 2,
    "explanation": "The Profiler records commits and render durations. After the click, you can inspect the commit caused by the state update.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "act(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\nWhy is act used before the assertion?",
    "options": [
      "To disable hydration warnings",
      "To flush React rendering and effects before the assertion",
      "To memoize the App component",
      "To create a portal root"
    ],
    "correctIndex": 1,
    "explanation": "act flushes scheduled React work, including effects, before the test continues. The assertion then observes the committed UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "function App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\nIf Child suspends, which fallback is nearest?",
    "options": [
      "outer",
      "inner",
      "Both at the same time",
      "Neither until an error occurs"
    ],
    "correctIndex": 1,
    "explanation": "Suspense uses the closest boundary above the suspending component. The inner boundary is nearest, so it shows inner.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\nWhat triggers the dynamic import above?",
    "options": [
      "Module evaluation when Lazy is defined",
      "The build step only",
      "A server request before React starts",
      "The first render that needs Lazy"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy does not call the loader until the lazy component is first rendered. The import starts at that point and the component suspends while pending.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "function App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\nWhat happens on click?",
    "options": [
      "Nothing because refs cannot hold DOM nodes",
      "The input receives focus through the DOM node stored in the ref",
      "The component unmounts",
      "React throws because focus is not a DOM method"
    ],
    "correctIndex": 1,
    "explanation": "React assigns the input DOM node to inputRef.current when it mounts. The click handler calls focus on that node.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "function App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\nIf show changes from true to false, what is logged during commit?",
    "options": [
      "Nothing",
      "off",
      "on",
      "on then off"
    ],
    "correctIndex": 1,
    "explanation": "React calls the callback ref with the node on mount, then with null when the element is removed. The detach logs off.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "function App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\nAfter typing a into the input, what does Mirror receive?",
    "options": [
      "An empty string",
      "a",
      "An event object",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The parent owns text state and passes it to both children. The input change updates that state, so Mirror receives the string a.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "function App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\nAfter the user checks the box, what is true?",
    "options": [
      "on stays false because checked is fixed",
      "The DOM changes but React state is unchanged",
      "on becomes true and the checkbox stays checked",
      "React throws because checkboxes cannot be controlled"
    ],
    "correctIndex": 2,
    "explanation": "The change handler copies e.target.checked into state. The next render passes true back through checked, keeping the checkbox controlled.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "function App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\nAfter one click, what text appears?",
    "options": [
      "b",
      "a,b",
      "Nothing",
      "a"
    ],
    "correctIndex": 0,
    "explanation": "filter returns a new array without the removed value. The button re-renders with the remaining tag b.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "const Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\nAfter n changes, is row logged again?",
    "options": [
      "Yes, because onClick is a new function on every render",
      "No, because React.memo ignores function props",
      "No, because the button text is unchanged",
      "Yes, only in production builds"
    ],
    "correctIndex": 0,
    "explanation": "Each parent render creates a new inline arrow function, so the memoized child sees a changed prop. It renders again and logs row.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "memoization",
      "useCallback"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\nAfter one click, what is shown and what happened to read?",
    "options": [
      "0 and read kept the same identity",
      "0 and read became undefined",
      "1 and read is a new function capturing 1",
      "1 and read kept the identity from the first render"
    ],
    "correctIndex": 2,
    "explanation": "Because n is a dependency, changing n creates a new callback. The new function closes over the updated value 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "async function Page() {\n  return <ClientButton label=\"save\" />;\n}\nIf ClientButton is a Client Component, what must be true?",
    "options": [
      "Page must also use useState",
      "ClientButton module must be marked as client code and can use handlers",
      "ClientButton cannot receive string props",
      "Page must call hydrateRoot itself"
    ],
    "correctIndex": 1,
    "explanation": "A component using client interactivity must be in the client graph, commonly marked with a use client directive. It can still receive serializable props from a Server Component.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "components"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "import { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\nWhy is useId useful here?",
    "options": [
      "It makes the label text shorter",
      "It replaces the htmlFor attribute",
      "It prevents the field from hydrating",
      "It generates an id that can match on the client during hydration"
    ],
    "correctIndex": 3,
    "explanation": "useId produces stable ids for accessibility attributes across server and client renders. That avoids mismatched htmlFor values during hydration.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "ssr"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\nWhat does hydrateRoot add to existing markup?",
    "options": [
      "React event handlers and component state without rebuilding the DOM",
      "A brand new HTML document",
      "A portal to the server",
      "A build time bundle"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot attaches React to existing server HTML so handlers and state become live. It does not replace the entire DOM when markup matches.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "await act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\nWhy is async act used?",
    "options": [
      "To prevent any state update from happening",
      "To render HTML on the server",
      "To await React work triggered by an asynchronous update before asserting",
      "To create a new React root"
    ],
    "correctIndex": 2,
    "explanation": "Async act waits for scheduled React work from promise based updates to settle. The assertion then runs after the committed UI is available.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "state"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\nWhy keep setQ outside the transition?",
    "options": [
      "State updates inside handlers are ignored",
      "Transitions only accept number state",
      "The input must be uncontrolled",
      "The typed value should update urgently while list work may be interrupted"
    ],
    "correctIndex": 3,
    "explanation": "Typing needs an urgent update so the input responds immediately. The expensive derived list can be non-urgent and interrupted by newer input.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\nWhile busy is shown, which page content can still be committed?",
    "options": [
      "Only page 2",
      "The old page 1 UI",
      "A blank page",
      "No UI at all"
    ],
    "correctIndex": 1,
    "explanation": "A transition keeps the previous committed UI visible while the new state is being prepared. The old page 1 content can remain until page 2 commits.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "function Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\nWhat can React DevTools show for Card?",
    "options": [
      "Its props, current state, and hooks",
      "Only the final HTML string",
      "Only the network payload for the app",
      "Only the CSS cascade"
    ],
    "correctIndex": 0,
    "explanation": "React DevTools lists components and lets you inspect props, state, and hook values. Selecting Card would show title and the current open state.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "state"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "function App() {\n  return <h1>v1</h1>;\n}\nYou edit the returned text to v2 while the Vite dev server is running.\nWhat usually happens?",
    "options": [
      "The browser must be restarted manually",
      "The whole operating system reloads",
      "Fast Refresh updates the component without a full page reload",
      "The edit is ignored until a production build"
    ],
    "correctIndex": 2,
    "explanation": "Vite HMR with React Fast Refresh applies component edits in place during development. Component state is often preserved across such updates.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "rendering"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "function App() {\n  return <p>hello</p>;\n}\nWhen Vite builds this app for production, what is produced?",
    "options": [
      "Only a JSON description of the component",
      "A single server component payload",
      "A new browser instance",
      "Optimized static assets that can be deployed"
    ],
    "correctIndex": 3,
    "explanation": "A Vite production build compiles and bundles the app into optimized static assets. Those files can be served by a static host.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nClicking hi, does parent log?",
    "options": [
      "No, because the p DOM node is outside the div",
      "No, because portals stop all events",
      "Yes, because events bubble through the React tree",
      "Only after a full page reload"
    ],
    "correctIndex": 2,
    "explanation": "The p element is placed in document.body, but Modal remains a child of the div in the React tree. Click events bubble through that React hierarchy.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nWrapped in an error boundary, what happens on click?",
    "options": [
      "The boundary renders its fallback",
      "React logs a warning and continues normally",
      "The click is ignored",
      "The error is not caught by the boundary"
    ],
    "correctIndex": 3,
    "explanation": "Error boundaries do not catch errors thrown in event handlers. The error must be handled locally with try and catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "function Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\nRendering Bad inside B shows what?",
    "options": [
      "The child output anyway",
      "fallback",
      "An uncaught error with no UI",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError updates boundary state after a descendant throws during render. The boundary then renders its fallback UI.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "function App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\nWrapped in StrictMode, how many times does render log on initial mount in development?",
    "options": [
      "Zero",
      "One",
      "Two",
      "Four"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode double invokes render functions in development to reveal impure rendering. Production does not perform this extra render.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nIn development StrictMode, what is logged on initial mount?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode simulates an unmount and remount in development. The effect setup runs, cleanup runs, and setup runs again.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\nHow many renders does the timeout cause in React 18?",
    "options": [
      "One",
      "Two",
      "Three",
      "Zero"
    ],
    "correctIndex": 0,
    "explanation": "React 18 automatic batching also covers setTimeout callbacks. Both updates are processed together and the final value is 2.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nWhat number appears after one click?",
    "options": [
      "0",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Functional updaters receive the latest queued value. The two increments compose, so the final displayed number is 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "function App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\nOn initial mount, Profile reads a pending promise. What renders?",
    "options": [
      "loading",
      "An empty Profile",
      "The previous profile UI",
      "An error message"
    ],
    "correctIndex": 0,
    "explanation": "On initial mount there is no previous content to keep, so Suspense displays its fallback while Profile is suspended.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "const Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nAfter the import resolves, what does Suspense render?",
    "options": [
      "loading forever",
      "The imported Chart component",
      "A new error boundary",
      "Nothing until a click"
    ],
    "correctIndex": 1,
    "explanation": "The lazy loader resolves to a module with a default component export. React then renders that component and hides the fallback.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\nWhat two texts render?",
    "options": [
      "light and dark",
      "dark and blue",
      "blue and blue",
      "light and blue"
    ],
    "correctIndex": 1,
    "explanation": "Each useContext call reads the nearest matching Provider above it. The first Child sees dark and the nested Child sees blue.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "function Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\nIf ids reorder, what happens to each Item state?",
    "options": [
      "All state is lost",
      "State moves to the first position only",
      "State follows the array index",
      "State stays with the same id because the key is stable"
    ],
    "correctIndex": 3,
    "explanation": "Stable keys let React identify the same component instance after reordering. Each Item state stays with its id instead of its position.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\nIn a test, what should wrap the click and settle the transition?",
    "options": [
      "Suspense",
      "createPortal",
      "act",
      "React.memo"
    ],
    "correctIndex": 2,
    "explanation": "act wraps interactions so React flushes resulting state updates and effects before assertions. Use its async form when the transition settles asynchronously.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "concurrent-react"
    ]
  }
];
