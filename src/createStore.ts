import { useSyncExternalStore } from "react";

type SetStateAction<Value> = ((prev: Value) => Partial<Value>) | Partial<Value>;

type Listener<Value> = (state: Value, prevState: Value) => void;

type StoreApi<Value> = {
  getInitialState: () => Value;
  getState: (selector: () => Value) => Value;
  setState: (value: SetStateAction<Value>) => void;
  subscribe: (listener: Listener<Value>) => void;
};

type StateCreator<Value> = (
  set: (action: SetStateAction<Value>) => void,
  get: () => Value,
) => Value;

function isStateCreator<Value>(fn: unknown): fn is StateCreator<Value> {
  return typeof fn === "function";
}

function isActionFunction<Value>(
  fn: unknown,
): fn is (prev: Value) => Partial<Value> {
  return typeof fn === "function";
}

export const createStore = <Value>(
  createState: StateCreator<Value> | Value,
) => {
  let state: Value;
  const listeners: Set<Listener<Value>> = new Set();

  const setState: StoreApi<Value>["setState"] = (
    action: SetStateAction<Value>,
  ) => {
    const nextState = isActionFunction<Value>(action) ? action(state) : action;

    if (!Object.is(nextState, state)) {
      const prevState = state;
      state =
        typeof nextState !== "object" || nextState === null
          ? nextState
          : Object.assign({}, state, nextState);

      listeners.forEach((listener) => listener(state, prevState));
    }
  };

  const subscribe = (listener: Listener<Value>) => {
    listeners.add(listener);

    return () => listeners.delete(listener);
  };

  const getState = () => state;

  if (isStateCreator<Value>(createState)) {
    state = createState(setState, getState);
  } else {
    state = createState;
  }

  const useStore = <Selected>(selector: (state: Value) => Selected) =>
    useSyncExternalStore(subscribe, () => selector(getState()));

  return {
    getState,
    setState,
    subscribe,
    use: useStore,
  };
};
