# React Hooks from First Principles (React Native)

Code for the video **[React Hooks from First Principles – No Experience Needed](https://youtu.be/oCLT1O4gtqM)** on [@seniormobiledev](https://www.youtube.com/@seniormobiledev).

One small Expo app (a product search screen with a cart) that uses the 7 hooks you need every day.
For every hook the video does three things:

1. **Inside**: a tiny version of the hook in plain JavaScript ([`mini-react.js`](mini-react.js))
2. **Data flow**: what happens from your tap to the screen
3. **Use case**: real code in the app, and where else you will use the hook

## Run it

```bash
npx create-expo-app@latest react-hooks-demo --template blank
cd react-hooks-demo
# copy App.js, SearchScreen.js, cart.js and useProductSearch.js from this repo into the project
npx expo start
```

The search uses the free [dummyjson.com](https://dummyjson.com/docs/products) products API.

## Files

| File | What it shows |
|---|---|
| [`mini-react.js`](mini-react.js) | A model of how hooks work: slots in call order, `useState`, `useEffect`, `useRef`, `useReducer`, `useMemo`, `useCallback`, `useContext` (simplified, not React's real code) |
| [`useProductSearch.js`](useProductSearch.js) | `useState` + `useRef` + `useEffect`: debounced, cancellable, cached search, as a custom hook |
| [`cart.js`](cart.js) | `useReducer` cart + `useContext` to share it (`CartProvider`, `CartBadge`) |
| [`SearchScreen.js`](SearchScreen.js) | Controlled `TextInput`, `useMemo` for the visible list, `useCallback` + `memo` rows in a `FlatList` |
| [`App.js`](App.js) | Puts it together |

## The hooks, one by one

### How hooks work at all ([0:25](https://youtu.be/oCLT1O4gtqM?t=25))
A component is just a function, and every render calls it again, so local variables are lost.
React keeps a **fiber** for each component on screen, with one **slot** per hook call, in call order.
That is why hooks must be called at the top level of the component, never inside an `if` or a loop ([1:17](https://youtu.be/oCLT1O4gtqM?t=77)).
Build `useState` yourself in about ten lines: [2:09](https://youtu.be/oCLT1O4gtqM?t=129).
The render loop in React Native (tap → setter → render → commit → mount → effects): [3:09](https://youtu.be/oCLT1O4gtqM?t=189).

### useState ([4:35](https://youtu.be/oCLT1O4gtqM?t=275))
For a value the screen shows and that can change. Use case: the search box as a **controlled input**.
Traps ([5:26](https://youtu.be/oCLT1O4gtqM?t=326)): state is a snapshot for one render; one tap with two setters = one render (batching);
use `setCount(c => c + 1)` when the next value depends on the old one; never change a state array or object directly.

### useEffect ([6:39](https://youtu.be/oCLT1O4gtqM?t=399))
For side effects: API calls, timers, listeners. The dependency array decides when it runs; the cleanup runs before the next run and when the component leaves the screen.
Use case: **search as you type** ([7:54](https://youtu.be/oCLT1O4gtqM?t=474)): wait 300 ms (debounce), cancel the old request with `AbortController`, and check `signal.aborted` so an old answer never reaches the screen (race condition). Code walkthrough: [9:05](https://youtu.be/oCLT1O4gtqM?t=545).

### useRef ([10:12](https://youtu.be/oCLT1O4gtqM?t=612))
Remembers a value between renders without rendering again (`ref.current`). Use case: a **cache** of search results in a `Map` ([11:09](https://youtu.be/oCLT1O4gtqM?t=669)).
Also: a handle to a `TextInput` (`focus()`), a `FlatList` (`scrollToOffset`), timer IDs.

### useReducer ([12:17](https://youtu.be/oCLT1O4gtqM?t=737))
All update rules in one pure function: `(state, action) => nextState`. Use case: the **cart** ([13:20](https://youtu.be/oCLT1O4gtqM?t=800)).
Fun fact: React's `useState` runs on the same code as `useReducer`, with a tiny built-in reducer.

### useContext ([14:35](https://youtu.be/oCLT1O4gtqM?t=875))
Read a value from a provider far above, without prop drilling. Use case: **share the cart** with the header badge and every row ([15:46](https://youtu.be/oCLT1O4gtqM?t=946)).
Every reader renders again when the value changes, so keep fast-changing data in a state library (e.g. Zustand).

### useMemo ([16:59](https://youtu.be/oCLT1O4gtqM?t=1019))
Caches one calculation until its dependencies change. Use case: the **filtered and sorted list** ([17:55](https://youtu.be/oCLT1O4gtqM?t=1075)).
Measure first: for 30 items it is not needed.

### useCallback ([19:08](https://youtu.be/oCLT1O4gtqM?t=1148))
Caches a function, so a `memo` child gets the same prop and can skip rendering. Use case: **`FlatList` rows** ([20:09](https://youtu.be/oCLT1O4gtqM?t=1209)).
With the React Compiler (on by default in new Expo projects since SDK 54), this caching is added for you at build time.

### Your own hook ([21:25](https://youtu.be/oCLT1O4gtqM?t=1285))
`useProductSearch(query)` moves the state, ref and effect out of the screen into one reusable hook.

The other hooks in one minute: [22:09](https://youtu.be/oCLT1O4gtqM?t=1329) · Which hook when? [23:13](https://youtu.be/oCLT1O4gtqM?t=1393)

## Questions this video answers
- What is a React hook, and why are there rules of hooks?
- How does `useState` remember a value between renders?
- Why does my state still show the old value after `setState`?
- How do I cancel a fetch in `useEffect` and avoid a race condition?
- What is the difference between `useState` and `useRef`?
- When should I use `useReducer` instead of `useState`?
- How do I share state without prop drilling?
- What is the difference between `useMemo` and `useCallback`?
- Do I still need `useMemo` and `useCallback` with the React Compiler?

MIT License.
