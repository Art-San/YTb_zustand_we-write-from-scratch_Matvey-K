type SetStateAction<Value> =
  | ((prevState: Value) => Partial<Value>)
  | Partial<Value>

type Listener<Value> = (state: Value, prevState: Value) => void

type StoreApi<Value> = {
  getState: () => Value
  getInitialState: () => Value
  setState: (action: SetStateAction<Value>) => void
  subscribe: (listener: Listener<Value>) => () => void
}

type StoreCreator<Value> = (
  set: (action: SetStateAction<Value>) => void,
  get: () => Value
) => Value

export const createStoreDIY = <Value>(
  storeCreator: StoreCreator<Value>
): StoreApi<Value> => {
  type Api = StoreApi<Value>

  let state: Value
}
