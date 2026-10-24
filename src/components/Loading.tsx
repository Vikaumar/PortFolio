import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent < 100) return;

    const loadedTimer = window.setTimeout(() => {
      setLoaded(true);
    }, 250);
    const completeTimer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 800);

    return () => {
      window.clearTimeout(loadedTimer);
      window.clearTimeout(completeTimer);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let exitTimer: number | undefined;
    import("./utils/initialFX").then((module) => {
      setClicked(true);
      exitTimer = window.setTimeout(() => {
        module.initialFX();
        setIsLoading(false);
      }, 500);
    });
    return () => {
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [isLoaded, setIsLoading]);

  return (
    <div className={`loading-screen ${clicked ? "loading-screen-exit" : ""}`}>
      <div className="loading-header">
        <span className="loader-title">VK / 26</span>
        <span className="loader-meta">FULL-STACK DEVELOPER</span>
      </div>
      <div className="loading-content">
        <div className="loading-kicker">PORTFOLIO / LOADING</div>
        <div className="loading-word">VIKAS</div>
        <div className="loading-progress">
          <span style={{ width: `${percent}%` }} />
        </div>
        <div className="loading-status">
          <span>{loaded ? "READY TO EXPLORE" : "PREPARING EXPERIENCE"}</span>
          <strong>{percent}%</strong>
        </div>
      </div>
      <div className="loading-footer">BUILDING USEFUL THINGS, ONE PROJECT AT A TIME</div>
    </div>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
