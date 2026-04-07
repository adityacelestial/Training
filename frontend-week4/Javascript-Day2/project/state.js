
const initialState = {
  results: [],       
  favorites: [],     
  theme: 'dark',
  loading: false,
  lastQuery: '',
};

let state = { ...initialState };
const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}


export function setState(patch) {
  const prev = state;
  state = { ...state, ...patch };
  const changedKeys = Object.keys(patch);
  for (const fn of listeners) {
    fn(state, prev, changedKeys);
  }
}


export function getState() {
  return state;
}
