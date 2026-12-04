import { datos } from "../datos";

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="sec">
      <h2>Sobre mí</h2>
      <div className="grid2">
        <div className="texto">
          <p>Soy estudiante de cuarto semestre de Ingeniería de Sistemas y egresada del colegio José Eusebio Caro. Aunque todavía no tengo experiencia laboral, tengo muchas ganas de aprender y de poner en práctica lo que estudio.</p>
          <p>Soy responsable, constante y curiosa. Disfruto trabajar en equipo y cuando algo no me sale, lo intento de nuevo hasta entenderlo.</p>
          <a className="btn btn--fill" href="#contacto">Hablemos</a>
        </div>
        <div className="card datos">
          <div><small>Estado civil</small><b>Soltera</b></div>
          <div><small>Edad</small><b>18 años</b></div>
          <div><small>Ciudad</small><b>{datos.ciudad}</b></div>
        </div>
      </div>
    </section>
  );
}