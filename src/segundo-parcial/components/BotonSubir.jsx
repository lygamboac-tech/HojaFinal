import { useEffect, useState } from "react";

export default function BotonSubir() {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const h = () => setVer(window.scrollY > 400);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <button className={"subir" + (ver ? " ver" : "")} aria-label="Volver arriba"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
  );
}