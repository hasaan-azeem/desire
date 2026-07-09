"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface TransitionContextType {
  loading: boolean;
  startTransition: (callback: () => void) => void;
}

const TransitionContext = createContext<TransitionContextType | null>(null);

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);

  const startTransition = useCallback((callback: () => void) => {
    setLoading(true);

    setTimeout(() => {
      callback();

      setTimeout(() => {
        setLoading(false);
      }, 500);
    }, 650);
  }, []);

  const value = useMemo(
    () => ({
      loading,
      startTransition,
    }),
    [loading, startTransition]
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransitionLoader() {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error(
      "useTransitionLoader must be used inside TransitionProvider"
    );
  }

  return context;
}