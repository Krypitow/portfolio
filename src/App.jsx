import { useState } from "react";
import { translations } from "./data/translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Agency from "./components/Agency";
import Contact from "./components/Contact";

export default function App() {
  const [lang, setLang] = useState("fr");
  const t = translations[lang];

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar t={t} lang={lang} setLang={setLang} />
      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <Projects t={t} />
      <Experience t={t} />
      <Agency t={t} />
      <Contact t={t} />
    </div>
  );
}
