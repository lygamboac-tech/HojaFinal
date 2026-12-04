import { datos } from "../datos";

export default function Habilidades() {
  return (
    <section id="habilidades" className="sec">
      <h2>Habilidades</h2>
      <div className="grid2">
        <div className="card"><h3>Técnicas</h3><div className="chips">{datos.tecnicas.map((t) => <span className="chip" key={t}>{t}</span>)}</div></div>
        <div className="card"><h3>Personales</h3><div className="chips">{datos.personales.map((t) => <span className="chip rosa" key={t}>{t}</span>)}</div></div>
      </div>
    </section>
  );
}