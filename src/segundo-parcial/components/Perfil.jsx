import { datos } from "../datos";

export default function Perfil() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__txt">
        <span className="badge"><i /> Disponible para prácticas y primeros proyectos</span>
        <h1>{datos.nombre}</h1>
        <p className="hero__sub">Estudiante de Ingeniería de Sistemas que aprende rápido, cumple lo que promete y convierte ideas en páginas web claras y fáciles de usar.</p>
        <div className="hero__btns">
          <a className="btn btn--fill" href="#contacto">Escríbeme</a>
          <a className="btn btn--line" href="#sobre-mi">Conóceme</a>
        </div>
        <ul className="hero__pts">
          <li>⚡ Aprendo rápido</li><li>🤝 Trabajo en equipo</li><li>✅ Responsable</li>
        </ul>
      </div>
      <div className="hero__art" aria-hidden="true"><span>LG</span></div>
    </section>
  );
}