import { useSyncExternalStore } from "react";

type SetStateAction<Value> =
  | ((prevState: Value) => Partial<Value>)
  | Partial<Value>;

type Listener<Value> = (state: Value, prevState: Value) => void;

type StoreApi<Value> = {
  getState: () => Value;
  getInitialState: () => Value;
  setState: (action: SetStateAction<Value>) => void;
  subscribe: (listener: Listener<Value>) => () => void;

  use(): Value;
  use<Selected>(selector: (value: Value) => Selected): Selected;
  use<Selected>(selector?: (value: Value) => Selected): Selected | Value;
};

type StateCreator<Value> = (
  set: (action: SetStateAction<Value>) => void,
  get: () => Value,
) => Value;

export const createStoreDIY = <Value>(
  stateCreator: StateCreator<Value>,
): StoreApi<Value> => {
  type Api = StoreApi<Value>;

  let state: Value;
  const listeners = new Set<Listener<Value>>();

  const setState: Api["setState"] = (action) => {
    const newState = typeof action == "function" ? action(state) : action;

    if (!Object.is(newState, state)) {
      const prevState = state;

      state =
        typeof newState !== "object" || newState === null
          ? newState
          : Object.assign({}, state, newState);

      listeners.forEach((listener) => listener(state, prevState));
    }
  };

  const getState: Api["getState"] = () => state;

  const getInitialState: Api["getInitialState"] = () => initialState;

  const subscribe = (listener: Listener<Value>) => {
    listeners.add(listener);

    return () => listeners.delete(listener);
  };

  function use(): Value;
  function use<Selected>(selector: (value: Value) => Selected): Selected;
  function use<Selected>(
    selector?: (value: Value) => Selected,
  ): Selected | Value {
    return useSyncExternalStore(subscribe, () =>
      selector ? selector(getState()) : getState(),
    );
  }

  const initialState = (state = stateCreator(setState, getState));

  return {
    getState,
    getInitialState,
    setState,
    subscribe,
    use,
  };
};
