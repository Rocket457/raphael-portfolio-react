/* iOS-style rolling digits; columns roll in when the parent .rv gets .in (see style.css) */
export default function RollNumber({ value }) {
  return (
    <span className="roll" aria-label={value}>
      {[...value].map((ch, i) => /\d/.test(ch) ? (
        <span key={i} className="roll-d" aria-hidden="true">
          <span className="roll-col" style={{ "--d": ch, transitionDelay: `${.35 + i * .12}s` }}>
            {"0123456789".split("").map(n => <span key={n}>{n}</span>)}
          </span>
        </span>
      ) : <span key={i} className="roll-c" aria-hidden="true" style={{ transitionDelay: `${.35 + i * .12}s` }}>{ch}</span>)}
    </span>
  );
}
