/**
 * questions.js
 * Question bank for JS Quiz Lab.
 * 3 categories × 3 difficulties × 10 questions = 90 total.
 * Each combo covers 7-8 distinct topics. Some topics have multiple questions.
 *
 * Each question:
 *   category    — 'javascript' | 'react' | 'node'
 *   topic       — specific concept being tested
 *   difficulty  — 'easy' | 'medium' | 'hard'
 *   question    — question text (supports `code` and \n)
 *   options     — array of 4 options
 *   correct     — index (0-3) of correct answer
 *   explanation — shown after answering (supports `code`)
 */

export const quizQuestions = [
  /* ====================================================================
     JAVASCRIPT - EASY (10 questions)
     Topics: Variables, Data Types, Arrays, DOM, ES6, Promises, Loops
     ==================================================================== */
  {
    category: "javascript", topic: "Variables", difficulty: "easy",
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "static"],
    correct: 1,
    explanation: "`let` is block-scoped and reassignable. `const` is block-scoped but cannot be reassigned. `var` is function-scoped and hoisted."
  },
  {
    category: "javascript", topic: "Data Types", difficulty: "easy",
    question: "Which of the following is NOT a primitive data type in JavaScript?",
    options: ["string", "boolean", "object", "number"],
    correct: 2,
    explanation: "Primitives are: string, number, boolean, null, undefined, symbol, bigint. Object is a reference type."
  },
  {
    category: "javascript", topic: "Arrays", difficulty: "easy",
    question: "Which method adds an element to the END of an array?",
    options: ["unshift()", "push()", "shift()", "concat()"],
    correct: 1,
    explanation: "`push()` appends to the end. `unshift()` adds to the start. `shift()` removes from the start. `concat()` returns a new merged array."
  },
  {
    category: "javascript", topic: "DOM", difficulty: "easy",
    question: "Which method selects an element by its ID?",
    options: ["document.querySelector('.id')", "document.getElementById('id')", "document.findById('id')", "document.getElement('id')"],
    correct: 1,
    explanation: "`getElementById` is the direct method. You can also use `querySelector('#id')` with the # prefix."
  },
  {
    category: "javascript", topic: "ES6", difficulty: "easy",
    question: "Which is the correct template literal syntax for interpolation?",
    options: ["`Hello ${name}`", "'Hello ${name}'", "\"Hello {name}\"", "// Hello name //"],
    correct: 0,
    explanation: "Template literals use backticks (`) and `${}` for interpolation. They also support multi-line strings."
  },
  {
    category: "javascript", topic: "Promises", difficulty: "easy",
    question: "What are the three states of a Promise?",
    options: ["start, middle, end", "pending, fulfilled, rejected", "init, success, error", "waiting, done, failed"],
    correct: 1,
    explanation: "A Promise starts as `pending`, then settles to either `fulfilled` (resolved) or `rejected`."
  },
  {
    category: "javascript", topic: "Loops", difficulty: "easy",
    question: "Which is valid for-loop syntax?",
    options: ["for (i = 0; i < 5; i++)", "loop (i = 0; i < 5)", "for i in 5", "iterate(5)"],
    correct: 0,
    explanation: "The classic for loop: `for (init; condition; update)`. JavaScript also has for...of, for...in, while, and do...while."
  },
  {
    category: "javascript", topic: "Variables", difficulty: "easy",
    question: "Which keyword declares a constant variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correct: 2,
    explanation: "`const` declares a block-scoped variable that cannot be reassigned. However, if the const is an object, its properties can be mutated."
  },
  {
    category: "javascript", topic: "Arrays", difficulty: "easy",
    question: "Which method removes the FIRST element of an array?",
    options: ["pop()", "shift()", "unshift()", "splice()"],
    correct: 1,
    explanation: "`shift()` removes the first element. `pop()` removes the last. `unshift()` adds to the front."
  },
  {
    category: "javascript", topic: "Data Types", difficulty: "easy",
    question: "What does `typeof null` return in JavaScript?",
    options: ["'null'", "'object'", "'undefined'", "'number'"],
    correct: 1,
    explanation: "Due to a historical bug, `typeof null` returns 'object'. This is a quirk of the language that cannot be fixed without breaking existing code."
  },

  /* ====================================================================
     JAVASCRIPT - MEDIUM (10 questions)
     Topics: Variables, Functions, Arrays, Objects, Loops, ES6, Promises
     ==================================================================== */
  {
    category: "javascript", topic: "Variables", difficulty: "medium",
    question: "What is the output?\n\nconsole.log(x);\nvar x = 5;",
    options: ["5", "undefined", "ReferenceError", "null"],
    correct: 1,
    explanation: "`var` declarations are hoisted to the top of their scope but the assignment is not. So `x` exists but is `undefined` when logged."
  },
  {
    category: "javascript", topic: "Functions", difficulty: "medium",
    question: "What is a closure?",
    options: ["A function with no name", "A function bundled with its surrounding lexical environment", "A function that runs immediately", "A function that returns another function"],
    correct: 1,
    explanation: "A closure gives a function access to its outer lexical scope, even after the outer function has returned."
  },
  {
    category: "javascript", topic: "Arrays", difficulty: "medium",
    question: "What does [1, 2, 3].map(x => x * 2) return?",
    options: ["[2, 4, 6]", "[1, 2, 3]", "6", "TypeError"],
    correct: 0,
    explanation: "`map()` returns a new array with the callback applied to each element. The original array is unchanged."
  },
  {
    category: "javascript", topic: "Objects", difficulty: "medium",
    question: "What does Object.keys({a: 1, b: 2}) return?",
    options: ["['a', 'b']", "[1, 2]", "{'a', 'b'}", "['a: 1', 'b: 2']"],
    correct: 0,
    explanation: "`Object.keys()` returns an array of the object's own enumerable property keys, as strings."
  },
  {
    category: "javascript", topic: "Loops", difficulty: "medium",
    question: "What does `for...in` iterate over?",
    options: ["Array values", "Object enumerable property keys", "Iterables like Map and Set", "Only numeric indices"],
    correct: 1,
    explanation: "`for...in` iterates over enumerable property keys (strings). For values of iterables like arrays, use `for...of` instead."
  },
  {
    category: "javascript", topic: "ES6", difficulty: "medium",
    question: "What does `const { a, b } = obj` do?",
    options: ["Creates an object with properties a and b", "Extracts a and b from obj into variables", "Adds a and b to obj", "Throws a syntax error"],
    correct: 1,
    explanation: "Object destructuring extracts properties `a` and `b` from `obj` into standalone variables of the same name."
  },
  {
    category: "javascript", topic: "Promises", difficulty: "medium",
    question: "When does Promise.all() reject?",
    options: ["When all promises reject", "When any single promise rejects", "Never", "When the first promise resolves"],
    correct: 1,
    explanation: "`Promise.all()` rejects as soon as ANY input promise rejects, with that rejection reason. It only resolves when ALL promises resolve."
  },
  {
    category: "javascript", topic: "Functions", difficulty: "medium",
    question: "What is the main difference between arrow functions and regular functions regarding `this`?",
    options: ["Arrow functions don't have `this`", "Arrow functions inherit `this` from the surrounding scope", "Regular functions don't have `this`", "There is no difference"],
    correct: 1,
    explanation: "Arrow functions do not bind their own `this`; they capture the `this` value of the enclosing lexical context."
  },
  {
    category: "javascript", topic: "Objects", difficulty: "medium",
    question: "What does the spread operator `{...obj}` do?",
    options: ["Deletes the object", "Merges an object into an array", "Creates a shallow copy of the object", "Returns the object keys"],
    correct: 2,
    explanation: "The spread operator creates a shallow copy of an object's enumerable own properties into a new object."
  },
  {
    category: "javascript", topic: "Promises", difficulty: "medium",
    question: "How do you chain multiple Promises?",
    options: ["Using a for-loop", "By returning a new Promise inside `.then()`", "Using `Promise.chain()`", "By calling `await` multiple times in parallel"],
    correct: 1,
    explanation: "You can chain Promises by returning a value or another Promise inside a `.then()` callback, which passes the result to the next `.then()`."
  },

  /* ====================================================================
     JAVASCRIPT - HARD (10 questions)
     Topics: Data Types, Functions, Arrays, Async/Await, ES6, Loops, DOM
     ==================================================================== */
  {
    category: "javascript", topic: "Data Types", difficulty: "hard",
    question: "What is the result of: 0.1 + 0.2 === 0.3?",
    options: ["true", "false", "TypeError", "NaN"],
    correct: 1,
    explanation: "Floating-point arithmetic introduces tiny errors. `0.1 + 0.2` equals `0.30000000000000004`, not exactly `0.3`."
  },
  {
    category: "javascript", topic: "Functions", difficulty: "hard",
    question: "Inside an arrow function, what does `this` refer to?",
    options: ["The function itself", "The global object always", "The enclosing lexical scope's `this`", "undefined in strict mode"],
    correct: 2,
    explanation: "Arrow functions don't bind their own `this`. They inherit `this` from the surrounding lexical scope at definition time."
  },
  {
    category: "javascript", topic: "Arrays", difficulty: "hard",
    question: "What does [1, 2, 3].reduce((acc, n) => acc + n, 0) return?",
    options: ["[1, 2, 3]", "6", "0", "TypeError"],
    correct: 1,
    explanation: "Starting from initial value 0, reduce adds each element: 0+1+2+3 = 6."
  },
  {
    category: "javascript", topic: "Async/Await", difficulty: "hard",
    question: "How do you properly handle a rejected awaited Promise?",
    options: ["Use a .catch() only after the function call", "Wrap `await` in try...catch", "Rejected promises cannot be caught with await", "Pass a second argument to await"],
    correct: 1,
    explanation: "Wrap awaited calls in `try...catch` to handle rejections. The catch block receives the rejection reason."
  },
  {
    category: "javascript", topic: "ES6", difficulty: "hard",
    question: "What is the primary purpose of the Symbol type?",
    options: ["To create string constants", "To represent unique, non-colliding identifiers", "To optimize object property lookup", "To replace numbers in enums"],
    correct: 1,
    explanation: "Each `Symbol()` call returns a unique, immutable value. Perfect for hidden object keys and avoiding property name collisions."
  },
  {
    category: "javascript", topic: "Loops", difficulty: "hard",
    question: "Inside a loop, what's the difference between `break` and `continue`?",
    options: ["They are identical", "break exits the loop; continue skips to the next iteration", "continue exits; break skips", "break only works in for loops"],
    correct: 1,
    explanation: "`break` terminates the loop entirely. `continue` jumps to the next iteration, skipping the rest of the current one."
  },
  {
    category: "javascript", topic: "DOM", difficulty: "hard",
    question: "What is event delegation?",
    options: ["Removing events to save memory", "Attaching one listener to a parent to handle child events via bubbling", "Delegating events to web workers", "Using only the capture phase"],
    correct: 1,
    explanation: "Event delegation uses a single listener on a parent element. Thanks to bubbling, it handles events from any child — even dynamically added ones."
  },
  {
    category: "javascript", topic: "Functions", difficulty: "hard",
    question: "What is currying in JavaScript?",
    options: ["A function that never returns", "Transforming a function with multiple arguments into a sequence of nested functions", "A function that runs immediately", "A function that returns an array"],
    correct: 1,
    explanation: "Currying is the technique of translating the evaluation of a function that takes multiple arguments into evaluating a sequence of functions, each with a single argument."
  },
  {
    category: "javascript", topic: "ES6", difficulty: "hard",
    question: "What is a Generator function?",
    options: ["A function that generates random numbers", "A function that can be paused and resumed using `yield`", "A function that runs in the background", "A function that automatically clones objects"],
    correct: 1,
    explanation: "Generator functions (denoted by `function*`) can pause execution using the `yield` keyword, allowing them to produce a sequence of values over time."
  },
  {
    category: "javascript", topic: "Async/Await", difficulty: "hard",
    question: "What happens if you `await` a Promise inside a `for...of` loop?",
    options: ["The loop skips the iteration", "It throws a SyntaxError", "It waits for the Promise to resolve before moving to the next iteration", "All iterations run in parallel"],
    correct: 2,
    explanation: "Using `await` inside a `for...of` loop executes the iterations sequentially, waiting for each Promise to resolve before continuing."
  },

  /* ====================================================================
     REACT - EASY (10 questions)
     Topics: JSX, Hooks, Props, Components, Rendering, Project Setup, Events
     ==================================================================== */
  {
    category: "react", topic: "JSX", difficulty: "easy",
    question: "What does JSX stand for?",
    options: ["Java Syntax Extension", "JavaScript XML", "JSON Extended", "Just Syntax"],
    correct: 1,
    explanation: "JSX stands for JavaScript XML. It's a syntax extension that lets you write HTML-like markup inside JavaScript."
  },
  {
    category: "react", topic: "Hooks", difficulty: "easy",
    question: "Which hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    correct: 1,
    explanation: "`useState` returns a stateful value and a function to update it. It's the primary hook for local component state."
  },
  {
    category: "react", topic: "Props", difficulty: "easy",
    question: "What are `props` in React?",
    options: ["Internal component state", "Properties passed from parent to child", "CSS properties", "Event handlers"],
    correct: 1,
    explanation: "Props (properties) are read-only data passed from a parent component down to a child component."
  },
  {
    category: "react", topic: "Components", difficulty: "easy",
    question: "How do you define a functional component in React?",
    options: ["class MyComponent extends React", "function MyComponent() { return <div/> }", "const MyComponent = React.create()", "component MyComponent() {}"],
    correct: 1,
    explanation: "A functional component is a plain JavaScript function that returns JSX. Since Hooks, they can use state and side effects."
  },
  {
    category: "react", topic: "Rendering", difficulty: "easy",
    question: "What does a React component's return statement produce?",
    options: ["A string of HTML", "A JSX element (React element)", "A DOM node directly", "A JSON object"],
    correct: 1,
    explanation: "Components return JSX elements — lightweight descriptions of what the UI should look like. React handles the DOM."
  },
  {
    category: "react", topic: "Project Setup", difficulty: "easy",
    question: "What does `npm create vite@latest` do?",
    options: ["Installs React globally", "Scaffolds a new Vite project", "Starts the dev server", "Builds the production bundle"],
    correct: 1,
    explanation: "`npm create vite@latest` launches Vite's project scaffolding tool, which can set up a React + Vite project in seconds."
  },
  {
    category: "react", topic: "Events", difficulty: "easy",
    question: "How do you handle a click event in React?",
    options: ["onClick={handleClick}", "click={handleClick}", "on-click=\"handleClick\"", "addEventListener('click', handleClick)"],
    correct: 0,
    explanation: "In React, events are written in camelCase (e.g., `onClick`) and passed as JSX attributes with a function reference."
  },
  {
    category: "react", topic: "JSX", difficulty: "easy",
    question: "What is the correct way to conditionally render a component based on a boolean `show` variable?",
    options: ["{show && <Component />}", "{if(show) <Component />}", "{show ? <Component />}", "<Component if={show} />"],
    correct: 0,
    explanation: "The `&&` operator is commonly used in JSX for conditional rendering. If `show` is true, the component renders; otherwise, it renders nothing."
  },
  {
    category: "react", topic: "Components", difficulty: "easy",
    question: "What is the naming convention for React components?",
    options: ["camelCase (e.g., myComponent)", "PascalCase (e.g., MyComponent)", "snake_case (e.g., my_component)", "kebab-case (e.g., my-component)"],
    correct: 1,
    explanation: "React components must start with a capital letter (PascalCase). This distinguishes them from HTML tags."
  },
  {
    category: "react", topic: "Hooks", difficulty: "easy",
    question: "Why do we use array destructuring with `useState`?",
    options: ["Because it returns an array containing the state and the setter function", "Because it's faster", "To sort the state values", "To copy the state"],
    correct: 0,
    explanation: "`useState` returns an array with two elements: the current state value and a function to update it. Array destructuring is the cleanest way to assign names to them."
  },

  /* ====================================================================
     REACT - MEDIUM (10 questions)
     Topics: Hooks, Virtual DOM, Lists, State, Rendering, Context, Effects
     ==================================================================== */
  {
    category: "react", topic: "Hooks", difficulty: "medium",
    question: "What does `useEffect` do?",
    options: ["Manages component state", "Handles side effects in function components", "Optimizes rendering", "Creates context"],
    correct: 1,
    explanation: "`useEffect` runs side effects (data fetching, subscriptions, DOM manipulation) after render. It can clean up on unmount."
  },
  {
    category: "react", topic: "Virtual DOM", difficulty: "medium",
    question: "What is the Virtual DOM?",
    options: ["A backup of the real DOM", "An in-memory representation of the real DOM", "A browser API", "A CSS feature"],
    correct: 1,
    explanation: "The Virtual DOM is a lightweight JS object tree mirroring the real DOM. React diffs it to minimize real DOM updates."
  },
  {
    category: "react", topic: "Lists", difficulty: "medium",
    question: "What is the purpose of the `key` prop when rendering lists?",
    options: ["It styles list items", "It helps React identify which items changed, added, or removed", "It sorts the list", "It is required for accessibility"],
    correct: 1,
    explanation: "Keys give React a stable identity for each list item, enabling efficient reordering, additions, and removals."
  },
  {
    category: "react", topic: "State", difficulty: "medium",
    question: "How do you pass data from a child component back to its parent?",
    options: ["Via child state", "Via a callback function passed as a prop", "Via the DOM", "You cannot — data only flows down"],
    correct: 1,
    explanation: "The parent passes a callback function as a prop. The child calls it with data, which the parent receives and handles."
  },
  {
    category: "react", topic: "Rendering", difficulty: "medium",
    question: "What is conditional rendering in React?",
    options: ["Rendering only when the server responds", "Rendering different UI based on a condition", "Rendering twice for safety", "Rendering only on mobile"],
    correct: 1,
    explanation: "Conditional rendering uses JS conditionals (if, ternary, &&) to show or hide components based on app state or props."
  },
  {
    category: "react", topic: "Context", difficulty: "medium",
    question: "What problem does React Context primarily solve?",
    options: ["Slow rendering", "Prop drilling", "Memory leaks", "Component styling"],
    correct: 1,
    explanation: "Context provides a way to pass data through the component tree without having to pass props down manually at every level (prop drilling)."
  },
  {
    category: "react", topic: "Effects", difficulty: "medium",
    question: "How do you run a useEffect hook ONLY once (on mount)?",
    options: ["Pass an empty array [] as the second argument", "Pass `true` as the second argument", "Don't pass a second argument", "Wrap it in a setTimeout"],
    correct: 0,
    explanation: "Passing an empty dependency array `[]` tells React that the effect doesn't depend on any values from props or state, so it should only run once after the initial render."
  },
  {
    category: "react", topic: "Hooks", difficulty: "medium",
    question: "What is the difference between `useMemo` and `useCallback`?",
    options: ["useMemo is for functions, useCallback is for values", "useMemo is for values, useCallback is for functions", "They are identical", "useMemo caches components, useCallback caches state"],
    correct: 1,
    explanation: "`useMemo` memoizes the *result* of a calculation (a value), while `useCallback` memoizes the function *definition* itself."
  },
  {
    category: "react", topic: "State", difficulty: "medium",
    question: "If you call `setCount(count + 1)` twice in a row, what happens?",
    options: ["Count increases by 2", "Count increases by 1 (state updates are batched)", "Throws an error", "Count becomes undefined"],
    correct: 1,
    explanation: "React batches state updates. Because `count + 1` uses the current state at the time of render, calling it twice in the same block will only increase by 1. Use `setCount(prev => prev + 1)` for sequential updates."
  },
  {
    category: "react", topic: "Lists", difficulty: "medium",
    question: "When rendering a list of objects, what should the `key` prop be?",
    options: ["The array index", "A unique ID from the data", "A random number", "The object's string representation"],
    correct: 1,
    explanation: "Keys should be stable, predictable, and unique. Using a unique ID from your data is the best practice to help React identify which items have changed."
  },

  /* ====================================================================
     REACT - HARD (10 questions)
     Topics: Hooks, Patterns, Internals, Forms, Performance, Refs, Suspense
     ==================================================================== */
  {
    category: "react", topic: "Hooks", difficulty: "hard",
    question: "What's the key difference between useEffect and useLayoutEffect?",
    options: ["useLayoutEffect is async, useEffect is sync", "useLayoutEffect runs synchronously after DOM mutations but before paint", "There is no difference", "useEffect runs before render"],
    correct: 1,
    explanation: "`useLayoutEffect` fires synchronously after DOM changes but before the browser paints — useful for measuring DOM layout. `useEffect` fires asynchronously after paint."
  },
  {
    category: "react", topic: "Patterns", difficulty: "hard",
    question: "What is a Higher-Order Component (HOC)?",
    options: ["A component that renders above others", "A function that takes a component and returns a new component", "A component with higher z-index", "The parent of all components"],
    correct: 1,
    explanation: "An HOC is a function like `withAuth(Component)` that wraps a component to add reused logic, returning an enhanced new component."
  },
  {
    category: "react", topic: "Internals", difficulty: "hard",
    question: "What is reconciliation in React?",
    options: ["Resolving Git conflicts in components", "React's process of diffing the virtual DOM to update the real DOM", "Merging props from parent and child", "Re-rendering on every state change"],
    correct: 1,
    explanation: "Reconciliation is React's diffing algorithm: it compares the new VDOM tree with the previous one and applies the minimal set of changes to the real DOM."
  },
  {
    category: "react", topic: "Forms", difficulty: "hard",
    question: "What is the difference between controlled and uncontrolled components?",
    options: ["Controlled: React controls the input value via state; Uncontrolled: the DOM handles it via refs", "Controlled: only for text inputs; Uncontrolled: for all inputs", "Controlled is faster; Uncontrolled is slower", "There is no real difference"],
    correct: 0,
    explanation: "Controlled components derive their value from React state. Uncontrolled components use refs to read the DOM directly, like traditional HTML forms."
  },
  {
    category: "react", topic: "Performance", difficulty: "hard",
    question: "What does `React.memo` do?",
    options: ["Stores a component in browser cache", "Prevents re-renders if props are unchanged", "Adds memoization to all hooks", "Creates a memory-efficient component"],
    correct: 1,
    explanation: "`React.memo` is a higher-order component that memoizes a component — it skips re-renders if the props are referentially unchanged."
  },
  {
    category: "react", topic: "Refs", difficulty: "hard",
    question: "What is `useRef` primarily used for?",
    options: ["Storing state that triggers re-renders", "Accessing DOM nodes directly or keeping a mutable value that doesn't trigger re-renders", "Fetching data", "Creating context"],
    correct: 1,
    explanation: "`useRef` returns a mutable ref object whose `.current` property can be changed. It's perfect for accessing DOM elements or keeping track of a variable without causing a re-render."
  },
  {
    category: "react", topic: "Suspense", difficulty: "hard",
    question: "What does `React.lazy` do?",
    options: ["Makes components run faster", "Allows rendering a dynamic import as a regular component (code-splitting)", "Delays rendering by 1 second", "Prevents re-renders"],
    correct: 1,
    explanation: "`React.lazy` lets you render a dynamically imported component. It must be wrapped in a `<Suspense>` boundary to show a fallback while loading."
  },
  {
    category: "react", topic: "Hooks", difficulty: "hard",
    question: "When should you use `useReducer` instead of `useState`?",
    options: ["For numbers only", "When state logic is complex, involves multiple sub-values, or depends on the previous state", "To replace Redux completely", "When you want to trigger re-renders faster"],
    correct: 1,
    explanation: "`useReducer` is preferable to `useState` when you have complex state transitions that involve multiple values or when the next state depends heavily on the previous one."
  },
  {
    category: "react", topic: "Internals", difficulty: "hard",
    question: "What is 'Hydration' in React?",
    options: ["Adding water to the DOM", "The process of attaching event listeners to server-rendered HTML", "A type of CSS-in-JS", "Cleaning up memory leaks"],
    correct: 1,
    explanation: "Hydration is the process where React takes the static HTML sent from the server and makes it interactive by attaching event listeners and reconciling the virtual DOM."
  },
  {
    category: "react", topic: "Performance", difficulty: "hard",
    question: "What is 'Virtualization' (or windowing) in React?",
    options: ["Using VR in React", "Rendering only the rows visible in the viewport for large lists", "Creating a Virtual DOM", "Running React in a web worker"],
    correct: 1,
    explanation: "Virtualization is a technique where only the items currently visible in the list are rendered. Libraries like `react-window` use this to dramatically improve performance for massive lists."
  },

  /* ====================================================================
     NODE.JS - EASY (10 questions)
     Topics: Basics, Modules, NPM, File System, HTTP, Events, Errors
     ==================================================================== */
  {
    category: "node", topic: "Basics", difficulty: "easy",
    question: "What is Node.js?",
    options: ["A JavaScript framework", "A JavaScript runtime built on Chrome's V8 engine", "A browser", "A database"],
    correct: 1,
    explanation: "Node.js is a server-side JavaScript runtime built on V8. It lets you run JS outside the browser, using an event-driven model."
  },
  {
    category: "node", topic: "Modules", difficulty: "easy",
    question: "How do you export a module using CommonJS?",
    options: ["export default", "module.exports = ...", "public export", "exports.default = ..."],
    correct: 1,
    explanation: "In CommonJS (Node's traditional system), you use `module.exports = value` to export. `require()` imports it."
  },
  {
    category: "node", topic: "NPM", difficulty: "easy",
    question: "What does npm stand for?",
    options: ["Node Project Manager", "Node Package Manager", "New Programming Method", "Network Protocol Module"],
    correct: 1,
    explanation: "npm (Node Package Manager) is the default package manager for Node.js, hosting the world's largest software registry."
  },
  {
    category: "node", topic: "File System", difficulty: "easy",
    question: "Which built-in module handles file system operations?",
    options: ["file", "fs", "filesystem", "io"],
    correct: 1,
    explanation: "The `fs` module provides both synchronous (e.g. `readFileSync`) and asynchronous (`readFile`) file operations."
  },
  {
    category: "node", topic: "HTTP", difficulty: "easy",
    question: "What is the built-in `http` module used for?",
    options: ["Making HTTP requests only", "Creating HTTP servers and clients", "Parsing HTML", "Compressing responses"],
    correct: 1,
    explanation: "The `http` module lets you create HTTP servers (`http.createServer`) and make HTTP client requests, all without external libraries."
  },
  {
    category: "node", topic: "Events", difficulty: "easy",
    question: "Which module allows you to create custom events?",
    options: ["http", "events", "fs", "url"],
    correct: 1,
    explanation: "The `events` module provides the `EventEmitter` class, which is used to emit and listen for named events."
  },
  {
    category: "node", topic: "Errors", difficulty: "easy",
    question: "How do you handle asynchronous errors in a traditional callback-based Node function?",
    options: ["try...catch", "Check if the first argument of the callback is an error", "Throw an exception", "Use `.catch()`"],
    correct: 1,
    explanation: "Node follows the 'error-first' callback pattern. The first argument of the callback is reserved for an error object (null if no error), and the subsequent arguments contain the data."
  },
  {
    category: "node", topic: "Modules", difficulty: "easy",
    question: "Which import syntax is natively asynchronous and statically analyzed?",
    options: ["require()", "import", "fs.readFile()", "include()"],
    correct: 1,
    explanation: "ES Modules (`import`) are statically analyzed at compile time and loaded asynchronously. `require()` is synchronous and belongs to CommonJS."
  },
  {
    category: "node", topic: "Basics", difficulty: "easy",
    question: "Is Node.js entirely single-threaded?",
    options: ["Yes, completely", "No, it uses a thread pool for some I/O operations via libuv", "Only on Windows", "It uses 4 threads always"],
    correct: 1,
    explanation: "Node's JavaScript execution is single-threaded, but it delegates I/O operations (like file system and DNS) to libuv's thread pool (default 4 threads) to avoid blocking the main loop."
  },
  {
    category: "node", topic: "NPM", difficulty: "easy",
    question: "What is the purpose of the `scripts` field in `package.json`?",
    options: ["To write bash scripts", "To define command line shortcuts for your project", "To run JavaScript files automatically", "To install dependencies"],
    correct: 1,
    explanation: "The `scripts` field allows you to define custom npm commands (like `npm run build` or `npm test`), automating repetitive tasks."
  },

  /* ====================================================================
     NODE.JS - MEDIUM (10 questions)
     Topics: Event Loop, Buffer, Modules, Express, File System, Streams, Process
     ==================================================================== */
  {
    category: "node", topic: "Event Loop", difficulty: "medium",
    question: "What is the event loop in Node.js?",
    options: ["A loop that processes HTTP requests", "The mechanism that handles asynchronous operations via callbacks", "A for-loop over events", "A debugging tool"],
    correct: 1,
    explanation: "The event loop is Node's concurrency model — it processes the callback queue, I/O events, timers, and microtasks on a single thread."
  },
  {
    category: "node", topic: "Buffer", difficulty: "medium",
    question: "What is a `Buffer` in Node.js?",
    options: ["A temporary storage for streaming binary data", "A string concatenation tool", "A type of array", "A memory profiler"],
    correct: 0,
    explanation: "A `Buffer` is a chunk of raw binary data allocated outside V8's heap. It's essential for reading files, network I/O, and streams."
  },
  {
    category: "node", topic: "Modules", difficulty: "medium",
    question: "What is the difference between `require()` and `import`?",
    options: ["They are identical", "require() is CommonJS (synchronous); import is ES Modules (statically analyzed)", "require() is async; import is sync", "import is legacy; require is modern"],
    correct: 1,
    explanation: "`require()` is CommonJS — loaded synchronously at runtime. `import` is ES Modules — statically analyzed at compile time, enabling tree-shaking."
  },
  {
    category: "node", topic: "Express", difficulty: "medium",
    question: "What is middleware in Express.js?",
    options: ["A database driver", "Functions that have access to req, res, and next, executing in order", "A templating engine", "A build tool"],
    correct: 1,
    explanation: "Middleware functions sit in the request-response cycle. They can modify req/res, end the cycle, or call `next()` to pass control."
  },
  {
    category: "node", topic: "File System", difficulty: "medium",
    question: "How do you read a file asynchronously in Node.js?",
    options: ["fs.readFileSync()", "fs.readFile()", "fs.readAsync()", "fs.open()"],
    correct: 1,
    explanation: "`fs.readFile(path, callback)` reads the entire file asynchronously. `readFileSync` does the same but blocks the event loop."
  },
  {
    category: "node", topic: "Streams", difficulty: "medium",
    question: "Which type of stream is `process.stdin`?",
    options: ["Writable", "Readable", "Duplex", "Transform"],
    correct: 1,
    explanation: "`process.stdin` is a Readable stream. `process.stdout` and `process.stderr` are Writable streams."
  },
  {
    category: "node", topic: "Process", difficulty: "medium",
    question: "What does `process.env` contain?",
    options: ["System CPU info", "Environment variables", "Node module paths", "Process memory usage"],
    correct: 1,
    explanation: "`process.env` is an object containing the user environment variables. It's commonly used for configuration (like API keys and ports)."
  },
  {
    category: "node", topic: "Event Loop", difficulty: "medium",
    question: "Which has higher priority in the Node event loop?",
    options: ["setTimeout callbacks", "setImmediate callbacks", "process.nextTick callbacks", "I/O callbacks"],
    correct: 2,
    explanation: "`process.nextTick` callbacks have the highest priority and execute before any other phase of the event loop, including microtasks (Promises)."
  },
  {
    category: "node", topic: "Express", difficulty: "medium",
    question: "How do you define a dynamic route parameter in Express?",
    options: ["/users/:id", "/users/{id}", "/users/?id=", "/users/[id]"],
    correct: 0,
    explanation: "In Express, route parameters are specified with a colon `:`. They are accessible via `req.params.id`."
  },
  {
    category: "node", topic: "Modules", difficulty: "medium",
    question: "What is the difference between `exports` and `module.exports`?",
    options: ["They are identical", "`exports` is a shortcut for `module.exports`, but reassigning `exports` breaks the link", "`module.exports` is for ES6", "`exports` is asynchronous"],
    correct: 1,
    explanation: "`exports` is initially a reference to `module.exports`. If you assign a new object to `exports` directly, it no longer points to `module.exports`, and your module won't export correctly."
  },

  /* ====================================================================
     NODE.JS - HARD (10 questions)
     Topics: Streams, Child Processes, Clustering, Globals, Events, Memory, Crypto
     ==================================================================== */
  {
    category: "node", topic: "Streams", difficulty: "hard",
    question: "What is the difference between a Readable stream and a Writable stream?",
    options: ["Readable streams are for reading; Writable streams are for writing", "Readable is faster; Writable is slower", "Readable is for files; Writable is for network", "There is no difference"],
    correct: 0,
    explanation: "Readable streams produce data (you read from them, e.g. `fs.createReadStream`). Writable streams consume data (you write to them, e.g. `fs.createWriteStream`)."
  },
  {
    category: "node", topic: "Child Processes", difficulty: "hard",
    question: "What is the difference between `spawn()` and `fork()`?",
    options: ["spawn() is faster; fork() is slower", "fork() specifically spawns a new Node.js process with an IPC channel", "spawn() is for Windows; fork() for Linux", "They are identical"],
    correct: 1,
    explanation: "`child_process.fork()` is a special case of `spawn()` that creates a new Node.js process with a built-in IPC communication channel."
  },
  {
    category: "node", topic: "Clustering", difficulty: "hard",
    question: "What is the `cluster` module used for?",
    options: ["Clustering servers geographically", "Spawning multiple Node processes to utilize multi-core CPUs", "Grouping similar requests", "Database sharding"],
    correct: 1,
    explanation: "Node is single-threaded. The `cluster` module spawns worker processes that share a port, distributing connections across CPU cores."
  },
  {
    category: "node", topic: "Globals", difficulty: "hard",
    question: "What is the difference between `__dirname` and `process.cwd()`?",
    options: ["They are identical", "__dirname is the directory of the current file; process.cwd() is the working directory the process was launched from", "__dirname is async; process.cwd() is sync", "__dirname is the home directory"],
    correct: 1,
    explanation: "`__dirname` is the absolute path of the directory containing the current module file. `process.cwd()` is the directory from which Node was invoked."
  },
  {
    category: "node", topic: "Events", difficulty: "hard",
    question: "What is the purpose of `EventEmitter` in Node.js?",
    options: ["To handle DOM events", "To publish and subscribe to custom events", "To manage HTTP events", "To log errors"],
    correct: 1,
    explanation: "`EventEmitter` is a core class that allows objects to emit named events and register listener callbacks — the foundation of Node's event-driven architecture."
  },
  {
    category: "node", topic: "Memory", difficulty: "hard",
    question: "What causes a memory leak in a Node.js application?",
    options: ["Using too many variables", "Retaining references to objects that are no longer needed, preventing garbage collection", "Having too many files", "Using async/await"],
    correct: 1,
    explanation: "Leaks occur when references to objects are kept (in closures, global maps, event listeners) after they're needed, so the GC can't reclaim them. Common culprits: uncleared intervals, unremoved listeners."
  },
  {
    category: "node", topic: "Crypto", difficulty: "hard",
    question: "What does the `crypto.timingSafeEqual()` function do?",
    options: ["Encrypts a string safely", "Compares two buffers without leaking timing information (prevents timing attacks)", "Generates a random number", "Hashes a password"],
    correct: 1,
    explanation: "`crypto.timingSafeEqual()` compares two buffers in a way that takes the same amount of time regardless of how much of the data matches. This prevents attackers from guessing secrets based on response times."
  },
  {
    category: "node", topic: "Streams", difficulty: "hard",
    question: "Why is `stream.pipeline()` preferred over `src.pipe(dest)`?",
    options: ["It is faster", "It automatically cleans up streams and forwards errors if one fails", "It compresses data", "It works without importing a module"],
    correct: 1,
    explanation: "If a stream in a `.pipe()` chain fails, it can leave memory leaks or unhandled errors. `pipeline()` automatically destroys all streams if an error occurs anywhere in the chain."
  },
  {
    category: "node", topic: "Child Processes", difficulty: "hard",
    question: "What is the difference between `exec` and `spawn`?",
    options: ["`exec` runs commands in a shell and buffers output; `spawn` streams data directly", "`spawn` is for Windows only", "`exec` is faster", "`spawn` is deprecated"],
    correct: 0,
    explanation: "`child_process.exec` runs a command in a shell and buffers the entire output. `child_process.spawn` streams the output via events, making it better for large data amounts."
  },
  {
    category: "node", topic: "Memory", difficulty: "hard",
    question: "How does V8's Generational Garbage Collector work?",
    options: ["It deletes variables every 10 seconds", "It separates objects into 'Young' and 'Old' generations, collecting the 'Young' space frequently", "It requires manual `delete` calls", "It uses a separate thread for each variable"],
    correct: 1,
    explanation: "V8 uses a generational garbage collector. New objects are allocated in the 'Young' generation, which is garbage collected frequently. Surviving objects are promoted to the 'Old' generation, which is collected less often."
  }
];