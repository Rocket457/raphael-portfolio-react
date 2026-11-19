import { SITE } from "../data.js";

export default function Footer() {
  return (
    <footer className="site-footer mono">
      <span>© Copyright {new Date().getFullYear()} &nbsp;|&nbsp; {SITE.fullName}</span>
      <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        Back to top ↑
      </a>
    </footer>
  );
}
