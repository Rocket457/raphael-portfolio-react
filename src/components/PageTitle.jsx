/* Big display heading with the small "001 [Selected Works]" tag */
export default function PageTitle({ children, num, tag, after }) {
  return (
    <h1 className="display rv">
      <span className="nm">{children}</span>
      <span className="tag">
        <span className="n">{num}</span>
        <span className="mono">[{tag}]</span>
      </span>
      {after}
    </h1>
  );
}
