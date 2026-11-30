import PageTitle from "../components/PageTitle.jsx";
import { useVideoModal } from "../components/VideoModal.jsx";
import { SITE, CLIENTS, SERVICES, TIMELINE, MILESTONES, WORKS } from "../data.js";

const fullTitle = id => WORKS.find(w => w.yt === id)?.full || "";

export default function About() {
  const open = useVideoModal();

  return (
    <>
      <section className="page-hero">
        <PageTitle num="002" tag="Who I am">About Me</PageTitle>
      </section>

      <section className="section about-info">
        <div className="rv">
          <p className="cap">Recent Clients</p>
          <ul className="list-12">{CLIENTS.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>

        <div className="rv">
          <p className="cap">Services</p>
          <ul className="list-20">{SERVICES.map(s => <li key={s}>{s}</li>)}</ul>
          <div className="col-contact">
            <p className="cap">Contact</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener">{SITE.phone}</a>
          </div>
        </div>

        <div className="philo rv">
          <h3>Editing, motion and music — one craft</h3>
          <p className="mono">
            I am a video editor and motion designer. Day to day I edit long-form educational content — interviews,
            expert conversations and chart explainers — turning hours of raw footage into a story people actually
            finish. Since I joined IQ Capital, the channel grew from 800 to 92K subscribers.
          </p>
          <p className="mono">
            I also animate from scratch: livestream countdowns and backgrounds, concept ads and motion studies. And
            music is where it all started — animated album covers and typography visualizers, every word timed to the
            beat. Whatever the format, I work story first and care about pace, sound and the small details that keep
            people watching.
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="statement rv"><span className="g">Over 10 million views</span><br />on YouTube.</h2>
        <div className="timeline">
          {TIMELINE.map((t, i) => (
            <div key={i} className="rv" style={t.yt ? { cursor: "pointer" } : undefined}
                 onClick={t.yt ? () => open(t.yt, fullTitle(t.yt)) : undefined}>
              <div className="img">
                {t.yt ? <img src={`/assets/${t.yt}.jpg`} alt="" loading="lazy" /> : <span className="mono">Coming soon</span>}
              </div>
              <p className="y">{t.year}</p>
              <p className="mono">{t.title}</p>
              <p className="mono d">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section awards" id="milestones">
        <div className="rv">
          <p className="label mono">Milestones</p>
          <h2 className="h2">Over 10 million views on educational content made to teach and to be watched to the end</h2>
        </div>
        <div className="aw-table rv">
          <span className="mono w">Selected Milestones</span><span className="mono w">Year</span>
          {MILESTONES.map(([m, y], i) => [<span key={`m${i}`}>{m}</span>, <span key={`y${i}`}>{y}</span>])}
        </div>
      </section>
    </>
  );
}
