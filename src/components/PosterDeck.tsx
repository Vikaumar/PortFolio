import { useRef, useState } from "react";

interface DeckItem {
  num: string;
  tag: string;
  title: string;
  body: string;
  tone: "orange" | "yellow" | "teal" | "cream";
}

const deckItems: DeckItem[] = [
  {
    num: "01 / ACHIEVEMENT",
    tag: "HackToCrack 2.0",
    title: "NATIONAL CHAMPION",
    body: "Ranked 1st among 6,400+ competing teams; shipped a working full-stack AI prototype in 36 hours.",
    tone: "orange",
  },
  {
    num: "02 / MAJOR PROJECT",
    tag: "Climate Risk Velocity",
    title: "69% PRECISION / 51D LEAD",
    body: "Formulated an EVT-Clustering framework on 14+ years of market data (3,500+ records) deployed on Vercel.",
    tone: "yellow",
  },
  {
    num: "03 / PRODUCTION AI",
    tag: "Milaap Platform",
    title: "92%+ FACE MATCH",
    body: "Trained an OpenCV LBPH model paired with a two-step auth Django backend and GeoIP tracking at 99%+ uptime.",
    tone: "teal",
  },
  {
    num: "04 / ALGORITHMS",
    tag: "Competitive Coding",
    title: "1,250+ PROBLEMS",
    body: "800+ solved on LeetCode (Max 1567), 3-Star on CodeChef (Max 1708), and 300+ on GeeksforGeeks.",
    tone: "cream",
  },
];

const PosterDeck = () => {
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const dragStartX = useRef<number | null>(null);

  const cycleDeck = (dir: 1 | -1) => {
    setOrder((prev) => {
      if (dir > 0) return [...prev.slice(1), prev[0]];
      return [prev[prev.length - 1], ...prev.slice(0, -1)];
    });
  };

  return (
    <div className="deck-section">
      <div className="career-section-label">
        <p className="section-kicker">SPOTLIGHT DECK / INTERACTIVE</p>
        <p>Click or drag horizontally to cycle through highlights.</p>
      </div>

      <div className="deck-layout">
        <div className="deck-stage" aria-live="polite">
          {order.map((itemIdx, pos) => {
            const item = deckItems[itemIdx];
            const isTop = pos === 0;
            const offsetX = pos * 8;
            const offsetY = pos * 10;
            const scale = 1 - pos * 0.04;
            const rotate = isTop ? 0 : pos % 2 === 0 ? -1.4 : 1.4;

            return (
              <div
                key={item.num}
                className={`deck-card deck-tone-${item.tone}`}
                style={{
                  zIndex: 10 - pos,
                  opacity: 1 - pos * 0.14,
                  transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                  pointerEvents: isTop ? "auto" : "none",
                }}
                onPointerDown={
                  isTop
                    ? (e) => {
                        dragStartX.current = e.clientX;
                      }
                    : undefined
                }
                onPointerUp={
                  isTop
                    ? (e) => {
                        if (dragStartX.current === null) return;
                        const dx = e.clientX - dragStartX.current;
                        dragStartX.current = null;
                        if (Math.abs(dx) < 8 || dx < -24) cycleDeck(1);
                        else if (dx > 24) cycleDeck(-1);
                      }
                    : undefined
                }
              >
                <div className="deck-card-top">
                  <span>{item.num}</span>
                  <span>{item.tag}</span>
                </div>
                <div className="deck-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <div className="deck-card-foot">Click or drag card →</div>
              </div>
            );
          })}
        </div>

        <div className="deck-controls">
          <div className="deck-counter">
            CARD 0{order[0] + 1} / 0{deckItems.length}
          </div>
          <p className="deck-controls-copy">
            Key milestones, production model metrics, and competitive programming benchmarks in one compact stack.
          </p>
          <div className="deck-nav-btns">
            <button
              type="button"
              className="deck-btn"
              onClick={() => cycleDeck(-1)}
              data-cursor="disable"
            >
              ← Prev
            </button>
            <button
              type="button"
              className="deck-btn"
              onClick={() => cycleDeck(1)}
              data-cursor="disable"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosterDeck;
