import { useVideoModal } from "./VideoModal.jsx";
import AutoVideo from "./AutoVideo.jsx";

export default function WorkCard({ work, index }) {
  const open = useVideoModal();
  const id = work.yt || work.vm || work.file;
  const ph = !id;

  return (
    <article className={`work rv${ph ? " ph" : ""}`} onClick={ph ? undefined : () => open(id, work.full || work.title, work.h, !!work.file)}>
      <div className="thumb">
        {ph ? (
          <span className="mono">Coming soon</span>
        ) : (
          <>
            <AutoVideo src={`/assets/${id}_prev.mp4`} poster={`/assets/${id}.jpg`} />
            <span className="play cbox mono">Play</span>
          </>
        )}
      </div>
      <div className="meta">
        <div style={{ minWidth: 0 }}>
          <div className="t">{work.title}</div>
          <div className="c mono">{work.client}</div>
        </div>
        <span className="i">[{index + 1}]</span>
      </div>
    </article>
  );
}
