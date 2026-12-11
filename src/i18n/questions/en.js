// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "What element is rendered by this component?\n\n```\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}\n```",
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
    "question": "What does this component render?\n\n```\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}\n```",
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
    "question": "What is displayed by <Greeting name=\"Ada\" /> with this component?\n\n```\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}\n```",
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
    "question": "What is the initial text rendered by this component?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}\n```",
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
    "question": "After one click on the button, what does it show?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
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
    "question": "What is rendered when show is false?\n\n```\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}\n```",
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
    "question": "Which output is produced when loggedIn is true?\n\n```\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}\n```",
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
    "question": "What text appears in the list?\n\n```\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}\n```",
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
    "question": "What is stored in value after the user types \"Z\" into the empty input?\n\n```\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}\n```",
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
    "question": "What does <Panel><b>Hi</b></Panel> render with this Panel?\n\n```\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}\n```",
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
    "question": "How many extra wrapper DOM elements does this component add?\n\n```\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}\n```",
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
    "question": "What does this Wrap display for <Wrap><a /><b /></Wrap>?\n\n```\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}\n```",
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
    "question": "What is the displayed count after one click?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}\n```",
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
    "question": "When is the log line emitted?\n\n```\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}\n```",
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
    "question": "What happens to the displayed count when the button is clicked?\n\n```\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}\n```",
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
    "question": "How often is compute called across re-renders?\n\n```\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}\n```",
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
    "question": "What stays referentially stable when x is unchanged?\n\n```\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}\n```",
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
    "question": "What is state after one dispatch?\n\n```\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}\n```",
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
    "question": "What does Child display without a Provider?\n\n```\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}\n```",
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
    "question": "What does this custom Hook return initially?\n\n```\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}\n```",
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
    "question": "What warning does React emit for this list?\n\n```\nitems.map((x) => <li key=\"same\">{x}</li>)\n```",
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
    "question": "What happens after submitting this form?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}\n```",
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
    "question": "What is logged when the button is clicked once?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}\n```",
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
    "question": "What is user.name after this update?\n\n```\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });\n```",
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
    "question": "How many list items are rendered?\n\n```\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)\n```",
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
    "question": "What is the rendered output?\n\n```\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }\n```",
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
    "question": "What DOM attribute does this JSX produce?\n\n```\n<div className=\"box\" />\n```",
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
    "question": "What inline style is applied?\n\n```\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>\n```",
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
    "question": "Is the button disabled?\n\n```\n<button disabled={false}>Save</button>\n```",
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
    "question": "What appears in the DOM?\n\n```\nfunction Nothing() {\n  return null;\n}\n```",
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
    "question": "What is the purpose of the key in this list item?\n\n```\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)\n```",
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
    "question": "How many times is the initializer called on the first render?\n\n```\nconst [value, setValue] = useState(() => expensive());\n```",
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
    "question": "What does the returned function do?\n\n```\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}\n```",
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
    "question": "What does inputRef.current refer to after mount?\n\n```\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}\n```",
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
    "question": "What must the parent provide so the child can update shared state?\n\n```\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}\n```",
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
    "question": "What happens with this input?\n\n```\n<input value=\"fixed\" />\n```",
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
    "question": "When does the memoized child skip re-rendering?\n\n```\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />\n```",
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
    "question": "Where is the modal content placed?\n\n```\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}\n```",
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
    "question": "In development Strict Mode, how many times does this effect run on mount?\n\n```\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])\n```",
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
    "question": "How many re-renders occur for this click handler?\n\n```\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}\n```",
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
    "question": "Which property applies to the value returned by useId?\n\n```\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```",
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
    "question": "What is logged after typing \"x\" into the input?\n\n```\n<input onChange={(e) => console.log(e.target.value)} />\n```",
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
    "question": "Which row keeps its DOM node when the order changes?\n\n```\nitems.map(item => <Row key={item.id} data={item} />)\n```",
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
    "question": "What is rendered when user is null?\n\n```\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}\n```",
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
    "question": "How often does this effect run?\n\n```\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}\n```",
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
    "question": "Why does changing this key reset the component state?\n\n```\n<Counter key={userId} />\n```",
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
    "question": "What does this submit handler prevent?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}\n```",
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
    "question": "What element is rendered?\n\n```\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}\n```",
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
    "question": "What is the value of the title prop on the button?\n\n```\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}\n```",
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
    "question": "What is shown before and after one click?\n\n```\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}\n```",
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
    "question": "A child component initializes local state from a userId prop, and when userId changes the old state must be discarded and re-initialized. Which approach resets the state without copying props into state in an effect?",
    "options": [
      "Copy the prop into state with useEffect whenever userId changes",
      "Render the child with key={userId} so React mounts a fresh instance for the new userId",
      "Mutate the prop during render to store the new value",
      "Read and increment a ref during render to track the new userId"
    ],
    "correctIndex": 1,
    "explanation": "Changing the key unmounts the old instance and mounts a new one, so useState initializers run again for the new userId. This avoids an effect that copies the prop and renders once with stale state.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "state",
      "rendering"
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
    "question": "You pass an onRecoverableError callback to hydrateRoot. When is that callback invoked for server-rendered markup?",
    "options": [
      "Only when a component throws during the initial server render",
      "On every successful hydration, to report the timing",
      "When React encounters a recoverable hydration error, such as markup that does not match the server HTML",
      "When the user navigates away from the page"
    ],
    "correctIndex": 2,
    "explanation": "onRecoverableError receives errors React can recover from during hydration, for example a text or markup mismatch against the server HTML. React then falls back to client rendering for the affected content and reports the error through the callback.",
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
    "question": "You record an interaction in the React DevTools Profiler and a component appears as a long bar in the flame graph. What does the Profiler tell you about that commit?",
    "options": [
      "How long the commit took and which components rendered during it, while Highlight updates flashes the components that just updated",
      "Only the final HTML sent by the server",
      "Which CSS rules caused the browser to repaint",
      "Which database queries ran during the interaction"
    ],
    "correctIndex": 0,
    "explanation": "The Profiler flame graph shows rendering duration per component for a recorded commit, and Highlight updates flashes the components that rendered. That helps find why a component re-rendered and how expensive it was.",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nStarting from 0, what text appears after two clicks?",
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
    "question": "```\nfunction r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\n```\n\nWhat number is shown after one click?",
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
    "question": "```\nfunction App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\n```\n\nIf a stays 3 while label changes twice, how many times does the memo factory run across the three renders?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nAfter n changes from 0 to 1, which statement about cb is true?",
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
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\n```\n\nWhat text does Child render?",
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
    "question": "```\nfunction useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\n```\n\nWhat is shown after one click?",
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
    "question": "```\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```\n\nWhen two Fields render, which statement about the ids is true?",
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
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\n```\n\nWhile the transition is pending, what can the button show?",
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
    "question": "```\nfunction App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\n```\n\nWhat happens when ok flips from true to false?",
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
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\n```\n\nWhat is the console order on the initial mount?",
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
    "question": "```\nfunction App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nAfter setItems([\"X\", \"A\", \"B\"]), what happens to the li DOM nodes?\n```",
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
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\n```\n\nHow many renders does one click cause in React 18?",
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
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nHow many renders result from the timeout in React 18?",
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
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nWrapped in StrictMode, what does development log on initial mount?",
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
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\n```\n\nWhere is the p element placed and where do its click events bubble?",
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
    "question": "```\nclass B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\n```\n\nIf a child of B throws during render, what appears?",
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
    "question": "```\nfunction App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\n```\n\nWhat does the div contain?",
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
    "question": "```\nfunction App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\n```\n\nWhich console message does React emit?",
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
    "question": "```\nfunction App() {\n  return <><td>A</td><td>B</td></>;\n}\n```\n\nWhat extra DOM element does this render?",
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
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nAfter the user types x, what is true?",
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
    "question": "```\nfunction App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\n```\n\nWhat happens on submit?",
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
    "question": "```\nfunction Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\n```\n\nWhat does this render and what does not change?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nWhat number appears after one click?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nWhat number appears after one click?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nWhen does the effect body run?",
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
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nAfter two clicks what is logged and displayed?",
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
    "question": "```\nfunction App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\n```\n\nAfter one click, what is true about the state?",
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
    "question": "```\nconst C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n```\n\nAfter toggling flag, is child logged again?",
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
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nWhat happens to consumers of C on the state update?",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\n```\n\nWhile the Panel module is still loading, what is shown?",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nIf Panel.js exports only export function Panel(), what happens when Lazy renders?\n```",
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
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nIf server HTML and client markup differ in text content, what does React do in development?",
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
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\n```\n\nWhich statement about this call is true?",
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
    "question": "```\nasync function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\n```\n\nWhich statement about Page as a Server Component is true?",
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
    "question": "```\nact(() => {\n  root.render(<App />);\n});\n```\n\nWhat is the main purpose of wrapping the render in act in tests?",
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
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nHow is the setPage(2) update treated?\n```",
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
    "question": "```\nfunction App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\n```\n\nWhat is the problem with this code?",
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
    "question": "```\nfunction App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\n```\n\nWhat is wrong here?",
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
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nWhy is this input pattern discouraged?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nWhat does the button show after the click?",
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
    "question": "```\nfunction App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n```\n\nHow often does the factory run across repeated renders?",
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
    "question": "```\nfunction App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\n```\n\nWhat is the initial rendered value?",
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
    "question": "```\nconst C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nWhat does Child render?",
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
    "question": "```\nfunction Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nClicking go, does parent log?",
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
    "question": "```\nfunction App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n```\n\nWrapped in an error boundary, what happens on click?",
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
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\n```\n\nIn development StrictMode, how many times is init logged on mount?",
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
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nHow many renders does the promise callback cause in React 18?",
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
    "question": "```\nfunction App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\n```\n\nWhen flag changes from true to false, what happens to Counter state?",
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
    "question": "```\nfunction Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\n```\n\nWhat is logged during the render phase?",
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
    "question": "```\nfunction App() {\n  return <SlowList />;\n}\n```\n\nIf SlowList renders inside a startTransition, what can React do during that render?",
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
    "question": "A Server Component renders a Client Component and passes an inline arrow function as a prop, for example <ClientButton onClick={() => save()} /> where save is a plain local function. What happens at that boundary?",
    "options": [
      "It works, because functions are serialized like strings",
      "It works, because client components run on the server first",
      "It fails: props crossing from a Server Component to a Client Component must be serializable, and only functions marked with 'use server' (Server Actions) may cross that boundary",
      "The function is silently stripped and onClick is ignored"
    ],
    "correctIndex": 2,
    "explanation": "Values passed from a Server Component to a Client Component are serialized, so plain functions and other non-serializable values cannot cross. A function defined with 'use server' can be passed because React sends a reference to the Server Action instead.",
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
    "question": "A deeply nested component renders unexpectedly, and you open it in the React DevTools Components panel. Besides its props, state and hook values, what helps you trace which ancestors rendered it?",
    "options": [
      "The Network panel waterfall of requests",
      "Only the Profiler flame graph, with no tree information",
      "The CSS cascade in the browser Elements panel",
      "The component tree and owner hierarchy in the Components panel: select the component and walk up through the ancestors that rendered it"
    ],
    "correctIndex": 3,
    "explanation": "The Components panel shows the rendered tree with each component's props, state and hooks, and selecting a component highlights its place among its ancestors. Walking up that owner hierarchy shows which components rendered the unexpected tree.",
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
    "question": "Suppose const Foo = () => <p>component</p>; is in scope. What does JSX do with <foo /> compared with <Foo />?",
    "options": [
      "Both call the Foo function as a component",
      "Both create host elements, and Foo is never called",
      "<Foo /> calls the Foo component, while <foo /> creates a host element with the tag name 'foo'",
      "<Foo /> creates a host element, while <foo /> calls the Foo component"
    ],
    "correctIndex": 2,
    "explanation": "JSX compiles a lowercase tag to a string type, so <foo /> becomes a host element named foo and Foo is not called. A capitalized tag is compiled as the in-scope Foo binding, so <Foo /> calls that component.",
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
    "question": "A component has two effects, A declared first and B declared second, and both depend on a value x. When x changes, in what order does React run their cleanups and setups?",
    "options": [
      "setup A, setup B, cleanup A, cleanup B",
      "cleanup A, cleanup B, setup A, setup B",
      "cleanup B, cleanup A, setup B, setup A",
      "cleanup A, setup A, cleanup B, setup B"
    ],
    "correctIndex": 1,
    "explanation": "When dependencies change, React first runs the cleanups of the effects that will re-run, in declaration order, and then runs their setups, also in declaration order. On unmount it runs only the cleanups, in that same order.",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nWhile the module is pending, what text is shown?",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Widget\"));\nIf Widget.js has only export function Widget() {}, what happens when Lazy renders?\n```",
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
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nWhat happens to consumers when the button is clicked?",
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
    "question": "```\nconst C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nWhat text renders?",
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
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nAfter two clicks, what is logged and shown?",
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
    "question": "```\nfunction App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\n```\n\nWhat does the initial mount log?",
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
    "question": "```\nfunction Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\n```\n\nAfter one click, what is shown?",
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
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nAfter the user types z, what is true?",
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
    "question": "```\nfunction App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\n```\n\nAfter one click, what text appears?",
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
    "question": "```\nconst C = React.memo(function C({ user }) { console.log(\"child\"); return <p>{user.name}</p>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><C user={{ name: \"Ada\" }} /><button onClick={() => setN(n + 1)}>{n}</button></>;\n}\n```\n\nAfter clicking the button, does \"child\" log again?",
    "options": [
      "No, because the name string is equal, so memo skips rendering",
      "Yes, because the inline object is a new reference on every render, so the shallow comparison fails",
      "Yes, because memo never works with object props",
      "No, because the button is outside the memoized component"
    ],
    "correctIndex": 1,
    "explanation": "React.memo compares each prop with Object.is, and the inline { name: \"Ada\" } object is a new reference on every render. The shallow comparison therefore fails even though the contents are the same, and the child logs again.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
    {
    "id": 261,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tick, setTick] = React.useState(0);\n  const a = React.useMemo(() => { console.log(\"a\"); return 1; }, [1]);\n  const b = React.useMemo(() => { console.log(\"b\"); return 2; }, [{ v: 1 }]);\n  return <button onClick={() => setTick(tick + 1)}>{tick + a + b}</button>;\n}\n```\n\nAfter two clicks, how many times have \"a\" and \"b\" been logged in total?",
    "options": [
      "\"a\" once, \"b\" three times (initial render plus both clicks)",
      "\"a\" three times, \"b\" once",
      "Both once each",
      "Both three times each"
    ],
    "correctIndex": 0,
    "explanation": "useMemo compares dependencies with Object.is. The primitive 1 is equal on every render, so the a factory runs only once, while the inline { v: 1 } object is a new reference each render, so the b factory re-runs on every render.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\n```\n\nDuring the pending update, what can the button show?",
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
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nWhy is this input pattern discouraged?",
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
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\n```\n\nWhat is true?",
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
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nWhat can happen in development?",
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
    "question": "```\nasync function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\n```\n\nWhich statement is true for Page as a Server Component?",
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
    "question": "```\n'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nWhat does the directive enable?",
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
    "question": "```\nimport { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\n```\n\nWhat does this API provide?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nIn React DevTools Profiler, what can be observed after clicking the button?",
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
    "question": "```\nact(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\n```\n\nWhy is act used before the assertion?",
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
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\n```\n\nIf Child suspends, which fallback is nearest?",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\n```\n\nWhat triggers the dynamic import above?",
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
    "question": "```\nfunction App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\n```\n\nWhat happens on click?",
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
    "question": "```\nfunction App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\n```\n\nIf show changes from true to false, what is logged during commit?",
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
    "question": "```\nfunction App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\n```\n\nAfter typing a into the input, what does Mirror receive?",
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
    "question": "```\nfunction App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```\n\nAfter the user checks the box, what is true?",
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
    "question": "```\nfunction App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\n```\n\nAfter one click, what text appears?",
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
    "question": "```\nconst Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\n```\n\nAfter n changes, is row logged again?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\n```\n\nAfter one click, what is shown and what happened to read?",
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
    "question": "```\nasync function Page() {\n  return <ClientButton label=\"save\" />;\n}\n```\n\nIf ClientButton is a Client Component, what must be true?",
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
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\n```\n\nWhy is useId useful here?",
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
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\n```\n\nWhat does hydrateRoot add to existing markup?",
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
    "question": "```\nawait act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\n```\n\nWhy is async act used?",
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
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\n```\n\nWhy keep setQ outside the transition?",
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
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\n```\n\nWhile busy is shown, which page content can still be committed?",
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
    "question": "```\nfunction Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\n```\n\nWhat can React DevTools show for Card?",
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
    "question": "```\nfunction App() {\n  return <h1>v1</h1>;\n}\n```\n\nYou edit the returned text to v2 while the Vite dev server is running.\nWhat usually happens?",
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
    "question": "```\nfunction App() {\n  return <p>hello</p>;\n}\n```\n\nWhen Vite builds this app for production, what is produced?",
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
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nClicking hi, does parent log?",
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
    "question": "```\nclass Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  reset = () => this.setState({ failed: false });\n  render() { return this.state.failed ? <button onClick={this.reset}>retry</button> : this.props.children; }\n}\nfunction Panel({ fail }) { if (fail) throw new Error(\"boom\"); return <p>ok</p>; }\nfunction App() {\n  const [fail, setFail] = React.useState(true);\n  return <><button onClick={() => setFail(false)}>fix</button><Boundary><Panel fail={fail} /></Boundary></>;\n}\n```\n\nAfter clicking \"fix\" and then \"retry\", what renders?",
    "options": [
      "The fallback forever, until the page is reloaded",
      "The Panel again, because resetting the boundary state clears the failure and Panel now renders normally",
      "The fallback again, because a boundary that failed once can never render children",
      "Nothing, because changing fail unmounts the boundary"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError switches the boundary to its fallback. Clicking retry clears that state, so React renders the children again; since fail is now false, Panel renders \"ok\" instead of throwing.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nfunction Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\n```\n\nRendering Bad inside B shows what?",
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
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\n```\n\nWrapped in StrictMode, how many times does render log on initial mount in development?",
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
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nIn development StrictMode, what is logged on initial mount?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\n```\n\nHow many renders does the timeout cause in React 18?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => setTimeout(() => { setN(x => x + 1); setN(x => x + 1); }, 0);\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nIn React 18 or later, after the timeout runs, what number shows and how many renders do the two updates cause?",
    "options": [
      "1, because the second update overwrites the first",
      "2, but the component renders twice, once per update",
      "2, after a single batched render, because React 18+ batches updates inside timeouts too",
      "0, until the button is clicked again"
    ],
    "correctIndex": 2,
    "explanation": "React 18 automatic batching applies inside timeouts, promises and native handlers, not only React event handlers. The two functional updaters compose to 2 and are flushed as one batched render.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\n```\n\nOn initial mount, Profile reads a pending promise. What renders?",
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
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nAfter the import resolves, what does Suspense render?",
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
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\n```\n\nWhat two texts render?",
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
    "question": "```\nfunction Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\n```\n\nIf ids reorder, what happens to each Item state?",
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
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\n```\n\nIn a test, what should wrap the click and settle the transition?",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What happens when a function component returns undefined instead of JSX, null, or a fragment?",
    "options": [
      "It renders the visible word undefined",
      "React throws an error because a component must return a valid React node, such as an element, string, array, fragment, or null",
      "It renders an empty text node and keeps the previous UI",
      "It returns the last successfully rendered output"
    ],
    "correctIndex": 1,
    "explanation": "A component may return null to render nothing, but undefined is not a valid return value, so React raises an error rather than treating it as empty.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "rendering"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "How do you write a comment inside JSX children?",
    "options": [
      "Prefix the line with // inside the JSX markup",
      "Use HTML comments directly between JSX tags",
      "Add a CSS comment inside the tag attributes",
      "Wrap it in braces as a JavaScript expression comment, like {/* note */}"
    ],
    "correctIndex": 3,
    "explanation": "JSX children are markup, not plain JavaScript, so a JS comment must be placed inside an expression container using braces.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Which pair of attribute names follows React's camelCase convention instead of the HTML spelling?",
    "options": [
      "class and for",
      "htmlFor and tabIndex",
      "onclick and onchange",
      "stroke-width and clip-path"
    ],
    "correctIndex": 1,
    "explanation": "React maps camelCase JSX props such as htmlFor and tabIndex to their DOM attributes. Lowercase handler names and hyphenated SVG names must use the React prop spelling instead.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "In function Panel({ title = '' }) { ... }, when is the default title used?",
    "options": [
      "Whenever title is any falsy value, including null and ''",
      "On every render, overriding the passed title",
      "Only when the title prop is undefined",
      "Only after the first state update"
    ],
    "correctIndex": 2,
    "explanation": "Default values in destructuring apply when the property is undefined. Passing null or an empty string keeps that passed value.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "A child receives a user object through props. What is true if the child mutates user.name directly?",
    "options": [
      "The child should not mutate props; the parent owns the data and must create a new object through a state update",
      "Mutating props is the recommended way to update the parent",
      "React will automatically re-render the parent because the object changed",
      "The mutation is harmless because props are deep-frozen by React"
    ],
    "correctIndex": 0,
    "explanation": "Props are read-only inputs from the parent. Mutating them breaks the data-flow contract and does not reliably trigger the parent update needed for a re-render.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "immutable-updates"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Why does an event handler sometimes log the old value after calling a state setter in the same handler?",
    "options": [
      "Setters log to a stale console by design",
      "The handler closes over the state snapshot from the render that created it",
      "The event handler runs before the component exists",
      "State setters update the local variable synchronously"
    ],
    "correctIndex": 1,
    "explanation": "State variables are snapshots for a particular render. Calling a setter schedules the next render; the current handler still sees the value it captured.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "When a setter is called with a value that is Object.is-equal to the current state, what may React do?",
    "options": [
      "It may bail out of rendering descendants after deciding the state did not change",
      "It always crashes because identical state is invalid",
      "It forces a full page reload to apply the value",
      "It converts the value to a string before comparing"
    ],
    "correctIndex": 0,
    "explanation": "React uses Object.is to compare state and may bail out when it is unchanged, although it can still render the component itself once before deciding.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Since React 17, where are root-level listeners for synthetic events attached for a createRoot tree?",
    "options": [
      "On document.body for every React app on the page",
      "At the root container of that React tree",
      "Inside each individual DOM node at render time",
      "Only on the outermost HTML element of the whole page"
    ],
    "correctIndex": 1,
    "explanation": "React attaches synthetic event listeners at the root container passed to createRoot, which is why portals are notable: their events still travel through the React tree.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "portals"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "In a bubbling handler hierarchy, which values do event.target and event.currentTarget describe?",
    "options": [
      "Both always describe the element that owns the handler",
      "target is the handler owner; currentTarget is the deepest child",
      "currentTarget is only available on form events",
      "target is the originating node; currentTarget is the element whose handler is running"
    ],
    "correctIndex": 3,
    "explanation": "The target is where the event originated. During bubbling, currentTarget changes to each element whose handler is currently executing.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Which JSX child values render nothing visible?",
    "options": [
      "0 and empty string",
      "NaN and the string 'false'",
      "Arrays containing null",
      "null, undefined, true, and false"
    ],
    "correctIndex": 3,
    "explanation": "React ignores null, undefined, and booleans as rendered output. Numbers and strings, including 0, are rendered as text.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What is true about key uniqueness across separate lists?",
    "options": [
      "Keys must be globally unique across the whole application",
      "Every key must be a number database id",
      "Keys only need to be unique among siblings in the same list",
      "Keys must match the item text"
    ],
    "correctIndex": 2,
    "explanation": "Reconciliation compares siblings, so the same key may be reused in a different list or subtree without conflict.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Why can the shorthand fragment <> not receive a key in a mapped list?",
    "options": [
      "The shorthand accepts no props, so a keyed map item needs <Fragment key={...}>",
      "Fragments can never be used inside lists",
      "Keys only belong on DOM elements, not fragments",
      "The shorthand automatically generates a key"
    ],
    "correctIndex": 0,
    "explanation": "Shorthand fragments cannot take attributes. For a keyed fragment in a list, use the explicit Fragment component with a key prop.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "An uncontrolled input uses defaultValue. What happens if the parent later changes the defaultValue prop?",
    "options": [
      "The input always resets to the new default on every render",
      "React throws because defaultValue is immutable",
      "The field becomes controlled automatically",
      "The displayed value does not update after mount, because the DOM owns the field"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue only seeds the uncontrolled field during its initial mount. Later changes are ignored so the user-edited DOM value is preserved.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "How do React's textarea and select elements differ from their plain HTML forms?",
    "options": [
      "Textarea still requires text between its tags",
      "Select marks options using a checked attribute",
      "React uses value with onChange for textarea, and value for select instead of children options marked selected",
      "Both ignore onChange and submit by default"
    ],
    "correctIndex": 2,
    "explanation": "React normalizes these elements around controlled value props. A textarea's initial text comes from value, and a select's selection comes from its value prop.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "A Layout component renders <main>{children}</main> so callers supply arbitrary page content. Which pattern is this?",
    "options": [
      "Inheritance through a base class",
      "Composition through containment",
      "State lifting into Layout",
      "Memoization of the page content"
    ],
    "correctIndex": 1,
    "explanation": "Containment is composition: Layout does not know the content ahead of time and exposes a children slot for the caller to fill.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Why use a fragment for table rows instead of a wrapping <div>?",
    "options": [
      "Fragments create a shadow DOM inside tables",
      "A div would always be removed by React",
      "Fragments automatically sort table rows",
      "A div inside a table can produce invalid HTML nesting, while a fragment adds no element"
    ],
    "correctIndex": 3,
    "explanation": "React renders a real div where one is written, which can break table structure. A fragment groups the cells without adding an intermediate element.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Why should code not assume props.children is always an array?",
    "options": [
      "Children is always normalized to an array by JSX",
      "Children can only contain component elements",
      "Children is opaque: it may be a single node, a string, an array, or a fragment",
      "Children is a DOM NodeList"
    ],
    "correctIndex": 2,
    "explanation": "React passes children through without guaranteeing a container type. Code that needs to iterate should use React.Children utilities instead of assuming an array.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Which statement correctly categorizes useState, useEffect, useContext, useRef, useMemo, and useCallback?",
    "options": [
      "useRef and useContext are browser APIs, not Hooks",
      "Only useState and useEffect are real Hooks",
      "They are all created by the JSX runtime",
      "They are all built-in Hooks provided by React"
    ],
    "correctIndex": 3,
    "explanation": "These are among React's built-in Hooks. They obey the same Rules of Hooks as custom Hooks even though each serves a different purpose.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "useState"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Three functional updates run in one handler: setN(n => n + 1) three times from 0. What is the result?",
    "options": [
      "1, because all three read the same snapshot value 0",
      "3, because each updater receives the result queued by the previous one",
      "An error, because functional updates cannot be queued",
      "A random value between 0 and 3"
    ],
    "correctIndex": 1,
    "explanation": "Updater functions are queued and applied in order during the next render, each receiving the latest queued state rather than the render snapshot.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "State holds { name: 'Ada', age: 30 }. Calling setUser({ name: 'Grace' }) replaces the state with what?",
    "options": [
      "{ name: 'Grace', age: 30 }, because objects merge automatically",
      "Only { name: 'Grace' }; age is dropped because setters replace rather than merge",
      "An error, because partial objects are forbidden",
      "The old object with name changed in place"
    ],
    "correctIndex": 1,
    "explanation": "useState setters replace the whole value. To keep untouched fields, spread the previous object into the new one.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "immutable-updates"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "An effect is declared as useEffect(() => { sync(); }) with no dependency array. When does it run?",
    "options": [
      "Only on mount",
      "Only when props change",
      "After every committed render",
      "During render, before the DOM commits"
    ],
    "correctIndex": 2,
    "explanation": "Without a dependency array, React runs the effect after every render commit, and runs any cleanup before the next run.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "In React's mental model, what is the main job of a useEffect?",
    "options": [
      "To compute derived render output during render",
      "To synchronize with an external system, such as a subscription, timer, or DOM API",
      "To replace props as a global store",
      "To run only during server rendering"
    ],
    "correctIndex": 1,
    "explanation": "Effects connect React to systems outside its render output and must clean up whatever they set up when dependencies change or the component unmounts.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "custom-hooks"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What is true about the object returned by useRef across re-renders of the same instance?",
    "options": [
      "A brand-new ref object is created on every render",
      "React returns the same ref object identity for that instance",
      "The ref is recreated whenever props change",
      "Ref objects are shared between different instances"
    ],
    "correctIndex": 1,
    "explanation": "useRef creates one stable mutable box per component instance. Its identity persists even though its current value is ignored after the first render's argument.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Writing ref.current = 5 inside a click handler changes the stored value but does not, by itself, do what?",
    "options": [
      "Update the ref box for future reads",
      "Run effects whose dependency is that ref",
      "Persist the value in a global store",
      "Schedule a re-render to display the new value"
    ],
    "correctIndex": 3,
    "explanation": "Refs are mutable escape hatches, not reactive state. Reading ref.current during render shows whatever was last written, but writing it does not trigger rendering.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "useMemo(factory, [user]) re-runs its factory on a later render even though the user looks equal. What most likely happened?",
    "options": [
      "The user dependency is a new object identity, so Object.is comparison fails",
      "React ignores dependency arrays for objects",
      "useMemo deep-compares plain objects automatically",
      "The factory always re-runs when state exists"
    ],
    "correctIndex": 0,
    "explanation": "Dependencies are compared with Object.is per entry. A freshly created object is never Object.is-equal to the previous one, so the cached value is recomputed.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Does the useMemo factory run on the very first render of a component?",
    "options": [
      "No. It only runs after dependencies first change",
      "Yes. It computes the value for that render and may cache it for later renders",
      "Only in development Strict Mode",
      "Only when the component re-renders"
    ],
    "correctIndex": 1,
    "explanation": "useMemo computes during the first render like any other Hook logic. Caching only helps subsequent renders whose dependencies are unchanged.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "rendering"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "A parent passes useCallback result to a memoized child with unchanged dependencies. What extra condition is still required for the child to skip rendering?",
    "options": [
      "The child must be wrapped in React.memo (or otherwise bail out) and its other props must stay equal",
      "useCallback alone prevents all descendants from rendering",
      "The parent must also be memoized",
      "The callback must take no arguments"
    ],
    "correctIndex": 0,
    "explanation": "useCallback only stabilizes the function identity. A non-memoized child still re-renders when its parent does, wasting the stable prop.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "const read = useCallback(() => count, []) is created when count is 10. After count becomes 20, what does read() return?",
    "options": [
      "10, because the empty-deps callback forever captures the first render's count",
      "20, because closures always see the latest state",
      "An error, because empty deps are invalid",
      "The current prop value from the parent"
    ],
    "correctIndex": 0,
    "explanation": "An empty dependency array means the callback is created once and keeps the first render's captured variables, producing a stale closure if it reads changing state.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "useState"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What is true about the dispatch function returned by useReducer?",
    "options": [
      "Its identity is stable across re-renders for that Hook instance",
      "It changes identity whenever the action type changes",
      "A new dispatch is created for every action payload",
      "It is only stable in class components"
    ],
    "correctIndex": 0,
    "explanation": "React guarantees a stable dispatch identity, so it is safe to omit it from dependency arrays and pass it down without breaking memoization.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "hooks"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What should a reducer passed to useReducer do when it receives an action?",
    "options": [
      "Mutate the previous state and return it",
      "Perform network requests during reduction",
      "Purely compute and return the next state without side effects",
      "Call the component setter to store results"
    ],
    "correctIndex": 2,
    "explanation": "Reducers must be pure: same state and action in, same next state out. Side effects such as fetching or timers belong in effects or event handlers.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "When does the default value from createContext(value) get used by useContext?",
    "options": [
      "Only when no matching Provider exists above the consumer",
      "Whenever the nearest Provider passes undefined",
      "On the first render even inside a Provider",
      "Whenever a consumer re-renders"
    ],
    "correctIndex": 0,
    "explanation": "The default argument is the fallback for a missing Provider. Inside a Provider, consumers receive the Provider's value instead.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Two components each call useCounter(). How is their counter state related?",
    "options": [
      "Both components share one counter stored in the Hook",
      "The second call overwrites the first component's state",
      "Each call owns independent state; the Hook shares logic, not a single state instance",
      "State is shared only if both use the same variable name"
    ],
    "correctIndex": 2,
    "explanation": "A custom Hook is a function called per component instance. Every call runs its own useState, so only the reusable logic is shared.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "useId returns a string like ':r0:'. Why can that id be awkward as a raw CSS selector?",
    "options": [
      "HTML ids may never contain punctuation",
      "The colons are valid in an HTML id but must be escaped in a CSS selector",
      "React forbids using the id in any selector",
      "The colons make the id change every render"
    ],
    "correctIndex": 1,
    "explanation": "Generated ids are unique and hydration-stable, but characters such as ':' need escaping when used in querySelector or stylesheet selectors.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What does isPending === true from useTransition tell the UI?",
    "options": [
      "The component is unmounted and must show an error",
      "A transition update is still being processed, so the previous UI may remain visible",
      "All state updates are permanently blocked",
      "The app is rendering on the server"
    ],
    "correctIndex": 1,
    "explanation": "The pending flag signals that a non-urgent transition has not committed yet. Interfaces often show a subtle busy indicator while keeping current content on screen.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Which placement of Hook calls obeys the Rules of Hooks?",
    "options": [
      "After an early return inside a component",
      "Inside event handlers and callbacks",
      "Inside loops or conditional blocks",
      "Unconditionally at the top level of a component or custom Hook"
    ],
    "correctIndex": 3,
    "explanation": "Hooks must run in the same order on every render. Early returns, conditions, loops, and nested functions can change that order.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What purity is expected from a render function in React?",
    "options": [
      "It may mutate props and existing state freely",
      "It should start network requests during render",
      "Given the same props and state, it returns the same elements without side effects or mutation of existing data",
      "It must return a DOM node directly"
    ],
    "correctIndex": 2,
    "explanation": "Render should be a pure calculation of UI. React may render, discard, or repeat work, so side effects and mutation during render cause bugs.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "A div at a given position is replaced by a span with the same children and key. What happens to descendant state?",
    "options": [
      "The old subtree unmounts and state is lost, because the element type changed",
      "Descendant state is preserved because position is unchanged",
      "React merges div and span state automatically",
      "Only the DOM tag changes in place"
    ],
    "correctIndex": 0,
    "explanation": "Reconciliation matches by position and type. Changing the type discards the old fiber subtree, including its state, and mounts a fresh one.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What does React's Fiber architecture enable during a large render?",
    "options": [
      "Rendering always blocks the main thread until complete",
      "Fibers store data in a database",
      "Only class components use Fiber",
      "Work can be paused, yielded, resumed, or abandoned in favor of a higher-priority update"
    ],
    "correctIndex": 3,
    "explanation": "Fiber splits rendering into interruptible units of work with priorities, letting React keep input responsive while rendering large trees.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "What does flushSync from react-dom do when called inside an event handler?",
    "options": [
      "It disables state updates until the next tick",
      "It converts the component to a Server Component",
      "It memoizes the handler so it runs once",
      "It forces React to flush pending work synchronously before returning"
    ],
    "correctIndex": 3,
    "explanation": "flushSync is an escape hatch that synchronously commits updates. It exists for cases like measuring DOM after an update, but can hurt performance if overused.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "How does Strict Mode's development-only effect simulation expose missing cleanups?",
    "options": [
      "It runs effects once per second forever",
      "It disables all effects in development",
      "It mounts, unmounts, and remounts effects so missing cleanup produces visible duplicate behavior",
      "It converts function components to classes"
    ],
    "correctIndex": 2,
    "explanation": "Strict Mode double-invokes effects in development to surface bugs where setup lacks matching cleanup, such as leaked subscriptions or duplicate timers.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "A button rendered through createPortal inside a div with onClick: clicking it runs which handlers?",
    "options": [
      "Only document handlers run, because portals leave the tree",
      "The portal React ancestors' handlers run, because events bubble through the React tree",
      "No handlers run for portal children",
      "Handlers of the DOM container's siblings run instead"
    ],
    "correctIndex": 1,
    "explanation": "Portals render elsewhere in the DOM but remain in the React component tree, and synthetic events propagate along that React hierarchy.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Besides rendering fallback UI, what is componentDidCatch commonly used for in an error boundary?",
    "options": [
      "Fetching the data that caused the error",
      "Logging the error and component stack for telemetry",
      "Retrying the failed render automatically",
      "Setting state during render"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError switches to fallback UI, while componentDidCatch is the place to report the error and its stack to monitoring.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Where should a Suspense boundary be placed to keep a page shell visible while a panel loads?",
    "options": [
      "Around the entire application root in all cases",
      "Inside the suspending component itself",
      "Around the suspending panel only, so the surrounding layout stays committed",
      "Only in a class error boundary"
    ],
    "correctIndex": 2,
    "explanation": "Granular boundaries let unaffected parts of the UI remain interactive while the nearest boundary shows its fallback for the suspended subtree.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "When does the separate chunk for a React.lazy component normally download?",
    "options": [
      "When the lazy component is first rendered (or its import is otherwise triggered), not necessarily at initial bundle load",
      "Always during the initial HTML request",
      "When the user hovers any link on the page",
      "Only after a full page reload"
    ],
    "correctIndex": 0,
    "explanation": "lazy wraps a dynamic import so bundlers split the component into its own chunk, fetched when rendering first needs it behind Suspense.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Why split frequently-changing values from rarely-changing values into separate contexts?",
    "options": [
      "So React can skip Provider rendering entirely",
      "So consumers of the rarely-changing value do not re-render when the frequent one changes",
      "Because one context can hold only one value",
      "Because context values are stored in localStorage"
    ],
    "correctIndex": 1,
    "explanation": "A Provider change re-renders its consumers. Separate contexts narrow which consumers are affected by each kind of update.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "In React 19, what may a callback ref return to define cleanup on unmount?",
    "options": [
      "Only a boolean flag",
      "A new DOM element",
      "A cleanup function, which React calls instead of invoking the callback with null for that teardown",
      "A Promise that resolves on unmount"
    ],
    "correctIndex": 2,
    "explanation": "React 19 callback refs may return a cleanup function. React runs it when the element unmounts or the callback changes, as an alternative to the null-call convention.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "When state is lifted to a parent, how does the child update it?",
    "options": [
      "The child assigns parent state through a ref",
      "The child dispatches a DOM CustomEvent by default",
      "The parent passes a callback prop, and the child calls it with the new value",
      "The child imports and mutates the parent variable"
    ],
    "correctIndex": 2,
    "explanation": "Lifting state means the common owner keeps the value and setter logic, passing the value down and a callback for the child to request changes.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Why does React warn about <input value={x} /> with no onChange or readOnly?",
    "options": [
      "Because value must always be a number",
      "The field is controlled but has no way to change, so it behaves as read-only",
      "Because controlled inputs cannot have initial values",
      "Because React requires defaultValue instead"
    ],
    "correctIndex": 1,
    "explanation": "Pairing value with onChange makes a field editable. Without any change handler React warns, since user typing cannot update the controlled value.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Which update immutably renames the second item in an array state?",
    "options": [
      "items[1].name = 'New'; setItems(items)",
      "setItems(items.push({ name: 'New' }))",
      "setItems(items.map((it, i) => i === 1 ? { ...it, name: 'New' } : it))",
      "Object.assign(items[1], { name: 'New' })"
    ],
    "correctIndex": 2,
    "explanation": "map builds a new array and a new object only for the changed item, leaving other references intact for React's change detection.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "In memo(Component, arePropsEqual), when does arePropsEqual return true?",
    "options": [
      "True means props differ, so React must re-render",
      "True forces the component to unmount",
      "True means props are considered equal, so React may skip re-rendering",
      "The return value is used as the new props"
    ],
    "correctIndex": 2,
    "explanation": "The custom comparison answers 'are these equal?' Returning true tells React the previous output can be reused; false triggers a re-render.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What is the title attribute of the rendered button?\n\n```\nfunction F() {\n  const base = { title: 'Save', disabled: true };\n  return <button {...base} title=\"Send\">Go</button>;\n}\n```",
    "options": [
      "Save, because spread props always win",
      "An error, because duplicate props are illegal",
      "Send, because the explicit title prop after the spread overrides the spread value",
      "undefined, because disabled removes title"
    ],
    "correctIndex": 2,
    "explanation": "Later props win over earlier spread values for the same attribute, so title=\"Send\" replaces the spread title.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "What does the span contain?\n\n```\nfunction Tag({ label = 'New' }) {\n  return <span>{label}</span>;\n}\n<Tag label={null} />\n```",
    "options": [
      "New, because null triggers the default",
      "The text null",
      "Nothing visible, because null is rendered as empty",
      "An error for passing null"
    ],
    "correctIndex": 2,
    "explanation": "Destructuring defaults apply only to undefined. null is passed through and renders as nothing.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "conditional-rendering"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What inline style does this paragraph receive?\n\n```\n<p style={{ backgroundColor: 'navy', fontWeight: 700 }}>Hi</p>\n```",
    "options": [
      "A CSS class named backgroundColor",
      "An error, because numbers are invalid in styles",
      "backgroundColor set as a literal custom property",
      "background-color navy and bold font weight"
    ],
    "correctIndex": 3,
    "explanation": "React converts camelCase style keys to CSS properties and appends px where a numeric value needs a unit, judging fontWeight as a unitless property.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What text appears inside the div?\n\n```\nfunction F() {\n  const count = 3;\n  return <div>{count && <b>Ready</b>}</div>;\n}\n```",
    "options": [
      "Ready only, because && discards the left value",
      "Nothing, because count is not a boolean",
      "3Ready, because 3 is truthy so the element renders after the number 3",
      "An error, because numbers cannot be JSX children"
    ],
    "correctIndex": 2,
    "explanation": "A && expression evaluates to the right side only when the left side is truthy, and here the left value 3 itself is also rendered as a child.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "What lists are rendered for videos = []?\n\n```\nfunction Feed({ videos }) {\n  return videos.length ? <ul>{videos.map(v => <li key={v.id}>{v.title}</li>)}</ul> : <p>Empty</p>;\n}\n```",
    "options": [
      "An empty <ul> with no fallback",
      "<p>Empty</p>, because the ternary takes the fallback branch",
      "An error from calling map on an empty array",
      "The number 0"
    ],
    "correctIndex": 1,
    "explanation": "The length check is falsy for an empty array, so the ternary renders the Empty paragraph instead of the list.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What text is rendered by this list?\n\n```\nfunction Names() {\n  return <ul>{['Ana','Bo','Cy'].filter(n => n.length > 2).map(n => <li key={n}>{n}</li>)}</ul>;\n}\n```",
    "options": [
      "Ana and Cy",
      "Ana, Bo, and Cy",
      "Bo only",
      "Cy only"
    ],
    "correctIndex": 0,
    "explanation": "filter keeps names longer than two characters, leaving Ana and Cy, which map then renders as list items.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "What happens when this form is submitted without preventDefault?\n\n```\nfunction F() {\n  return <form onSubmit={() => console.log('saved')}><button>Save</button></form>;\n}\n```",
    "options": [
      "Only the log runs; React always prevents defaults",
      "The form is invalid and React blocks submission",
      "The handler logs saved and the browser's default submission/navigation also occurs",
      "Nothing, because button has no type"
    ],
    "correctIndex": 2,
    "explanation": "React does not call preventDefault for you. Without it, the browser performs its default form submission, which can reload the page.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "After the user checks the initially unchecked box, what does checked become?\n\n```\nfunction Box() {\n  const [on, setOn] = useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```",
    "options": [
      "The string 'on' from the checkbox",
      "false, because checked props never change",
      "true, read from e.target.checked",
      "undefined until submit"
    ],
    "correctIndex": 2,
    "explanation": "For checkboxes the change event's target.checked gives the new boolean, which updates the controlled checked prop.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "How many entries does Children.toArray return for these children?\n\n```\nimport { Children } from 'react';\nfunction Count(props) {\n  return <div>{Children.toArray(props.children).length}</div>;\n}\n<Count>{null}<i key=\"a\" />{false}</Count>\n```",
    "options": [
      "3, counting every slot",
      "2, counting null but not false",
      "1, because toArray omits null and boolean children",
      "0, because Children utilities reject null"
    ],
    "correctIndex": 2,
    "explanation": "Children.toArray normalizes children into an array while dropping empty values such as null and false.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "<Panel start={7} /> then the parent re-renders with start={9}. What value stays in state?\n\n```\nfunction Panel({ start }) {\n  const [value] = useState(start);\n  return <span>{value}</span>;\n}\n```",
    "options": [
      "9, because state tracks the latest prop",
      "7, because useState only uses its argument on the initial mount",
      "An error, because props cannot seed state",
      "0, because useState ignores arguments"
    ],
    "correctIndex": 1,
    "explanation": "The initial value argument is used only when the component instance mounts. Later prop changes do not reseed existing state.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "props"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Starting from n = 5, what is n after the timeout fires?\n\n```\nfunction C() {\n  const [n, setN] = useState(5);\n  const later = () => setTimeout(() => { setN(n + 1); setN(n + 1); }, 10);\n  return <button onClick={later}>{n}</button>;\n}\n```",
    "options": [
      "6, because both calls use the captured n = 5",
      "7, because queued updates accumulate",
      "5, because timeouts cannot set state",
      "An error, because setState is unavailable in timers"
    ],
    "correctIndex": 0,
    "explanation": "The timeout callback captures the rendered n, so both direct-value updates queue 6. Functional updates would be needed to accumulate twice.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "What is logged on mount and then after one click?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    console.log('run ' + n);\n    return () => console.log('clean ' + n);\n  }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "run 0, run 1, clean 1",
      "clean 0, run 0, run 1",
      "run 0, clean 0, run 1",
      "run 0 only until unmount"
    ],
    "correctIndex": 2,
    "explanation": "When n changes, React runs the previous cleanup (closing over n = 0) before running the effect again with n = 1.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "How many times does this effect log across the first two committed renders in a non-StrictMode app?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => console.log('commit'));\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "Twice, once after each commit",
      "Once, only on mount",
      "Zero times during development",
      "Once per state variable"
    ],
    "correctIndex": 0,
    "explanation": "With no dependency array the effect runs after every committed render, so mount and the click update each produce a log.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "A button stores r.current = setInterval(tick, 1000) in a ref and a cleanup clears r.current's interval on unmount. What happens after unmount?",
    "options": [
      "Ticks continue because refs survive unmount",
      "React automatically clears every interval ever created",
      "No further ticks run, because cleanup clears the saved interval id",
      "The component re-renders to stop the timer"
    ],
    "correctIndex": 2,
    "explanation": "Keeping the id in a ref lets the effect cleanup clear exactly that interval when the component unmounts.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Parent state tick changes twice while a stays 4. How often does compute run?\n\n```\nfunction C({ a }) {\n  const [tick, setTick] = useState(0);\n  const v = useMemo(() => compute(a), [a]);\n  return <button onClick={() => setTick(t => t + 1)}>{v}:{tick}</button>;\n}\n```",
    "options": [
      "Three times, once per render",
      "Zero times until a changes",
      "Twice, because tick changed",
      "Once, on the first render"
    ],
    "correctIndex": 3,
    "explanation": "The dependency a never changes, so useMemo returns the cached value across the parent-triggered re-renders.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "state"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "A memoized Row receives onGo created inline on every render. After the parent increments unrelated state, what happens?",
    "options": [
      "Row re-renders, because the inline function is a new prop identity each time",
      "Row always skips because memo compares function bodies",
      "Row unmounts because functions cannot be props",
      "React warns and removes the prop"
    ],
    "correctIndex": 0,
    "explanation": "Memoization compares prop references with Object.is. A newly created arrow function defeats memo even though its behavior is identical.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What number renders after dispatching { type: 'add', amount: 5 } from 20?\n\n```\nfunction r(s, a) { return a.type === 'add' ? s + a.amount : s; }\nfunction C() {\n  const [total, dispatch] = useReducer(r, 20);\n  return <button onClick={() => dispatch({ type: 'add', amount: 5 })}>{total}</button>;\n}\n```",
    "options": [
      "25",
      "5 only",
      "20, because payloads are ignored",
      "An error, because actions must be strings"
    ],
    "correctIndex": 0,
    "explanation": "The action object reaches the reducer, which adds its amount payload to the current state.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "A reducer returns the same state for an unknown action. What does the UI show after dispatching that unknown action?",
    "options": [
      "0, because unknown actions reset state",
      "The same value as before, because the reducer returned unchanged state",
      "The action type string",
      "An error thrown by the reducer"
    ],
    "correctIndex": 1,
    "explanation": "Returning the previous state signals no change for that action, so the rendered value stays the same.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "A counter inside a Provider value={n} starts at 8. After the provider's button increments n to 9, what does the consumer show?",
    "options": [
      "9, read with useContext from the nearest Provider",
      "8 until the consumer remounts",
      "An error, because Provider values are static",
      "The text of the action that changed it"
    ],
    "correctIndex": 0,
    "explanation": "The Provider publishes the new value on re-render, and useContext consumers below it read that latest value.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "useWindowWidth is called in Header and Sidebar. If the window resizes, how many independent Hook subscriptions update?",
    "options": [
      "One shared value stored inside the Hook",
      "Zero, because custom Hooks cannot subscribe",
      "Two separate calls each maintain their own state and effect subscription",
      "Only the first caller's value updates"
    ],
    "correctIndex": 2,
    "explanation": "Custom Hooks share code, not state. Each component calling the Hook gets its own state and runs its own effects.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Two fields each render id = useId() and an input with aria-describedby={`${id}-hint`}. What is true of the two describedby values?",
    "options": [
      "They are identical empty strings",
      "They both equal 'hint'",
      "They differ, because each useId call generates a unique id for that instance",
      "React throws because ids cannot be templated"
    ],
    "correctIndex": 2,
    "explanation": "useId generates a unique, stable id per call site and instance, so suffixing it still keeps the combined values distinct.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "While useTransition reports pending for a slow list update, which content does the pattern keep available to show?",
    "options": [
      "A blank screen until the transition finishes",
      "The previous list content, with pending used for a busy indicator",
      "The error boundary fallback",
      "Only the pending boolean text"
    ],
    "correctIndex": 1,
    "explanation": "Transitions keep the current UI committed while the non-urgent update is prepared, so pending is typically shown as a subtle indicator over old content.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "This component is first rendered with user = null, then user becomes an object. What happens?\n\n```\nfunction Profile({ user }) {\n  if (!user) return <p>Guest</p>;\n  const [tab, setTab] = useState('posts');\n  return <p>{tab}</p>;\n}\n```",
    "options": [
      "It renders Guest, then posts cleanly",
      "It renders tab before user exists",
      "Nothing, early returns disable Hooks",
      "React reports a Hook order problem, because useState is skipped on the first render"
    ],
    "correctIndex": 3,
    "explanation": "The early return means the Hook is not called on every render, violating the Rules of Hooks and corrupting Hook order when the branch flips.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useState"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "A Counter at key 'a' has been clicked to 2. The parent changes the key to 'b'. What does the remounted Counter show?",
    "options": [
      "2, because keys only affect styling",
      "An error, because keys cannot change",
      "The previous text until next click",
      "0, because a new key creates a new component instance with fresh state"
    ],
    "correctIndex": 3,
    "explanation": "Changing the key at the same position tells React this is a different instance, so old state is discarded and initial state is used.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "useState"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "State is { count: 1 }. The handler mutates state.count to 9 and calls setState(state) with the same reference. What is displayed after the update attempt?",
    "options": [
      "9, because mutation is automatically detected",
      "Still 1 from the last committed render, because React bails out on the identical reference",
      "An error, because objects cannot be state",
      "9 only after a forced page reload"
    ],
    "correctIndex": 1,
    "explanation": "React compares the next state with Object.is. Passing the same mutated reference looks unchanged, so React can bail out and keep showing the previous output.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "immutable-updates"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "State is { user: 'Ada', visits: 4 }. After setS(s => ({ ...s, visits: s.visits + 1 })), what does the rendered object contain?",
    "options": [
      "{ user: 'Ada', visits: 4 }, because spread copies stale values",
      "{ user: 'Ada', visits: 5 } as a new object",
      "Only { visits: 5 }",
      "The same object reference with visits mutated"
    ],
    "correctIndex": 1,
    "explanation": "Spreading the previous state into a new object preserves untouched fields while replacing the visits field.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "useState"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Parent re-renders with the same n but passes style={{ color: 'red' }} inline to a memo child on every render. After a parent state change, is the child rendered again?",
    "options": [
      "No, because memo deep-compares style objects",
      "No, because children props are ignored by memo",
      "Yes, because the inline style object is a new prop reference each render",
      "Only if n also changes"
    ],
    "correctIndex": 2,
    "explanation": "memo uses shallow Object.is prop comparison. A fresh object literal prop defeats the bailout even with identical contents.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "A memo child receives <span>x</span> as children recreated by its parent on every render. The parent re-renders twice. What happens to the memo child?",
    "options": [
      "It never re-renders because it is memoized",
      "It unmounts when children identity changes",
      "React caches JSX elements automatically",
      "It re-renders, because children is a new element object each time"
    ],
    "correctIndex": 3,
    "explanation": "Elements are ordinary objects, so recreated children fail the shallow equality check unless the element itself is memoized or hoisted.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Where does this content appear in the DOM?\n\n```\nfunction Tip() {\n  return createPortal(<p>tip</p>, document.getElementById('tip-root'));\n}\n<div id=\"app\"><Tip /></div>\n```",
    "options": [
      "Inside div#app as its last child",
      "Directly under <body> regardless of target",
      "Inside the element with id tip-root, outside the div#app",
      "Nowhere until the portal unmounts"
    ],
    "correctIndex": 2,
    "explanation": "createPortal mounts the children into the supplied DOM container while keeping the component in its React tree position.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "rendering"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Child throws only while props.fail is true. An error boundary around it has key={attempt}. When attempt changes from 1 to 2 while fail stays true, what shows?",
    "options": [
      "The fallback again, because the remounted boundary renders the still-throwing child",
      "The child content, because changing key fixes errors",
      "A blank page",
      "The previous successful UI"
    ],
    "correctIndex": 0,
    "explanation": "Resetting a boundary by key remounts it, but if the child still throws the boundary catches again and shows fallback.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "An outer Suspense fallback is 'outer', an inner fallback is 'panel', and Panel suspends. Which text shows?",
    "options": [
      "outer, because the highest boundary wins",
      "panel, from the nearest Suspense boundary around Panel",
      "Both texts stacked together",
      "An error boundary message"
    ],
    "correctIndex": 1,
    "explanation": "A suspending subtree is caught by its closest Suspense boundary, leaving outer content such as layout mounted.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Panel.js only has a named export. Which lazy definition loads it correctly?\n\n```\nconst LazyPanel = lazy(() => import('./Panel').then(m => ({ default: m.Panel })));\n```",
    "options": [
      "It still fails because lazy needs a file named default",
      "The adapted module resolves to a default export, so LazyPanel renders Panel",
      "It renders undefined without an error",
      "It loads Panel twice per render"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy expects the loaded module's default export to be the component. Mapping the named export to default satisfies that contract.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Three nested Providers for one context have values 'base', 'middle', and 'leaf'. What does the deepest consumer read?",
    "options": [
      "base, from the outermost Provider",
      "leaf, from the nearest ancestor Provider",
      "middle, because providers merge values",
      "undefined, because nesting is invalid"
    ],
    "correctIndex": 1,
    "explanation": "useContext reads the closest matching Provider above the consumer, shadowing outer providers with the same context.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "A callback ref saves its node into a variable, and a button later calls savedNode.focus(). When does that work?",
    "options": [
      "During the first render before commit",
      "Only while the input is suspended",
      "Never, callback refs cannot store nodes",
      "After mount commit has attached the input and invoked the callback with the DOM node"
    ],
    "correctIndex": 3,
    "explanation": "Callback refs run during commit with the DOM node, so after mount the saved node can be focused imperatively.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "events"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Parent holds text state and passes value plus onChange to an input; a Preview sibling receives the same text. After typing 'hi', what does Preview show?",
    "options": [
      "An empty preview until submit",
      "hi, because both children read the single lifted state in the parent",
      "Only the last keystroke character",
      "An error, because siblings cannot share props"
    ],
    "correctIndex": 1,
    "explanation": "Lifting text to the common parent gives the input and preview one source of truth, updated through the callback prop.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "An input has defaultValue 'first'. The user types 'typed', then the parent re-renders with defaultValue 'second'. What is displayed?",
    "options": [
      "second, overwritten by the new default",
      "first, reset by React",
      "Nothing, because controlled and uncontrolled conflict",
      "typed, because uncontrolled fields keep DOM-owned value after mount"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue seeds only the initial mount. Once mounted, the uncontrolled DOM field ignores later defaultValue changes.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "After one click, what text appears?\n\n```\nfunction C() {\n  const [colors, setColors] = useState(['red','blue','green']);\n  return <button onClick={() => setColors(colors.filter(c => c !== 'red'))}>{colors.join(',')}</button>;\n}\n```",
    "options": [
      "red,blue,green",
      "red,green",
      "blue,green",
      "green,blue"
    ],
    "correctIndex": 2,
    "explanation": "filter returns a new array without red, and the next render joins the remaining colors.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const next = [...items]; next.push('z'); setItems(next); — what text renders if items started as ['a']?",
    "options": [
      "a only, because push mutated a copy invisibly",
      "z only, because push replaces the array",
      "An error, because push is forbidden on copies",
      "a,z, because next is a new array containing the pushed value"
    ],
    "correctIndex": 3,
    "explanation": "Spreading first creates a new array, so pushing into that copy and setting it as state is a valid immutable update.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "An effect sets an interval that logs 'tick' every second and cleans it up on unmount. The component unmounts at 0.5s. What is logged afterwards?",
    "options": [
      "Nothing, because cleanup clears the interval before its first tick",
      "tick every second forever",
      "One final tick during unmount",
      "An error from clearing a timer"
    ],
    "correctIndex": 0,
    "explanation": "The cleanup runs on unmount and clears the interval, preventing any later callback from firing.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "useRef"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "This component stores a function as state using a lazy initializer. What text renders?\n\n```\nfunction C() {\n  const [produce] = useState(() => () => 'made');\n  return <p>{produce()}</p>;\n}\n```",
    "options": [
      "made, by calling the stored function produce",
      "An empty paragraph, because functions are not renderable",
      "The source code of the function",
      "An error, because state cannot hold functions"
    ],
    "correctIndex": 0,
    "explanation": "The outer arrow is the lazy initializer, so state holds the inner function. Calling it during render produces 'made'.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "jsx"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Is this paragraph hidden?\n\n```\n<p hidden={false}>Visible</p>\n```",
    "options": [
      "Yes, because any hidden prop hides the element",
      "An error, because hidden must be a string",
      "Only in a form",
      "No. hidden is false, so the paragraph is visible"
    ],
    "correctIndex": 3,
    "explanation": "React passes the boolean through to the hidden attribute. false means the attribute is absent, so the content shows.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "What text does this div contain?\n\n```\nfunction C() {\n  return <div>{['A', 'B'].map(ch => ch)}</div>;\n}\n```",
    "options": [
      "A,B with a comma",
      "AB, the two strings rendered adjacent",
      "An error, because arrays need keys as text",
      "Only B, the last array item"
    ],
    "correctIndex": 1,
    "explanation": "Arrays of strings are valid children and render concatenated, even though element arrays normally need keys for reconciliation.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "lists-and-keys"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "How many extra DOM wrapper elements surround these terms?\n\n```\nfunction Terms() {\n  return <dl><><dt>Term</dt><dd>Definition</dd></></dl>;\n}\n```",
    "options": [
      "One div wrapper is added by React",
      "Two wrappers, one per child",
      "A span around each term",
      "Zero. The fragment adds no element inside the dl"
    ],
    "correctIndex": 3,
    "explanation": "Fragments render only their children, so dt and dd sit directly inside the dl with no intermediate node.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Items a and b each keep a local count. b is incremented to 1, then the list order becomes [b, a] with the same keys. What count travels with b?",
    "options": [
      "1, because the keyed b instance keeps its state in its new position",
      "0, because reordering resets all state",
      "1 stays with the first position and now labels a",
      "An error, because keys cannot move"
    ],
    "correctIndex": 0,
    "explanation": "Stable keys let React match instances by key during reordering, so state follows the item identity rather than its index.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Typing updates q urgently with setQ and results non-urgently inside startTransition. While results are pending, what is already updated on screen?",
    "options": [
      "Neither text nor results, both wait",
      "The input text q, while the previous results list remains",
      "Only the results, text waits for them",
      "The page shows a fallback boundary"
    ],
    "correctIndex": 1,
    "explanation": "Keeping the keystroke update urgent keeps typing responsive. The expensive filtering is deferred as a transition so old results stay visible.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "forms"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "const deferred = useDeferredValue(q) feeds a slow filter while the input shows q. User has typed 'abc' but deferred still lags at 'ab'. What does the list filter by?",
    "options": [
      "abc immediately, because deferred values skip lags",
      "An empty string",
      "The input element itself",
      "ab, the previous deferred value, until React catches up"
    ],
    "correctIndex": 3,
    "explanation": "useDeferredValue returns the last rendered value until a re-render with the new value is ready, smoothing expensive updates behind urgent typing.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "An effect fetches for id with an AbortController and aborts in cleanup. When id changes quickly, what happens to the first request?",
    "options": [
      "Both requests race and the slower wins silently",
      "Cleanup aborts it before the effect for the new id starts a fresh request",
      "React cancels the component mount entirely",
      "The first request becomes the state for the new id"
    ],
    "correctIndex": 1,
    "explanation": "Aborting in cleanup prevents stale responses from overwriting newer data when dependencies change mid-flight.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "ref.current starts 0. The click handler does r.current += 1 and forces a tick state update. After one click, what number is displayed from r.current?",
    "options": [
      "0 forever, because refs can never be displayed",
      "1, because the forced re-render reads the mutated ref",
      "An error, because refs cannot be read in render",
      "2, because the handler ran twice"
    ],
    "correctIndex": 1,
    "explanation": "A re-render triggered by other state reads the current ref value. The ref mutation alone would not schedule that render.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "ListItems receives a function as children and calls it with each item. What does <ListItems items={['x','y']}>{n => <b>{n}</b>}</ListItems> render in a straightforward implementation?",
    "options": [
      "<b>x</b> and <b>y</b>, one element per item",
      "The function source as text",
      "Only x, because functions take one argument",
      "An error, because children must be elements"
    ],
    "correctIndex": 0,
    "explanation": "A function-as-child (render prop) pattern treats children as a callback that the parent invokes with each item.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "A select has value=\"blue\" and options red and blue, with onChange updating that state. Which option is shown selected?",
    "options": [
      "red, the first option always wins",
      "Neither, React selects both",
      "blue, because the select's value controls which option is selected",
      "An error, because select needs selected on option"
    ],
    "correctIndex": 2,
    "explanation": "In React the select element's value determines the selected option, rather than a selected attribute on the option element.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "What is usually the correct way to handle a value fully derived from props during render?",
    "options": [
      "Copy props into state and keep synchronizing them in an effect",
      "Store the derived value in a ref and read it during render",
      "Mutate the props object to add the derived field",
      "Compute it during render from current props/state rather than duplicating it into state"
    ],
    "correctIndex": 3,
    "explanation": "Derived values should be calculated from their inputs each render unless they are expensive, in which case useMemo can cache the calculation. Duplicating them into state creates synchronization bugs.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "How does the function-as-children (render props) pattern use children?",
    "options": [
      "Children must always be a DOM element in that pattern",
      "React automatically calls function children with state",
      "The function child is stored as component state",
      "The parent renders children as a function, passing data for the caller to turn into UI"
    ],
    "correctIndex": 3,
    "explanation": "Instead of rendering fixed markup, a component can invoke props.children(data) and let the caller decide the presentation.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Why does the exhaustive-deps lint rule ask effects to list every reactive value they read?",
    "options": [
      "Because React re-renders effects based on lint output",
      "Because dependency arrays are deep-compared by ESLint",
      "Because effects cannot read variables otherwise",
      "So the effect re-runs when those values change instead of closing over stale values"
    ],
    "correctIndex": 3,
    "explanation": "Effects capture the render's values. Listing reactive dependencies keeps the effect synchronized with the values it actually uses.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks-rules"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "In React 19, how does a function component receive a ref when the parent uses <input ref={myRef} /> forwarding through a custom Input?",
    "options": [
      "Only through forwardRef, which is now mandatory",
      "As a regular prop named ref passed to the function component",
      "As props.children",
      "As a DOM attribute that React strips"
    ],
    "correctIndex": 1,
    "explanation": "React 19 function components can receive ref as a normal prop, so custom components can forward it to a DOM element without the older forwardRef wrapper.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "components"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What does useImperativeHandle(ref, createHandle) customize?",
    "options": [
      "The component's props object",
      "The context Provider value",
      "The reducer dispatch actions",
      "The value exposed through a DOM element ref or forwarded ref object"
    ],
    "correctIndex": 3,
    "explanation": "It constrains which methods or properties a ref exposes, commonly to let a parent call focus or scroll through a component boundary.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "refs"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What happens when Component B is defined inside Component A's render body on every render?",
    "options": [
      "B keeps state because its name is unchanged",
      "B updates normally with no downside",
      "React sees a new component type each render and remounts B, losing its state",
      "React memoizes B automatically"
    ],
    "correctIndex": 2,
    "explanation": "Component identity is the function reference. Creating a new function per render makes reconciliation unmount the old subtree and mount a new one.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "A component returns an array of two elements without keys. What does React require?",
    "options": [
      "Arrays are invalid as component returns",
      "Only the first element needs a key",
      "Each element in a dynamic array needs a stable key, just as in a mapped list",
      "Keys are required only for DOM elements"
    ],
    "correctIndex": 2,
    "explanation": "Returned arrays are treated like lists of children, so static arrays of elements need keys for stable reconciliation across renders.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "lists-and-keys"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What happens if JSX renders a plain object as a child, such as <div>{user}</div> where user is an object?",
    "options": [
      "React throws an error because objects are not valid React children",
      "It renders [object Object] as text",
      "It JSON-stringifies the object",
      "It renders the object's keys"
    ],
    "correctIndex": 0,
    "explanation": "Only strings, numbers, elements, arrays, and empty values are valid children. Plain objects must be converted to data the UI explicitly renders.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "What value does the updater function passed to a state setter receive?",
    "options": [
      "The initial state from the first render",
      "Undefined until the next commit",
      "The DOM event that triggered the update",
      "The latest queued state for that Hook, after earlier updates in the batch"
    ],
    "correctIndex": 3,
    "explanation": "Functional updates run in queue order during the next render, each receiving the result produced by the updates before it.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "How can several independent state values be modeled cleanly in one function component?",
    "options": [
      "Only one useState call is allowed per component",
      "By storing everything in a ref",
      "With separate useState calls, each managing one value",
      "By using a single global variable outside React"
    ],
    "correctIndex": 2,
    "explanation": "Multiple useState Hooks are idiomatic; each call corresponds to a stable Hook slot regardless of how many other Hooks the component uses.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "In React, what does the onChange handler of a text input correspond to at each keystroke?",
    "options": [
      "The native input event, fired continuously as the value changes",
      "The native change event, which fires only on blur",
      "A submit event for the whole form",
      "A render event after commit"
    ],
    "correctIndex": 0,
    "explanation": "React's onChange follows the modern input event semantics, not the classic blur-only change event, so controlled fields update per keystroke.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Why can a parent not set a file input's value prop to a chosen local path?",
    "options": [
      "Because React forbids file inputs entirely",
      "Because value only accepts numbers",
      "File inputs are uncontrolled for security; the user-selected files cannot be assigned a programmatic path",
      "Because setting value would make it a checkbox"
    ],
    "correctIndex": 2,
    "explanation": "Browsers deliberately prevent scripts from setting file input values. React leaves these fields uncontrolled and reads selected files from the DOM or event.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "How does an uncontrolled form commonly read submitted values in React?",
    "options": [
      "Only through useState, which React creates automatically",
      "Through props.children values",
      "Through document.getElementById being required",
      "Through refs attached to the inputs inside the submit handler"
    ],
    "correctIndex": 3,
    "explanation": "Uncontrolled fields keep their values in the DOM. A ref lets the submit handler read the current values without tracking every keystroke in state.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Where must a key be placed when a map returns a custom row component?",
    "options": [
      "Inside the row component's first element only",
      "On the parent ul only",
      "Nowhere, keys are inferred from component names",
      "On the component element created in the map, not inside that component's own root"
    ],
    "correctIndex": 3,
    "explanation": "Keys belong at the creation site in the list so React can match sibling instances. A key inside the child does not identify it among siblings.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "components"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What error or warning arises from trying to pass props to the shorthand fragment <>?</",
    "options": [
      "It silently attaches props to every child",
      "The shorthand syntax accepts no attributes, so extra props are a syntax-level mistake",
      "React converts it to a div with those props",
      "Only key is accepted on shorthand fragments"
    ],
    "correctIndex": 1,
    "explanation": "Only the explicit <Fragment> form can accept props such as key. The <> shorthand is purely a no-wrapper grouping syntax.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "How can a Client Component receive a Server Component as children without importing the server component into client code?",
    "options": [
      "The client component imports and executes server code",
      "The Server Component is rendered on the server and passed down as already-created children elements",
      "The server component's source is serialized as functions",
      "The boundary directive converts it automatically"
    ],
    "correctIndex": 1,
    "explanation": "Composition across the boundary passes rendered elements as props. The client wrapper receives finished UI without running server-only code.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "composition"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What naming and placement convention makes a reusable Hook recognizable to React tooling and the Rules of Hooks?",
    "options": [
      "Any helper function with useState inside counts automatically",
      "Its name starts with 'use' and it is called at the top level of components or other Hooks",
      "It must return JSX to be a Hook",
      "It must be declared inside a class component"
    ],
    "correctIndex": 1,
    "explanation": "The use prefix signals a Hook to linters and Fast Refresh tooling. Custom Hooks may call other Hooks but must follow the same top-level rules.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What is the safe pattern for remembering the previous prop value for comparison after commit?",
    "options": [
      "Assign ref.current during render on every pass",
      "Read a ref that was never updated",
      "Store it in a ref updated inside useEffect, then compare during the next render",
      "Compare against state updated during render"
    ],
    "correctIndex": 2,
    "explanation": "Updating a ref in an effect keeps render pure while recording the last committed prop for later comparison.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "What DOM operation can a ref enable in an effect after layout is committed?",
    "options": [
      "Reading props before the component renders",
      "Triggering a re-render by mutation alone",
      "Measuring elements with getBoundingClientRect to position overlays",
      "Serializing the component tree"
    ],
    "correctIndex": 2,
    "explanation": "Refs give imperative access to mounted DOM nodes, so effects can measure or focus them after React commits them.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useEffect"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Is useMemo allowed to discard its cache and recompute even when dependencies are unchanged?",
    "options": [
      "Yes. React may discard cached values, for example to free memory inactive trees",
      "No. The cache becomes a permanent guarantee",
      "Only on the first render",
      "Only when dependencies are objects"
    ],
    "correctIndex": 0,
    "explanation": "useMemo is a performance hint, not a semantic guarantee. Code must remain correct if the factory runs more often than expected.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "How should dependencies for useCallback be chosen?",
    "options": [
      "List the reactive values the callback reads, so it is recreated exactly when its behavior would change",
      "Always use an empty array for performance",
      "Include only props, never state",
      "Copy the wrapped component's key"
    ],
    "correctIndex": 0,
    "explanation": "A callback identity is stable while its listed dependencies stay equal. Omitting a read value makes it capture stale data.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks-rules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "When is useReducer usually a better fit than several useState calls?",
    "options": [
      "When state transitions are complex or interdependent and several actions update related fields",
      "Whenever any state changes at all",
      "Only for server components",
      "Only when no effects exist"
    ],
    "correctIndex": 0,
    "explanation": "A reducer centralizes transition logic for related state, making action-driven updates easier to reason about than scattered boolean setters.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "A Provider re-renders but passes the exact same value reference. What can React do for a memoized consumer using useContext?",
    "options": [
      "It can bail that consumer out if context has not changed and its other props are equal",
      "It always remounts every consumer",
      "It throws because values must change",
      "It deep-clones the value before comparison"
    ],
    "correctIndex": 0,
    "explanation": "Context propagations are checked by value identity. Unchanged context lets React skip consumers whose props also bail out.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Why must identical useId calls in the same server tree and hydration tree match up?",
    "options": [
      "Because ids are stored in localStorage",
      "Because React compares ids to generate keys",
      "Hydration relies on stable deterministic ids so client markup matches server HTML",
      "Because CSS requires matching ids"
    ],
    "correctIndex": 2,
    "explanation": "useId is deterministic for a given tree position, allowing server-rendered attributes to line up with the hydration render.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "How does the standalone startTransition function differ from the Hook form useTransition?",
    "options": [
      "It only works in class components",
      "It forces synchronous rendering",
      "It replaces Suspense boundaries",
      "It starts a transition update without exposing an isPending flag"
    ],
    "correctIndex": 3,
    "explanation": "Importing startTransition transitions an update while useTransition additionally reports whether any transition is still pending.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What does useDeferredValue return on the very first render?",
    "options": [
      "The initial value passed to it",
      "Undefined until a transition finishes",
      "The previous screen's value",
      "A promise for the new value"
    ],
    "correctIndex": 0,
    "explanation": "Before any update there is nothing to lag behind, so the first render returns the value itself; lag only appears when the input changes faster than rendering.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Why is calling useState inside a useEffect callback forbidden?",
    "options": [
      "Because effects run on the server",
      "Because useState is unavailable after mount",
      "Hooks may only be called at the top level of a component or custom Hook, not inside callbacks",
      "Because callbacks cannot receive arguments"
    ],
    "correctIndex": 2,
    "explanation": "Effect callbacks execute after render, so Hook calls there would violate the stable call-order contract.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useEffect"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "In development Strict Mode, React may double-render a component and discard one result. Why is that safe only for pure renders?",
    "options": [
      "A pure render's discarded output has no side effects, so repeating it changes nothing observable",
      "Because the DOM is committed twice in production too",
      "Because discarded renders still run effects",
      "Because state resets between the two renders"
    ],
    "correctIndex": 0,
    "explanation": "Double rendering is a development check for impurity. Side effects belong in events or effects so they are not duplicated by discarded work.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "A component at the same position keeps its type and key while receiving new props. What happens to its state?",
    "options": [
      "State resets whenever props change",
      "State is merged with the props object",
      "The component remounts silently",
      "State is preserved, even though props update for the next render"
    ],
    "correctIndex": 3,
    "explanation": "Reconciliation preserves the instance when type and key match, so only the new props change; previously stored state remains.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "How do Fiber lanes relate to concurrent priorities?",
    "options": [
      "All updates share one lane in insertion order",
      "Urgent updates get higher-priority lanes and can interrupt lower-priority transition work",
      "Lanes assign CSS z-index under concurrent mode",
      "Priorities only apply to server rendering"
    ],
    "correctIndex": 1,
    "explanation": "Lanes encode update priority so React can schedule important input work ahead of deferrable background rendering.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "React 18 creates one commit for two setState calls inside a setTimeout callback. Which feature caused that?",
    "options": [
      "Automatic batching across timeouts, promises, and native handlers",
      "A manual flushSync call by the browser",
      "Strict Mode double-invoking the timeout",
      "Suspense delaying the timer"
    ],
    "correctIndex": 0,
    "explanation": "React 18 batches updates in all contexts by default, grouping scheduled updates into a single render instead of flushing each one.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Which development checks does Strict Mode perform beyond double effects?",
    "options": [
      "It double-submits forms",
      "It runs production builds twice",
      "It disables Fast Refresh",
      "It double-invokes render, state initializers, and updater functions to surface impurity"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode intentionally repeats pure-function phases in development to expose mutation, randomness, and other unsafe patterns.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "A portal is rendered under a ThemeProvider in React but appended to document.body. Which theme does a useContext consumer inside the portal see?",
    "options": [
      "The React ancestors' theme, because context follows the component tree",
      "The body's parent context",
      "No theme, because portals exit the tree",
      "A newly created default context"
    ],
    "correctIndex": 0,
    "explanation": "Portals change DOM placement, not React hierarchy, so context and event bubbling continue through the logical tree.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "context"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What is the resetKeys pattern for error boundaries?",
    "options": [
      "Keys that React automatically generates after errors",
      "CSS classes applied to fallback UI",
      "Passing changing keys such as a retry counter that remounts the boundary and clears its error state",
      "Keys stored on the thrown error object"
    ],
    "correctIndex": 2,
    "explanation": "When reset keys change, React remounts the boundary subtree, giving children a fresh attempt after the underlying problem is fixed.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Why must a suspending data promise be cached instead of created fresh during render?",
    "options": [
      "Because promises cannot be created in components",
      "A new promise each render would suspend forever instead of reusing the pending or resolved resource",
      "Because React serializes promises to HTML",
      "Because fresh promises always reject"
    ],
    "correctIndex": 1,
    "explanation": "Suspense integrations hand React the same pending promise until it settles. Recreating it per render restarts the wait indefinitely.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What does preloading a lazy component before it renders accomplish?",
    "options": [
      "It executes the component on the server immediately",
      "It removes the need for a Suspense boundary forever",
      "It starts the dynamic import earlier so less suspension time remains when the component is actually rendered",
      "It inlines the chunk into the main bundle"
    ],
    "correctIndex": 2,
    "explanation": "Triggering the import ahead of rendering warms the cache; React.lazy still suspends until the module has resolved.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "createContext({ user: null, login: () => {} }) has no Provider above a consumer that destructures a different shape. What is the likely symptom?",
    "options": [
      "React automatically merges the shapes",
      "The consumer renders the login function as text",
      "A compile error in every case",
      "Undefined fields or runtime errors, because the default does not match the expected context shape"
    ],
    "correctIndex": 3,
    "explanation": "The default value is only a fallback shape. If its shape differs from what consumers expect, missing fields appear as undefined at runtime.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "An inline callback ref (node => save(node)) is recreated every render. What happens on each commit when its identity changes?",
    "options": [
      "Nothing; callback refs run only on mount",
      "The DOM node is recreated each time",
      "React runs the previous callback's cleanup (or null call) and then the new callback with the node",
      "React warns and ignores ref callbacks"
    ],
    "correctIndex": 2,
    "explanation": "Changing callback identity tells React the ref attachment changed, so it detaches the old callback and attaches the new one.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Why should state be colocated near the components that use it instead of always lifted to the root?",
    "options": [
      "Because root state cannot be passed down",
      "Local state re-renders fewer components, and ownership stays with the closest common ancestor",
      "Because React limits state to one component",
      "Because colocated state is shared globally"
    ],
    "correctIndex": 1,
    "explanation": "State should live at the lowest common owner of its consumers. Lifting everything to the root makes unrelated subtrees re-render together.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What makes a controlled component's displayed value unable to diverge from its state?",
    "options": [
      "The browser locks the field",
      "React reads the DOM once per second",
      "The value attribute becomes read-only HTML",
      "React re-renders the value prop from state on every commit, overwriting DOM edits"
    ],
    "correctIndex": 3,
    "explanation": "In a controlled field the DOM value is always reapplied from state, so any change must flow through the handler back into state.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "state"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "What is structural sharing in immutable state updates?",
    "options": [
      "All objects are deep-cloned on every update",
      "State is stored in a binary tree on disk",
      "React merges old and new objects automatically",
      "Unchanged branches keep their references while only changed paths get new objects"
    ],
    "correctIndex": 3,
    "explanation": "Spreading only along the changed path preserves references elsewhere, letting shallow comparisons skip untouched subtrees.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "memoization"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "A memo wrapper keeps re-rendering because children is recreated. How can the parent preserve the child element identity?",
    "options": [
      "Create the element once, for example in a variable outside the render path or with useMemo",
      "Pass children as a string instead",
      "Wrap children in a Fragment",
      "Add a key to the wrapper"
    ],
    "correctIndex": 0,
    "explanation": "If the exact same element object is passed each time, shallow prop comparison sees children as unchanged and memo can bail out.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Why can't an ordinary function defined in a Server Component be passed as a prop to a Client Component?",
    "options": [
      "Functions are banned by the browser",
      "Client Components cannot receive props",
      "React.lazily serializes closures",
      "Only serializable values cross the boundary; closing over server state in a plain function cannot be transferred"
    ],
    "correctIndex": 3,
    "explanation": "The server sends rendered UI and serializable props to the client. Plain closures do not survive that serialization (Server Actions are the special exception).",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "props"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What advantage do Server Components have for data access?",
    "options": [
      "They can directly query databases and backend services without exposing credentials or an extra API layer",
      "They run in the visitor's browser privately",
      "They cache data in localStorage automatically",
      "They remove the need for loading states everywhere"
    ],
    "correctIndex": 0,
    "explanation": "Server Components execute where secrets and data sources live, so they can fetch at the source and pass only results to the client.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "What does renderToPipeableStream give an SSR server beyond renderToString?",
    "options": [
      "It returns only JSON",
      "It executes effects on the server",
      "It streams HTML chunks as they become ready, with Suspense fallbacks flushed first",
      "It hydrates the page without JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Streaming lets the shell and fallbacks reach the browser early while suspended sections stream in when ready.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does React do in production when hydration encounters mismatched text it cannot reconcile in development-style recovery?",
    "options": [
      "It keeps server text and ignores client state",
      "It submits a form to fix the markup",
      "It converts the tree to a portal",
      "It discards the mismatched server-rendered subtree and client-renders that content"
    ],
    "correctIndex": 3,
    "explanation": "Hydration expects server and client trees to match. Unrecoverable mismatches cause React to throw away and re-render the affected server content on the client.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What is the narrow legitimate use of suppressHydrationWarning on an element?",
    "options": [
      "Fixing all mismatches throughout the subtree",
      "Silencing warnings for an intentionally different text or attribute value at that one node, such as a timestamp",
      "Disabling hydration globally",
      "Making mismatched trees match"
    ],
    "correctIndex": 1,
    "explanation": "The warning suppression applies to that element's own text or attributes only; it does not reconcile children or hide structural mismatches.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "rendering"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "During Vite development with React Fast Refresh, you edit a button label in a component that holds a counter. What usually happens to the counter?",
    "options": [
      "The page always fully reloads and state resets",
      "The counter resets to its initializer",
      "The label updates while the counter state is preserved when the edit stays within the component's render output",
      "Hot updates are disabled for stateful components"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh swaps updated component code in place and preserves compatible state, making iterative UI edits feel instant.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What question does React DevTools Profiler's 'why did this render' information help answer?",
    "options": [
      "Which props, state, hooks, or context changes caused a component to re-render",
      "Which server returned the HTML",
      "How many users visited the page",
      "Whether CSS is valid"
    ],
    "correctIndex": 0,
    "explanation": "DevTools can attribute renders to changed inputs, surfacing avoidable re-renders from unstable props or context values.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Why prefer role- or label-based queries and user-event interactions in component tests?",
    "options": [
      "Because CSS selectors are banned in React",
      "Because act cannot flush role queries",
      "Because test databases require ARIA",
      "They exercise the accessible interface real users rely on rather than implementation details"
    ],
    "correctIndex": 3,
    "explanation": "Querying by role and firing realistic pointer and keyboard sequences catches accessibility regressions and avoids brittle dependence on DOM structure.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Outer re-renders after Inner's counter reaches 3. Inner is defined inside Outer's body each render. What does Inner show after Outer's unrelated update?",
    "options": [
      "0, because a new Inner function identity remounts it with fresh state",
      "3, because Inner keeps state by name",
      "An error, because nested components are illegal",
      "Initial props only, then it crashes"
    ],
    "correctIndex": 0,
    "explanation": "Defining a component inside another creates a new type on every render, so React discards the old instance and its state.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "What happens when this renders?\n\n```\nfunction Shy({ on }) {\n  if (!on) return;\n  return <p>On</p>;\n}\n<Shy on={false} />\n```",
    "options": [
      "It renders an empty paragraph",
      "React throws an error because Shy returned undefined",
      "It renders the word undefined",
      "It keeps the previous On output"
    ],
    "correctIndex": 1,
    "explanation": "Returning nothing visible requires an explicit null. A bare return yields undefined, which React rejects as a component result.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "conditional-rendering"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "What happens when this renders where user is a plain object?\n\n```\nfunction Card({ user }) {\n  return <div>{user}</div>;\n}\n```",
    "options": [
      "It displays [object Object]",
      "React throws an error: objects are not valid as a React child",
      "It displays Ada from user.name",
      "It stringifies keys and values automatically"
    ],
    "correctIndex": 1,
    "explanation": "Objects must be unpacked into primitives or elements. React cannot render a raw object as a child.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What happens when this div renders?\n\n```\n<div>{() => 'text'}</div>\n```",
    "options": [
      "It displays text by calling the function",
      "It displays the function source",
      "React throws an error because functions are not valid as a React child",
      "It renders nothing safely"
    ],
    "correctIndex": 2,
    "explanation": "A function child is only meaningful when a parent component invokes it. DOM elements reject function children.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "children"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Starting at 0, one click runs setN(1), then setN(x => x + 1), then setN(x => x + 1). What number shows?",
    "options": [
      "1, because all updates read the snapshot 0",
      "3, because the direct update sets 1 and each updater adds one",
      "2, because the first call is ignored",
      "An error from mixing update forms"
    ],
    "correctIndex": 1,
    "explanation": "Queued updates apply in order: the value 1 replaces 0, then two functional increments each receive the latest queued result.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "A click schedules setTimeout(() => setN(n + 1)) twice, but the timeout version uses setN(v => v + 1) twice instead. Starting at 10, what shows after the timer?",
    "options": [
      "12, because each functional update receives the previously queued value",
      "11, because timers capture stale state only",
      "10, because timers cannot batch",
      "An error, because setters expire in timers"
    ],
    "correctIndex": 0,
    "explanation": "Functional updaters compose correctly even in asynchronous callbacks, unlike direct values captured from the render snapshot.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "id changes from 1 to 2, and the effect subscribes with cleanup unsubscribe(id). What is the log order around the change?",
    "options": [
      "subscribe 1, unsubscribe 1, subscribe 2",
      "subscribe 1, subscribe 2, unsubscribe 1",
      "unsubscribe 2, subscribe 2",
      "subscribe 1 only until unmount"
    ],
    "correctIndex": 0,
    "explanation": "On dependency change React runs the old cleanup before invoking the effect again with the new dependency.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "prevRef starts undefined and an effect copies value into it after each commit. When value changes 1 to 2, what does a render-time read of prevRef.current show during that render?",
    "options": [
      "1, the value committed by the previous effect",
      "2, because effects are copied before render",
      "undefined forever",
      "An error from reading refs"
    ],
    "correctIndex": 0,
    "explanation": "The ref still holds the previous committed value during render; the effect updates it to 2 only after this commit.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Factory returns a * b. Props change from a=2,b=3 to a=2,b=4 (only b changes), and deps are [a, b]. How many times does the factory run across mount plus that update?",
    "options": [
      "Twice, once per distinct dependency pair",
      "Once, because a is unchanged",
      "Three times, including a discarded render",
      "Zero times after mount"
    ],
    "correctIndex": 0,
    "explanation": "One listed dependency changed, so useMemo recomputes. It runs on mount and again for the changed pair.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "props"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "MemoChild receives onSave from useCallback(save, [id]). Parent state unrelated to id changes twice, then id changes. When does MemoChild re-render due to onSave identity?",
    "options": [
      "On every parent render",
      "Never, because functions compare by body",
      "Only after id changes, when useCallback returns a new function",
      "Only on mount"
    ],
    "correctIndex": 2,
    "explanation": "The callback identity stays stable while id is unchanged, so memo can bail out until the dependency changes.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Switch reducer handles 'next' (page + 1) and 'reset' (page = 1), starting at page 3. Dispatching next, next, reset leaves what page?",
    "options": [
      "3, because reset is ignored",
      "5, because reset only clears errors",
      "1, after reaching 5 and then resetting",
      "An error, because strings cannot be actions"
    ],
    "correctIndex": 2,
    "explanation": "Each dispatched action runs the reducer in order, and the final reset action sets page back to 1.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "A consumer is wrapped in memo but reads a context whose Provider value is a new object { theme: 'dark' } on every parent render. Parent re-renders with the same theme text. Does the consumer render again?",
    "options": [
      "Yes, because context changed by identity and bypasses memo",
      "No, memo blocks context updates",
      "Only if the consumer also has props",
      "It unmounts instead"
    ],
    "correctIndex": 0,
    "explanation": "useContext subscribes below memo: a new context value reference re-renders consumers even when the consumer component is memoized.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "memoization"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Header and Sidebar each call useOpen(). Header's toggle opens to true. What does Sidebar's useOpen value remain?",
    "options": [
      "true, shared through the Hook function",
      "undefined until Header unmounts",
      "false, because each Hook call owns independent state",
      "The same object reference as Header"
    ],
    "correctIndex": 2,
    "explanation": "Custom Hook state is per call site. Toggling one instance does not touch the other's useState.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "While a transition is filtering a large list, the UI shows pending ? 'Filtering…' : oldResults. What is visible while pending is true?",
    "options": [
      "A blank area with no previous results",
      "Only the word Filtering with no list possible",
      "Filtering… plus the previous results, until the transition commits",
      "An error boundary fallback"
    ],
    "correctIndex": 2,
    "explanation": "The pending flag signals unfinished transition work, so interfaces commonly keep the old results under a busy indication.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "A handler schedules setTimeout(() => { const [x] = useState(0); }). What happens when the timer fires?",
    "options": [
      "React throws a Hook error because Hooks cannot run inside callbacks",
      "It creates a nested component state",
      "It logs a harmless warning only",
      "The timer is ignored by React"
    ],
    "correctIndex": 0,
    "explanation": "Hooks are only valid during a component or custom Hook render. Calling one from a timer callback violates the Rules of Hooks.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "events"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Two Counters with local counts 5 (first) and 9 (second) are listed with key={index}. The order of their labels swaps to [second, first]. Which count stays with the first row position?",
    "options": [
      "9 moves to the first position with its label",
      "Both reset to 0 after reordering",
      "An error because index keys are banned",
      "5, because index keys keep state at the position rather than following the item"
    ],
    "correctIndex": 3,
    "explanation": "Index keys identify instances by position. Reordering data reuses the position's state with the new label rendered into it.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "The same position switches from <div> to <section> while a child Counter inside has count 4. After the switch with the same key, what does Counter show?",
    "options": [
      "4, because position and key are preserved",
      "An error, because section cannot contain div",
      "4 only if section has a key",
      "0, because changing element type remounts the subtree"
    ],
    "correctIndex": 3,
    "explanation": "Type changes discard the old fiber subtree regardless of key, so descendant state is initialized fresh.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "During mount, a map returns shorthand fragments without keys: items.map(x => <><dt>{x.t}</dt></>). What does React do?",
    "options": [
      "It throws a syntax error at runtime",
      "It auto-assigns index keys silently",
      "It removes the dt elements",
      "It renders the terms and warns that each child in a list should have a unique key"
    ],
    "correctIndex": 3,
    "explanation": "Runtime rendering succeeds, but React warns because unkeyed element lists need explicit keys for stable identity.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "A portal button is clicked and logs from a handler on its React parent div. The portal targets document.body. What log occurs?",
    "options": [
      "parent handler runs, because events bubble through the React tree",
      "No parent log; body handlers replace it",
      "Only a document handler can run",
      "The portal target div's siblings log"
    ],
    "correctIndex": 0,
    "explanation": "Portal children remain logical descendants, so synthetic events ascend through their React ancestors as usual.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "<ChildBad /> throws during render inside a class boundary with getDerivedStateFromError returning { failed: true }. What appears?",
    "options": [
      "A blank screen with the error propagating",
      "The boundary's fallback UI instead of ChildBad",
      "The error message as the sole text node",
      "ChildBad's partial output"
    ],
    "correctIndex": 1,
    "explanation": "Error boundaries catch descendant render errors and commit fallback UI in place of the crashing subtree.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LazyPanel suspends, then its import resolves. A Suspense fallback of 'Loading panel' was shown. After resolution, what is on screen?",
    "options": [
      "The loaded Panel content replacing the fallback",
      "Loading panel forever",
      "An error boundary message",
      "Both fallback and Panel stacked"
    ],
    "correctIndex": 0,
    "explanation": "Once the module resolves, React retries the suspended render and commits Panel in place of the fallback.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Widget.js default-exports Widget, but code does lazy(() => import('./Widget').then(m => ({ default: m.Widget }))). After loading, what happens?",
    "options": [
      "It fails to render Widget because m.Widget is undefined as the default component",
      "It renders Widget because the adapter renames it",
      "It falls back to named-export detection automatically",
      "React reads the file name instead"
    ],
    "correctIndex": 0,
    "explanation": "The adapter overwrites a valid default export with a nonexistent named one, so lazy receives an invalid component.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "jsx"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Code runs document.querySelector('#' + id) where id from useId() is ':r1:'. What is the likely result?",
    "options": [
      "It always selects the labelled input",
      "No match or an invalid-selector SyntaxError, because ':' starts a pseudo-class unless escaped",
      "React rewrites the selector safely",
      "It selects by component name"
    ],
    "correctIndex": 1,
    "explanation": "Generated id characters such as colons must be CSS-escaped for selectors. The unescaped colon is parsed as pseudo-class syntax.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "A Field uses useId for htmlFor and renders on the server with renderToString, then hydrates with the same tree. How do the server and client ids relate?",
    "options": [
      "They are independently random each side",
      "The client discards the server id",
      "The server id is empty",
      "They match, because useId is deterministic for the same tree position"
    ],
    "correctIndex": 3,
    "explanation": "Deterministic ids are the point of useId for SSR: identical trees generate identical ids, avoiding hydration mismatches.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Server HTML shows 'Welcome, guest' from localStorage-guarded code, but the first client render produces 'Welcome, Ada'. What does development hydration report?",
    "options": [
      "A silent success because text is similar",
      "A server syntax error",
      "Automatic merging of both strings",
      "A hydration mismatch warning and client recovery of that content"
    ],
    "correctIndex": 3,
    "explanation": "Different first-render text between server and client is a hydration mismatch; React warns and re-renders client content for the mismatched region.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "A running Vite app's Counter shows 4. You edit only its button label text and save. What updates with Fast Refresh?",
    "options": [
      "The new label appears and the counter stays 4",
      "The counter resets to 0 on every save",
      "The whole browser reloads because state changed",
      "Fast Refresh refuses to update stateful files"
    ],
    "correctIndex": 0,
    "explanation": "Fast Refresh preserves compatible component state while swapping the edited render code.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "In DevTools Profiler you click a button once and inspect the commit. What does the commit list reveal for that click?",
    "options": [
      "Only the server response time",
      "The contents of localStorage",
      "Which components rendered in that commit and how long the commit took",
      "CSS specificity calculations"
    ],
    "correctIndex": 2,
    "explanation": "Profiler records committed renders and their durations, letting you see the actual update cost of an interaction.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "A test awaits screen.findByText('Ready') after triggering a load. Why use findBy instead of getBy immediately?",
    "options": [
      "getBy can never find async text",
      "findBy forces a server render",
      "act is banned with findBy queries",
      "findBy retries until the element appears or times out, handling asynchronous rendering"
    ],
    "correctIndex": 3,
    "explanation": "findBy* queries poll with waitFor semantics, so they tolerate updates that arrive after the trigger.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "hooks"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Typing sets q directly and filters results inside startTransition. Right after a keystroke, what is consistent on screen?",
    "options": [
      "Old q and new results",
      "Both new q and filtered results instantly in all cases",
      "The new q in the input and the previous results still shown",
      "A Suspense fallback replacing the input"
    ],
    "correctIndex": 2,
    "explanation": "Urgent typing commits immediately while the expensive filter remains a transition that has not finished.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "q changed from 'pen' to 'pencil', but useDeferredValue(q) still returns 'pen' during a busy render. What does the deferred list filter contain?",
    "options": [
      "Items matching pencil immediately",
      "Items matching pen, until the deferred value catches up to pencil",
      "No items at all",
      "The whole unfiltered list"
    ],
    "correctIndex": 1,
    "explanation": "The rendered deferred value lags the urgent input value, so downstream work continues with the previous search text.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "After setOpen(true) inside flushSync, code reads listRef.current.scrollHeight. Which height is measured?",
    "options": [
      "The height after the open update has committed, including the new rows",
      "The height before React re-renders",
      "Zero until the next animation frame",
      "The server-rendered height"
    ],
    "correctIndex": 0,
    "explanation": "flushSync commits the update synchronously, so subsequent DOM reads observe the flushed layout.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "refs"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "A Promise.then callback sets count to 1 and label to 'done'. What single commit result does React 18 show?",
    "options": [
      "count 1 and label done together after one batched render",
      "count updates, label waits for another commit",
      "Neither updates until a timeout",
      "An error from updating in promises"
    ],
    "correctIndex": 0,
    "explanation": "Automatic batching groups updates scheduled in the same promise callback into one render.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "events"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "A pure App logs 'render' in its body. Wrapped in StrictMode in development, how many render logs occur for the initial mount?",
    "options": [
      "One render pass only",
      "Two render passes are logged before one commit",
      "Zero, Strict Mode hides render logs",
      "Four passes in production"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode double-invokes render functions in development to expose impurity, discarding one result.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "A React 19 callback ref returns () => console.log('bye'). On unmount, what logs?",
    "options": [
      "bye, from the returned cleanup function",
      "null, only the null-call convention still applies",
      "Nothing, cleanups are swallowed",
      "An error for returning a function"
    ],
    "correctIndex": 0,
    "explanation": "React 19 runs a callback ref's returned cleanup on detach instead of relying solely on calling the callback with null.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "An inline ref callback logs 'on' for a node and 'off' for null, with no cleanup returned. The component re-renders with a new callback identity. What sequence logs around that re-render?",
    "options": [
      "on only once at mount",
      "Nothing, identity changes are ignored",
      "off only with no reattach",
      "off then on, as React detaches the old callback and attaches the new one"
    ],
    "correctIndex": 3,
    "explanation": "When callback identity changes, React calls the previous ref with null and the new ref with the node during commit.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Wrap uses Children.only(props.children) around two span children. What happens at render?",
    "options": [
      "It renders the first span",
      "It joins both spans",
      "React throws because Children.only expects exactly one child",
      "It returns an array of two"
    ],
    "correctIndex": 2,
    "explanation": "Children.only asserts a single child node and throws when given zero or multiple children.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Handlers object is { value: 'typed', onChange: save }. Code renders <input value=\"fixed\" {...handlers} />. What controls the field?",
    "options": [
      "The earlier literal props always win",
      "The spread later props, so value is 'typed' and onChange is save",
      "React errors on duplicate value sources",
      "The field becomes uncontrolled"
    ],
    "correctIndex": 1,
    "explanation": "Spread order matters: attributes after the spread override earlier ones, and vice versa when the order is reversed.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "forms"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "What text appears in <div>{flag}{false}{'A'}{true}{'B'}</div> when flag is true?",
    "options": [
      "truefalseABtrue",
      "AB, because boolean children render nothing",
      "ABtrue",
      "An error from mixing booleans"
    ],
    "correctIndex": 1,
    "explanation": "True and false children are ignored by the renderer, leaving only the string children.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "items is empty and the code is <section>{items.length && <List />}</section>. What does the section contain?",
    "options": [
      "Nothing, because the expression is falsy",
      "Only the fallback word empty",
      "An error from && with arrays",
      "The number 0 as visible text, because 0 is a rendered child"
    ],
    "correctIndex": 3,
    "explanation": "When the left operand is 0, && evaluates to 0 and React renders that number instead of the element.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Which style object produces opacity 0.5 and z-index 10 without px suffixes?\n\n```\n<div style={{ opacity: 0.5, zIndex: 10 }} />\n```",
    "options": [
      "Both become 0.5px and 10px",
      "React treats opacity and zIndex as unitless numeric properties",
      "React rejects numeric style values",
      "They are converted to class names"
    ],
    "correctIndex": 1,
    "explanation": "Known unitless CSS properties accept bare numbers in React style objects, while dimensional properties gain px automatically.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "A controlled textarea has value={bio} and onChange updating bio. The user types 'a' then 'b'. What shows in the preview bound to bio?",
    "options": [
      "Only b, because controlled values replace from props",
      "ba, because events reverse",
      "Nothing until blur",
      "ab, accumulated through two state updates"
    ],
    "correctIndex": 3,
    "explanation": "Each keystroke flows through onChange into state, and the controlled textarea re-renders with the accumulated string.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "An uncontrolled name input has ref={nameRef}. On submit the handler reads nameRef.current.value. If the user typed 'Sam', what is saved?",
    "options": [
      "The initial defaultValue of '' always",
      "A state value React creates automatically",
      "Undefined because refs cannot be read",
      "Sam, read directly from the DOM node at submit time"
    ],
    "correctIndex": 3,
    "explanation": "Reading ref.current in an event handler gets the live DOM value without tracking keystrokes in state.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Keyed Fragment rows each contain a Counter with its own count and are reordered. A row whose Counter reached 7 moves from second to first. Where is the 7?",
    "options": [
      "Moved to whichever row is second after sorting",
      "Still inside that row's Counter, now displayed first",
      "Lost because fragments reset state",
      "Copied to the other Counter"
    ],
    "correctIndex": 1,
    "explanation": "The keyed fragment identifies the row instance, so its descendant Counter state travels through the reorder.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "memo reads arePropsEqual(prev, next) { return prev.id === next.id; } and label changes from 'old' to 'new' with the same id. What label does the skipped render keep showing?",
    "options": [
      "new, because comparisons cannot skip updates",
      "An error from custom comparisons",
      "Both labels alternating",
      "old, deliberately suppressed by the custom comparison"
    ],
    "correctIndex": 3,
    "explanation": "Returning true declares props equal, so React reuses previous output and the changed label is ignored by design of that comparison.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Provider value is useMemo(() => ({ theme }), [theme]) and a memo consumer reads it. An unrelated provider state change re-renders the provider. Does the memo consumer bail out?",
    "options": [
      "No, context always forces consumers on provider renders",
      "Yes, if its own props are also equal, because the context value reference is unchanged",
      "It unmounts and remounts",
      "Only in Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Memoizing the Provider value preserves identity across unrelated renders, allowing memoized consumers to skip.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "memoization"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Parent stores childElement = useMemo(() => <Badge />, []) and passes it into memo Wrapper. Parent state changes twice. How often does Badge render?",
    "options": [
      "Once at mount, because Wrapper receives the identical element and bails out",
      "Three times, once per parent render",
      "Twice because of Strict Mode only",
      "Never after mount in production"
    ],
    "correctIndex": 0,
    "explanation": "Preserving the element object keeps Wrapper's children prop Object.is-equal, so memo can skip the subtree.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "async Page awaits a database query and returns <p>{title}</p> beside a ClientButton. Which statement is true in an RSC framework?",
    "options": [
      "Page runs in the browser with database credentials",
      "ClientButton must be imported on the server to hydrate",
      "Page runs on the server with direct data access; ClientButton handles interaction in the browser",
      "Both components execute only on the server"
    ],
    "correctIndex": 2,
    "explanation": "Server Components fetch and render on the server, while marked client leaves receive props and provide interactivity.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "renderToString(<App />) renders App whose effect logs 'effect'. What is true of the returned HTML and the log?",
    "options": [
      "The effect logs before HTML is produced",
      "The HTML is empty until hydration",
      "The effect runs twice",
      "The HTML contains App markup and the effect does not run on the server"
    ],
    "correctIndex": 3,
    "explanation": "Effects are client-side synchronizations; server rendering produces markup without committing effects.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "A test wraps a counter click in act(() => { fireEvent.click(button); }) and then asserts text 1. Why does the assertion pass reliably?",
    "options": [
      "fireEvent renders on the server",
      "Assertions trigger hydration",
      "React batches across test files",
      "act flushed the click's state update before the assertion"
    ],
    "correctIndex": 3,
    "explanation": "Wrapping interactions in act ensures pending updates and effects settle before assertions inspect the DOM.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "batching"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "An uncontrolled input uses key={userId} and defaultValue=''. The user types 'hello', then userId changes. What does the remounted input show?",
    "options": [
      "An empty field, because the new key mounts a fresh DOM input",
      "hello retained via defaultValue change",
      "An error from changing keys",
      "hello because keys merge values"
    ],
    "correctIndex": 0,
    "explanation": "Changing the key creates a new input instance initialized from defaultValue, discarding the previous DOM-owned text.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "forms"
    ]
  }
];
