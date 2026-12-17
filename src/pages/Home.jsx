import PageTitle from "../components/PageTitle.jsx";
import AutoVideo from "../components/AutoVideo.jsx";
import WorkCard from "../components/WorkCard.jsx";
import { useVideoModal, useCurrentVideo } from "../components/VideoModal.jsx";
import { Link } from "react-router-dom";
import RollNumber from "../components/RollNumber.jsx";
import { WORKS, CATEGORIES, PAGES, TOTAL_VIEWS } from "../data.js";

export default function Home({ page = "/" }) {
  const { cats, tag } = PAGES[page];
  const isMusic = page === "/music";
  const open = useVideoModal();
  const hero = useCurrentVideo();

  return (
    <>
      <section className="hero">
        <PageTitle num="001" tag={tag} side={!isMusic && (
          <span className="views"><RollNumber value={TOTAL_VIEWS} /><span className="views-l mono">views</span></span>
        )} after={hero && (
          <span className="hero-vid" title={hero.title} onClick={() => open(hero.id, hero.title, hero.hash, hero.local)}>
            <AutoVideo key={hero.id} src={`/assets/${hero.id}_prev.mp4`} poster={`/assets/${hero.id}.jpg`} />
          </span>
        )}>Raphael Soares</PageTitle>
      </section>

      {CATEGORIES.filter(c => cats.includes(c.key)).map(c => {
        const list = WORKS.filter(w => w.cat === c.key);
        return (
          <section key={c.key} id={c.key} className="work-cat">
            <header className="cat-head rv">
              <h2 className="h2">{c.label}</h2>
              <p className="cat-blurb">{c.blurb}</p>
              <span className="cat-n mono">{String(list.length).padStart(2, "0")}</span>
            </header>
            <div className="works">
              {list.map((w, i) => <WorkCard key={w.yt || w.vm || w.file} work={w} index={i} />)}
            </div>
          </section>
        );
      })}

      <p className="more-link mono rv">
        {isMusic ? <Link to="/">← Video editing & motion work</Link> : <Link to="/music">Music work — album covers & visualizers →</Link>}
      </p>
    </>
  );
}
