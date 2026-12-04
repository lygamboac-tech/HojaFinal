import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { datos } from "../datos";

export default function Contacto() {
  const formRef = useRef();
  const [f, setF] = useState({ nombre: "", correo: "", mensaje: "" });
  const [estado, setEstado] = useState(null); // "enviando" | "exito" | "error"

  const cambio = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    setEstado("enviando");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setEstado("exito");
          setF({ nombre: "", correo: "", mensaje: "" });
        },
        () => {
          setEstado("error");
        }
      );
  };

  const wa = `https://wa.me/57${datos.celular}?text=${encodeURIComponent(
    "Hola Lauri, vi tu hoja de vida y me gustaría hablar contigo."
  )}`;

  return (
    <section id="contacto" className="sec contacto">
      <h2>Contacto</h2>
      <p className="lead">
        ¿Tienes una práctica, un proyecto o una vacante? Escríbeme: respondo rápido.
      </p>
      <div className="grid2">
        <div className="vias">
          <a className="card via" href={wa} target="_blank" rel="noreferrer">
            <span>💬</span>
            <div>
              <small>WhatsApp</small>
              <b>{datos.celular}</b>
            </div>
          </a>
          <a className="card via" href={"tel:+57" + datos.celular}>
            <span>📞</span>
            <div>
              <small>Llamar</small>
              <b>{datos.celular}</b>
            </div>
          </a>
          <a className="card via" href={"mailto:" + datos.correo}>
            <span>✉️</span>
            <div>
              <small>Correo</small>
              <b>{datos.correo}</b>
            </div>
          </a>
          <a className="card via" href={datos.github} target="_blank" rel="noreferrer">
            <span>🐙</span>
            <div>
              <small>GitHub</small>
              <b>lygamboac-tech</b>
            </div>
          </a>
        </div>

        <form ref={formRef} className="card form" onSubmit={enviar}>
          <h3>Déjame un mensaje</h3>
          <label>
            Tu nombre
            <input
              type="text"
              name="nombre"
              required
              value={f.nombre}
              onChange={cambio}
            />
          </label>
          <label>
            Tu correo electrónico
            <input
              type="email"
              name="correo"
              required
              value={f.correo}
              onChange={cambio}
            />
          </label>
          <label>
            Mensaje
            <textarea
              name="mensaje"
              rows="4"
              required
              value={f.mensaje}
              onChange={cambio}
            />
          </label>
          <button
            className="btn btn--fill"
            type="submit"
            disabled={estado === "enviando"}
          >
            {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
          </button>

          {estado === "exito" && (
            <div className="alert alert-success mt-3 mb-0" role="alert">
              ¡Mensaje enviado correctamente! Gracias por contactarme.
            </div>
          )}

          {estado === "error" && (
            <div className="alert alert-danger mt-3 mb-0" role="alert">
              Ocurrió un error al enviar el mensaje. Por favor, inténtalo de nuevo.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}