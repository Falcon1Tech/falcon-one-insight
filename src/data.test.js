import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { loadStore } from "./data.js";

const originalLocalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");

function setLocalStorage(value) {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value
  });
}

afterEach(() => {
  if (originalLocalStorage) {
    Object.defineProperty(globalThis, "localStorage", originalLocalStorage);
  } else {
    delete globalThis.localStorage;
  }
});

test("loadStore falls back to seed data when saved JSON is malformed", () => {
  setLocalStorage({ getItem: () => "{invalid json" });

  const store = loadStore();

  assert.equal(store.companies[0].id, "cmp-1");
  assert.equal(store.settings.currency, "ZAR");
});

test("loadStore preserves seeded collections when saved data is partial", () => {
  setLocalStorage({ getItem: () => JSON.stringify({ saved: ["pro-2"] }) });

  const store = loadStore();

  assert.deepEqual(store.saved, ["pro-2"]);
  assert.equal(store.companies[0].id, "cmp-1");
  assert.equal(store.contacts[0].id, "con-1");
});

test("loadStore falls back to seed data when browser storage is unavailable", () => {
  setLocalStorage({
    getItem() {
      throw new Error("Storage access denied");
    }
  });

  const store = loadStore();

  assert.equal(store.companies[0].id, "cmp-1");
  assert.equal(store.settings.currency, "ZAR");
});
