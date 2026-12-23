import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Loading from "../components/Loading";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const SHOW_LOADER = true;

export const LoadingContext = createContext<LoadingType | null>(null);
const LoadingProgressContext = createContext<((percent: number) => void) | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(SHOW_LOADER);
  const progressListenerRef = useRef<((percent: number) => void) | null>(null);
  const latestPercentRef = useRef(0);

  // Forward progress updates directly to <Loading /> so children (including the 3D Scene) never re-render.
  const setLoading = useCallback((percent: number) => {
    latestPercentRef.current = percent;
    progressListenerRef.current?.(percent);
  }, []);

  const registerProgressListener = useCallback(
    (fn: ((percent: number) => void) | null) => {
      progressListenerRef.current = fn;
      if (fn) fn(latestPercentRef.current);
    },
    []
  );

  useEffect(() => {
    if (SHOW_LOADER) return;
    import("../components/utils/initialFX").then((module) => {
      module.initialFX();
    });
  }, []);

  const value = useMemo(
    () => ({
      isLoading,
      setIsLoading,
      setLoading,
    }),
    [isLoading, setLoading]
  );

  return (
    <LoadingProgressContext.Provider value={setLoading}>
      <LoadingContext.Provider value={value}>
        {isLoading && (
          <Loading registerProgressListener={registerProgressListener} />
        )}
        <main className="main-body">{children}</main>
      </LoadingContext.Provider>
    </LoadingProgressContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};

export const useLoadingProgress = () => {
  const setLoading = useContext(LoadingProgressContext);
  if (!setLoading) {
    throw new Error("useLoadingProgress must be used within a LoadingProvider");
  }
  return setLoading;
};
