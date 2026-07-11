import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ecommerce-filter-sidebar:recently-viewed";
const MAX_ITEMS = 8;

export function useRecentlyViewed() {
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  const markViewed = useCallback((id: number) => {
    setRecentlyViewedIds((prev) => {
      if (prev[0] === id) return prev;
      return [id, ...prev.filter((existing) => existing !== id)].slice(0, MAX_ITEMS);
    });
  }, []);

  return { recentlyViewedIds, markViewed };
}
