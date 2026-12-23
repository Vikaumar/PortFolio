import { useEffect, useMemo, useRef, useState } from "react";
import { lenis } from "./Navbar";
import "./styles/CommandPalette.css";

interface CommandItem {
  label: string;
  meta: string;
  run: () => void;
}

const scrollToTarget = (selector: string) => {
  const target = document.querySelector(selector);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset: 0 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
};

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2000);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      { label: "Go to Top / Hero", meta: "Section", run: () => scrollToTarget("#landingDiv") },
      { label: "Go to About Me", meta: "Section", run: () => scrollToTarget("#about") },
      { label: "Go to What I Do", meta: "Section", run: () => scrollToTarget(".whatIDO") },
      { label: "Go to Education & Spotlight Deck", meta: "Section", run: () => scrollToTarget(".career-section") },
      { label: "Go to Selected Projects (Work)", meta: "Section", run: () => scrollToTarget("#work") },
      { label: "Go to Tech Stack & Cadence", meta: "Section", run: () => scrollToTarget("#techstack") },
      { label: "Go to Contact", meta: "Section", run: () => scrollToTarget("#contact") },
      {
        label: "Copy Email (vikas11ku22@gmail.com)",
        meta: "Action",
        run: () => {
          navigator.clipboard?.writeText("vikas11ku22@gmail.com").catch(() => {});
          showToast("Copied vikas11ku22@gmail.com");
        },
      },
      {
        label: "Download Updated Resume (PDF)",
        meta: "File",
        run: () => window.open("/ResumeMain.pdf", "_blank", "noreferrer"),
      },
      {
        label: "Open GitHub (@Vikaumar)",
        meta: "External",
        run: () => window.open("https://github.com/Vikaumar", "_blank", "noreferrer"),
      },
      {
        label: "Open LinkedIn Profile",
        meta: "External",
        run: () => window.open("https://www.linkedin.com/in/vikas-kumar-536bb428a/", "_blank", "noreferrer"),
      },
      {
        label: "Open LeetCode (800+ Solved)",
        meta: "External",
        run: () => window.open("https://leetcode.com/u/Vikas_Kumar11/", "_blank", "noreferrer"),
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const open = () => {
      setIsOpen(true);
      setQuery("");
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    };

    const onOpenEvent = () => open();
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          if (!prev) {
            setQuery("");
            setSelectedIndex(0);
            requestAnimationFrame(() => inputRef.current?.focus());
          }
          return !prev;
        });
      }
    };

    window.addEventListener("open-cmdk", onOpenEvent);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-cmdk", onOpenEvent);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onDialogKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      } else if (e.key === "ArrowDown" && filtered.length) {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length) {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        const cmd = filtered[selectedIndex];
        setIsOpen(false);
        cmd.run();
      }
    };
    document.addEventListener("keydown", onDialogKey);
    return () => document.removeEventListener("keydown", onDialogKey);
  }, [isOpen, filtered, selectedIndex]);

  return (
    <>
      {isOpen && (
        <div
          className="cmdk-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className="cmdk-dialog">
            <div className="cmdk-input-wrap">
              <span className="cmdk-prompt">CMD&gt;</span>
              <input
                ref={inputRef}
                className="cmdk-input"
                type="text"
                placeholder="Jump to a section, open projects, or copy email..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="cmdk-list">
              {filtered.length ? (
                filtered.map((cmd, idx) => (
                  <button
                    key={cmd.label}
                    type="button"
                    className={`cmdk-item ${idx === selectedIndex ? "is-selected" : ""}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      setIsOpen(false);
                      cmd.run();
                    }}
                    data-cursor="disable"
                  >
                    <span>{cmd.label}</span>
                    <span className="cmdk-meta">{cmd.meta}</span>
                  </button>
                ))
              ) : (
                <div className="cmdk-empty">No matching commands</div>
              )}
            </div>
            <div className="cmdk-footer">
              <span>↑↓ Navigate · ↵ Run</span>
              <span>ESC Close</span>
            </div>
          </div>
        </div>
      )}

      <div className={`cmdk-toast ${toast ? "is-shown" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
};

export default CommandPalette;
