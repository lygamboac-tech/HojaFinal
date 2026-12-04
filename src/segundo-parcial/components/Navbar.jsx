import { useEffect, useState } from "react";
import { datos } from "../datos";

const links = [
  ["sobre-mi", "Sobre mí"], ["formacion", "Formación"],
  ["habilidades", "Habilidades"], ["contacto", "Contacto"],
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActivo(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <header className="nav">
      <div className="nav__in">
        <a href="#inicio" className="nav__logo">{datos.corto}</a>
        <button className="nav__burger" aria-label="Abrir menú" onClick={() => setAbierto(!abierto)}>
          {abierto ? "✕" : "☰"}
        </button>
        <nav className={"nav__links" + (abierto ? " open" : "")}>
          {links.map(([id, txt]) => (
            <a key={id} href={"#" + id} className={activo === id ? "on" : ""} onClick={() => setAbierto(false)}>{txt}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}