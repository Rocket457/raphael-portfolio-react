/* ===== Edit your info here ===== */
export const SITE = {
  name: "Raphael Soares",
  fullName: "Raphael Soares de Brito",
  email: "raphaelsoaresb@icloud.com",
  phone: "+55 (41) 99763-3131",
  whatsapp: "https://wa.me/5541997633131",
  timeZone: "America/Sao_Paulo",
};

export const NAV = [
  { to: "/music", label: "Music" },
  { to: "/about", label: "About" },
  { to: "/about#milestones", label: "Milestones" },
  { to: "/contact", label: "Contact" },
];

/* Works grid — each entry needs { yt | vm | file, cat, title, client }.
   For each yt id, put <id>.jpg (thumbnail) and <id>_prev.mp4 (short muted loop) in public/assets. */
export const CATEGORIES = [
  { key: "edit", label: "Video Editing", blurb: "Long-form interviews, YouTube full edits, sponsored ads and explainers." },
  { key: "motion", label: "Animation & Motion", blurb: "Livestream graphics, concept ads and motion studies." },
  { key: "music", label: "Music", blurb: "Animated album covers, typography visualizers and live visuals." },
];

/* "/" shows edit + motion; music lives on its own link, /music */
export const PAGES = {
  "/": { cats: ["edit", "motion"], tag: "Selected Works" },
  "/music": { cats: ["music"], tag: "Music Work" },
};

/* Highlights line inside the Video Editing header */
export const HIGHLIGHTS = [
  { n: "3.8M+ views", l: "on client videos" }, // sum of client YouTube videos, Dec 2026
  { n: "Worked with", l: "IQ Capital, Terabyte, Maicon Küster, VSH Partners, VSH Aposenta" },
];

export const WORKS = [
  { yt: "PL7LKUsCgIQ", cat: "edit", title: "Trading World Champion Reveals the Orderflow Strategy", full: "Trading World Champion Reveals the Orderflow Strategy That Won the Robbins Cup", client: "IQ Capital — Interview edit", credits: ["Interview edit"], about: "Robbins World Cup champion Chris Creamer breaks down the order-flow strategy behind his 100% month. I edited the interview — structure, pacing and story — while the intro was cut by another editor.", stat: "2.9M views" },
  { yt: "EoYKOpeR1WI", cat: "edit", title: "Top-Ranked Scalper vs. Quant", full: "TOP-RANKED SCALPER vs. QUANT (Live 1v1 Trading Duel)", client: "IQ Capital — Full edit", credits: ["Full edit", "Motion graphics"], about: "Live 1v1 trading duel: top scalper Fabio Valentini trades order flow by hand against ex market maker Matteo Conti and his 8 algo bots — same session, two desks. Full edit of the 50-minute episode, from raw multicam to final cut.", stat: "354K views" },
  { yt: "wdvMzTfJ1IE", cat: "edit", title: "I Broke Into Andrea Cimi’s House", full: "I Broke Into Andrea Cimi’s House and Forced Him to Make Me Money", client: "IQ Capital — Complete edit", credits: ["Edit", "Motion graphics", "Sound design", "Color grading", "Audio mix"], about: "Brandon breaks into pro trader Andrea Cimi’s house to watch a full live session — ES futures with order flow, then a 0DTE SPX trade that decides the day. Full post-production, from raw footage to final master." },
  { yt: "h52a9zFp1d8", cat: "edit", title: "This Setup Turned $10 Into $10,627 in 21 Days", full: "This Exact Setup Turned $10 Into $10,627 in Only 21 Days (Full Strategy Exposed)", client: "IQ Capital — Complete edit", credits: ["Edit", "Motion graphics"], about: "Breakdown of one trader’s gold scalping strategy — gold futures only, right after the 6 PM ET reopen — that passed a $50K challenge bought for $10 in 21 days." },
  { file: "masterclass-countdown", cat: "motion", title: "IQ Capital Quarterly Event — Countdown", full: "IQ Capital Quarterly Event — 5-minute livestream countdown + teaser", client: "IQ Capital — Livestream countdown", credits: ["Animation", "Motion graphics"], about: "Five-minute countdown that opened IQ Capital’s quarterly livestream event, closing on an English teaser. Fully animated by me — from the cinematic intro to the countdown loop." },
  { file: "iq-gameshow-transition", cat: "motion", title: "IQ Capital Game Show — Transition", full: "IQ Capital Game Show — Coin transition with sound design", client: "IQ Capital — Game show graphics", credits: ["Animation", "Motion graphics", "Sound design"], about: "Transition built for an IQ Capital game show — a gold IQ Capital coin spinning through smoke, cut to custom SFX. Made entirely in After Effects." },
  { file: "stream-background", cat: "motion", title: "IQ Capital Quarterly Event — Stream Background", full: "IQ Capital Quarterly Event — Animated livestream background", client: "IQ Capital — Livestream background", credits: ["Animation"], about: "Looping animated background built for the same IQ Capital quarterly livestream, designed to sit behind the hosts for the whole broadcast." },
  { yt: "lLfENY34J4E", cat: "edit", title: "IQ Capital — Trading Reel", client: "IQ Capital — Editing & motion", credits: ["Edit", "Motion graphics"], about: "Short-form trading reel for IQ Capital." },
  { yt: "n4sAn4z0gTE", start: 40, end: 98, cat: "edit", title: "Terabyte × Maicon Küster — Sponsored Ad", full: "Terabyte sponsored ad — Maicon Küster (0:40–1:38)", client: "Terabyte — Ad edit only", credits: ["Ad edit (0:40–1:38)", "Keying & compositing", "Motion graphics"], about: "Sponsored Terabyte segment inside Maicon Küster’s video. I edited only the ad (0:40–1:38) — keying, screen-recording inserts and on-screen graphics. The rest of the video was not edited by me." },
  { yt: "UspTGMew0-g", cat: "edit", title: "SoftBank’s Billion-Dollar AI Bet", client: "Filming, editing & motion", credits: ["Filming", "Edit", "Motion graphics"], about: "Business explainer for VSH Partners on SoftBank’s $2B bet on Intel and its plan to become the backbone of AI and chips. Shot, edited and animated end to end." },
  { yt: "vCqQjkjGzls", cat: "edit", title: "End of Minimum Retirement Age?", client: "Filming, direction & editing", credits: ["Direction", "Filming", "Edit", "Motion graphics"], about: "Explainer for VSH Aposenta on Brazil’s proposal to lower the minimum age for special retirement — turning a dense legal change into a clear, watchable video.", stat: "8K views" },
  { vm: "1167819596", cat: "motion", h: "1bfcd645bf", title: "Apple — Feel the Music", client: "Behance — Concept ad", credits: ["Concept", "Design", "Animation"], about: "Self-initiated concept ad for Apple Music, published as a Behance case study." },
  { vm: "1175591387", cat: "motion", h: "b1fc1e3fd1", title: "Frank Ocean — Endless", full: "Frank Ocean — Endless (OOH Poster Series)", client: "Behance — OOH posters", credits: ["Design", "Animation"], about: "Out-of-home poster series for Frank Ocean’s Endless — key visuals designed as print and animated as motion posters. Behance case study." },
  { vm: "1171764975", cat: "motion", h: "91705521b2", title: "AI Prompt — Motion Study", client: "Behance — Motion study", credits: ["Design", "Animation"], about: "Motion study animating an AI prompt interface — typing, UI states and transitions. Behance case study." },
  { file: "sleepleaps-summer", cat: "music", title: "碎夢飛躍SleepLeaps — 外面是夏天", full: "Animated album cover for 碎夢飛躍SleepLeaps — 外面是夏天", client: "Animated album cover — Unofficial", credits: ["Animation"], about: "Animated cover art for 碎夢飛躍SleepLeaps’ album 外面是夏天 (“It’s Summer Outside”). A non-commercial, unofficial fan work." },
  { file: "meme-collection", cat: "music", title: "衛柏Neon — MeMe Collection", full: "Animated album cover for 衛柏Neon — MeMe Collection", client: "Animated album cover — Unofficial", credits: ["Animation"], about: "Animated album cover for 衛柏Neon — MeMe Collection. A non-commercial, unofficial fan work." },
  { file: "newmind-projection", cat: "music", title: "Newmind — Live Show Projection", full: "Live show projection for Newmind (shoegaze band)", client: "Newmind — Live visuals", credits: ["Animation", "Motion graphics"], about: "Visual projection made for a live show by Newmind, a shoegaze band — glowing, distorted type and analog-style texture built to wash over the stage." },
  { yt: "n_9ICSWFVtI", cat: "music", title: "Brockhampton — Johnny", client: "Personal — Typography", credits: ["Typography", "Motion graphics", "Edit"], about: "Kinetic typography visualizer for Brockhampton’s “Johnny”. Short on screen, long in the making — every word hand-animated in After Effects." },
  { yt: "E6EEIv6wR5Q", cat: "music", title: "Nemmz — PTSD", client: "Personal — Filming & editing", credits: ["Motion graphics", "Edit"], about: "Personal visualizer for a song I had on repeat." },
  { yt: "OusZKz0zilE", cat: "music", title: "Blush — Doggy (Alt. Cut)", client: "Personal — Typography", credits: ["Typography", "Motion graphics"], about: "Fan-made typography visualizer for my favorite part of “Doggy”." },
  { yt: "m2e42HRdJMo", cat: "music", title: "Frank Ocean — Blonde", client: "Personal — Editing & motion", credits: ["Motion graphics", "Edit"], about: "Personal motion piece built around Frank Ocean’s Blonde." },
  { yt: "b0jxMFCnMVI", cat: "motion", title: "Nintendo DS 3D", client: "Personal — Motion", credits: ["Motion graphics"], about: "Personal 3D motion piece — a Nintendo DS." },
];

export const CLIENTS = ["IQ Capital", "VSH Partners", "VSH Aposenta"];

export const SERVICES = [
  "Educational Video Editing",
  "Long-form Interview Editing",
  "YouTube Full Edits",
  "Multicam & Audio Sync",
  "Shorts & Reels",
  "Motion Graphics",
];

export const TIMELINE = [
  {
    yt: "PL7LKUsCgIQ",
    year: "2.9M views",
    title: "Robbins Cup champion interview",
    text: "Edited the interview for IQ Capital — one of the channel’s most-watched long-form videos.",
  },
  {
    yt: "wdvMzTfJ1IE",
    year: "Full edit",
    title: "Andrea Cimi episode",
    text: "Complete edit of a one-hour episode for IQ Capital, from raw footage to final cut.",
  },
  {
    yt: "h52a9zFp1d8",
    year: "Full edit",
    title: "$10 to $10,627 strategy breakdown",
    text: "Complete edit of a gold scalping strategy breakdown for IQ Capital, from interview to graphics.",
  },
];

export const MILESTONES = [
  ["IQ Capital channel: 800 → 92K subscribers since I joined", "2026"],
  ["10M+ views on YouTube", "2026"],
  ["2.9M views — Robbins Cup champion interview", "2026"],
  ["Full edit — Andrea Cimi episode (IQ Capital)", "2026"],
];

export const FAQ = [
  ["What kind of videos do you edit?", "Educational content: long-form interviews and podcasts, expert conversations, lessons, courses and chart or screen-share explainers — plus the shorts and reels cut from them."],
  ["Do you handle the full edit?", "Yes. From raw footage to final export: assembly, multicam and audio sync, story cut, graphics, sound clean-up and color."],
  ["Can you also cut shorts from my long videos?", "Yes. I find the strongest standalone moments and format them vertically with titles and captions."],
  ["How long does an edit take?", "It depends on the length of the footage and the level of finishing. Send the project details and I will reply with a timeline."],
  ["Do you work with clients outside Brazil?", "Yes. I work remotely, in English, with creators and companies anywhere."],
  ["How do I request a quote?", "Fill in the form above or email me with your footage length, deadline and a reference video you like."],
];

export const PROJECT_TYPES = ["Long-form interview", "Educational video / course", "YouTube full edit", "Shorts & reels", "Other"];
