'use client';

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [mounted, setMounted] = useState(false);
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch {
      // 読み取り失敗時は initialValue のまま継続
    }
  }, [key]);

  const persist = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const updated =
          typeof next === 'function' ? (next as (prev: T) => T)(prev) : next;
        try {
          localStorage.setItem(key, JSON.stringify(updated));
        } catch {
          alert('保存容量の上限に達しました。古い商品を削除してください。');
        }
        return updated;
      });
    },
    [key]
  );

  return [mounted ? value : initialValue, persist, mounted] as const;
}
