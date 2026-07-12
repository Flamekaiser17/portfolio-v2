"use client";

import { useSyncExternalStore, useCallback } from "react";

const emptySubscribe = (callback: () => void) => {
  // No external system to subscribe to; this is a one-time check
  void callback;
  return () => {};
};

export function useMounted() {
  const getSnapshot = useCallback(() => true, []);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot);
}
