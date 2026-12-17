import { WORKS } from "../data.js";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const Ctx = createContext(() => {});
export const useVideoModal = () => useContext(Ctx);
/* YouTube by default; Vimeo when a privacy hash is given */
const embedUrl = (v, w) => v.hash
  ? `https://player.vimeo.com/video/${v.id}?h=${v.hash}&autoplay=1&dnt=1`
  : `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${w?.start ? `&start=${w.start}&end=${w.end}` : ""}`;
const CurCtx = createContext(null);
export const useCurrentVideo = () => useContext(CurCtx); // last video opened, null until first click

export function VideoModalProvider({ children }) {
  const [video, setVideo] = useState(null); // { id, title }
  const [current, setCurrent] = useState(null);
  const open = useCallback((id, title = "", hash, local = false) => { setVideo({ id, title, hash, local }); setCurrent({ id, title, hash, local }); }, []);
  const close = () => setVideo(null);

  useEffect(() => {
    const onKey = e => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const work = video && WORKS.find(w => (w.yt || w.vm || w.file) === video.id);

  return (
    <Ctx.Provider value={open}>
      <CurCtx.Provider value={current}>{children}</CurCtx.Provider>
      {video && (
        <div id="modal" className="open" role="dialog" aria-modal="true" onClick={e => e.target === e.currentTarget && close()}>
          <div className="box">
            <div className="bar">
              <span className="mono">{video.title}</span>
              <button className="mono" onClick={close}>Close</button>
            </div>
            <div className="frame">
              {video.local
                ? <video src={`/assets/${video.id}.mp4`} autoPlay controls playsInline />
                : <iframe
                    src={embedUrl(video, work)}
                    title={video.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />}
            </div>
            {work?.about && (
              <div className="info">
                <div>
                  <p className="cap mono">Client</p>
                  <p>{work.client}</p>
                  {work.stat && <p className="stat">{work.stat}</p>}
                </div>
                <div>
                  <p className="cap mono">My role</p>
                  <ul>{work.credits.map(c => <li key={c}>{c}</li>)}</ul>
                </div>
                <div className="about">
                  <p className="cap mono">Context</p>
                  <p>{work.about}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
