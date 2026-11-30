import PageTitle from "../components/PageTitle.jsx";
import AutoVideo from "../components/AutoVideo.jsx";
import WorkCard from "../components/WorkCard.jsx";
import { useVideoModal, useCurrentVideo } from "../components/VideoModal.jsx";
import { WORKS, CATEGORIES } from "../data.js";

export default function Home() {
  const open = useVideoModal();
  const hero = useCurrentVideo();

  return (
    <>
      <section className="hero">
        <PageTitle num="001" tag="Selected Works">Raphael Soares</PageTitle>
        {hero && <div className="hero-vid" onClick={() => open(hero.id, hero.title, hero.hash, hero.local)}>
          <AutoVideo key={hero.id} src={`/assets/${hero.id}_prev.mp4`} poster={`/assets/${hero.id}.jpg`} />
          <span className="ico cbox">
            <svg width="13" height="13" viewBox="0 0 11 11" fill="none" stroke="#fff" strokeWidth="1.1">
              <path d="M1 5.5h9M6 1.5l4 4-4 4" />
            </svg>
          </span>
        </div>}
      </section>

      {CATEGORIES.map(c => {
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
    </>
  );
}
