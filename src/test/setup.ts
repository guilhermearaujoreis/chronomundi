import '@testing-library/jest-dom/vitest';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      const k = String(key);
      return store.has(k) ? (store.get(k) ?? null) : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(String(key));
    },
    setItem(key: string, value: string) {
      store.set(String(key), String(value));
    },
  };
}

// Em Node 25+, globalThis.localStorage é definido como getter experimental (enumerable: false)
// que retorna undefined sem --localstorage-file e sombreia o localStorage do jsdom no Vitest.
const lsDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const needsStoragePolyfill =
  !lsDescriptor ||
  lsDescriptor.enumerable === false ||
  (lsDescriptor.value !== undefined &&
    (typeof (lsDescriptor.value as Storage | undefined)?.clear !== 'function' ||
      typeof (lsDescriptor.value as Storage | undefined)?.getItem !== 'function'));

if (needsStoragePolyfill) {
  const memoryStorage = createMemoryStorage();
  Object.defineProperty(globalThis, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    enumerable: true,
    writable: true,
  });
  if (typeof window !== 'undefined' && window !== globalThis) {
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      enumerable: true,
      writable: true,
    });
  }
}
