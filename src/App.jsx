import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";
import { VideoModalProvider } from "./components/VideoModal.jsx";
import { useReveal } from "./hooks.js";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

const TITLES = { "/": "Raphael Soares — Video Editor", "/about": "About — Raphael Soares", "/contact": "Contact — Raphael Soares", "/music": "Music Work — Raphael Soares" };

export default function App() {
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";
  const [loaded, setLoaded] = useState(!isHome); // preloader only on first load of home

  useEffect(() => {
    document.title = TITLES[pathname] || TITLES["/"];
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return void setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useReveal(loaded, pathname);

  return (
    <VideoModalProvider>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Header isHome={isHome} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/music" element={<Home page="/music" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </VideoModalProvider>
  );
}
