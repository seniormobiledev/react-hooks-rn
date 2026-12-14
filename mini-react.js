// mini-react.js: a tiny MODEL of how hooks work. Not React's real code.
// Real React keeps the slots as a linked list on each component's fiber,
// queues updates, batches them, and renders a moment later.

let slots = [];        // memory that survives renders
let index = 0;         // which slot the next hook call uses
let afterCommit = [];  // effects to run after the commit
let Component = null;

export function render(C) {
  Component = C;
  index = 0;                       // read slots from the top again
  const out = Component();         // React calls your component again
  afterCommit.forEach((run) => run());
  afterCommit = [];
  return out;
}
const rerender = () => render(Component);

export function useState(initial) {
  const i = index++;
  if (i >= slots.length) slots[i] = initial;      // first render only
  const setState = (next) => {
    slots[i] = typeof next === 'function' ? next(slots[i]) : next;
    rerender();
  };
  return [slots[i], setState];
}

export function useEffect(effect, deps) {
  const i = index++;
  const old = slots[i];
  const changed = !old || !deps || deps.some((d, k) => !Object.is(d, old.deps[k]));
  if (changed) {
    afterCommit.push(() => {
      if (old && old.cleanup) old.cleanup();      // clean up the last run
      slots[i] = { deps, cleanup: effect() };      // run, save the cleanup
    });
  }
}

export function useRef(initial) {
  const i = index++;
  if (i >= slots.length) slots[i] = { current: initial };
  return slots[i];                 // same object every render, no rerender()
}

export function useReducer(reducer, initial) {
  const i = index++;
  if (i >= slots.length) slots[i] = initial;
  const dispatch = (action) => {
    slots[i] = reducer(slots[i], action);
    rerender();
  };
  return [slots[i], dispatch];
}

// React's useState runs on the same code as useReducer, with this reducer:
export const basicReducer = (state, action) =>
  typeof action === 'function' ? action(state) : action;

export function useMemo(compute, deps) {
  const i = index++;
  const old = slots[i];
  if (old && deps.every((d, k) => Object.is(d, old.deps[k]))) {
    return old.value;              // cache hit: skip the work
  }
  const value = compute();         // cache miss: do the work
  slots[i] = { value, deps };
  return value;
}

export function useCallback(fn, deps) {
  return useMemo(() => fn, deps);  // cache the function itself
}

export function createContext(defaultValue) {
  return { stack: [defaultValue] };
}
// While React renders <Ctx value={v}>children</Ctx>:
//   Ctx.stack.push(v); render children; Ctx.stack.pop();
export function renderProvider(context, value, renderChildren) {
  context.stack.push(value);
  const out = renderChildren();
  context.stack.pop();
  return out;
}
export function useContext(context) {
  return context.stack[context.stack.length - 1]; // nearest provider above
}

export function _reset() { slots = []; index = 0; afterCommit = []; Component = null; }
