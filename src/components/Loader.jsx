import { useEffect, useState } from "react";

const COUNT_MS = 600, SLIDE_MS = 400; // ~1s total

export default function Loader({ onDone }) {
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t0 = Date.now();
    const id = setInterval(() => {
      const v = Math.min(100, Math.round((Date.now() - t0) / COUNT_MS * 100));
      setP(v);
      if (v >= 100) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (p < 100) return;
    setDone(true);
    const b = setTimeout(onDone, SLIDE_MS);
    return () => clearTimeout(b);
  }, [p]);

  return (
    <div id="loader" className={done ? "done" : ""}>
      <span className="mono">[Welcome]</span>
      <div className="count"><span className="num">{p}</span><span className="pc">%</span></div>
    </div>
  );
}
