import { useEffect, useRef } from "react";

/* Muted looping preview. React doesn't reliably set the `muted` attribute,
   which makes browsers block autoplay, so force it and start playback here. */
export default function AutoVideo(props) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const play = () => v.play().catch(() => {});
    play();
    v.addEventListener("canplay", play, { once: true });
    return () => v.removeEventListener("canplay", play);
  }, [props.src]);
  return <video ref={ref} autoPlay muted loop playsInline {...props} />;
}
