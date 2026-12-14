// Minimal in-memory localStorage so zustand's persist middleware works under Node.
const mem = new Map<string, string>();
const memoryStorage: Storage = {
  get length() {
    return mem.size;
  },
  clear: () => mem.clear(),
  getItem: (k) => (mem.has(k) ? mem.get(k)! : null),
  key: (i) => Array.from(mem.keys())[i] ?? null,
  removeItem: (k) => void mem.delete(k),
  setItem: (k, v) => void mem.set(k, String(v)),
};
Object.defineProperty(globalThis, "localStorage", {
  value: memoryStorage,
  configurable: true,
});
