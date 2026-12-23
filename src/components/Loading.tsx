import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

interface LoadingProps {
  registerProgressListener: (listener: ((percent: number) => void) | null) => void;
}

const Loading = ({ registerProgressListener }: LoadingProps) => {
  const { setIsLoading } = useLoading();
  const [dataReady, setDataReady] = useState(false);
  const [animDone, setAnimDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  // Only flip state once when the 3D scene reports ready (zero per-frame React re-renders)
  useEffect(() => {
    const onProgress = (percent: number) => {
      if (percent >= 100) {
        setDataReady(true);
      }
    };
    registerProgressListener(onProgress);
    return () => registerProgressListener(null);
  }, [registerProgressListener]);

  // Safety fallback in case animationend is skipped (e.g. reduced motion)
  useEffect(() => {
    const timer = window.setTimeout(() => setAnimDone(true), 820);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!dataReady || !animDone) return;

    setExiting(true);
    const doneTimer = window.setTimeout(() => {
      import("./utils/initialFX").then((module) => {
        window.dispatchEvent(new CustomEvent("portfolio-loader-open"));
        module.initialFX();
        setIsLoading(false);
      });
    }, 380);

    return () => window.clearTimeout(doneTimer);
  }, [dataReady, animDone, setIsLoading]);

  return (
    <div
      className={`loading-screen l6-overlay ${exiting ? "loading-screen-exit" : ""}`}
      aria-label="Loading portfolio"
    >
      <span className="l6-cross tl" aria-hidden="true">+</span>
      <span className="l6-cross tr" aria-hidden="true">+</span>
      <span className="l6-cross bl" aria-hidden="true">+</span>
      <span className="l6-cross br" aria-hidden="true">+</span>
      <div className="l6-word">
        VIKAS
        <div
          className="l6-fill"
          onAnimationEnd={() => setAnimDone(true)}
          aria-hidden="true"
        >
          VIKAS
        </div>
      </div>
    </div>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  function clear() {
    percent = 100;
    setLoading(100);
  }

  function loaded() {
    percent = 100;
    setLoading(100);
    return Promise.resolve(100);
  }

  return { loaded, percent, clear };
};
