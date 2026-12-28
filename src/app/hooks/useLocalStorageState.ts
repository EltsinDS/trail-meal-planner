"use client";

import { useCallback, useEffect, useState } from "react";

function readFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore
  }

  return fallback;
}

function writeToStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValueState] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setValueState(readFromStorage(key, initialValue));
    setHydrated(true);
    // initialValue is intentionally used only on first mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValueState((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        writeToStorage(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  // Check again after the asynchronous file read, including edits from other tabs.
  function replaceIfCurrent(expected: T, next: T) {
    try {
      const raw = localStorage.getItem(key);
      const current = raw === null ? initialValue : JSON.parse(raw);
      if (JSON.stringify(current) !== JSON.stringify(expected)) return false;
      localStorage.setItem(key, JSON.stringify(next));
      setValueState(next);
      return true;
    } catch {
      return false;
    }
  }

  return { value, setValue, hydrated, replaceIfCurrent } as const;
}
