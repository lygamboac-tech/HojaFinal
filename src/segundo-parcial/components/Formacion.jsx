import { datos } from "../datos";

export default function Formacion() {
  return (
    <section id="formacion" className="sec">
      <h2>Formación</h2>
      <div className="line">
        {datos.formacion.map((f) => (
          <article className="card item" key={f.titulo}>
            <span className="dot">{f.icono}</span>
            <h3>{f.titulo}</h3>
            <p className="muted">{f.lugar}</p>
            <span className="chip">{f.estado}</span>
            <p>{f.detalle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}