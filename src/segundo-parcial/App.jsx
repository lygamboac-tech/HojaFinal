import { useRef } from "react";
import html2pdf from "html2pdf.js";
import "./estilos.css";
import Navbar from "./components/Navbar";
import Perfil from "./components/Perfil";
import SobreMi from "./components/SobreMi";
import Formacion from "./components/Formacion";
import Habilidades from "./components/Habilidades";
import Contacto from "./components/Contacto";
import BotonSubir from "./components/BotonSubir";
import PlantillaPDF from "./components/PlantillaPDF";
import { datos } from "./datos";

export default function App() {
  const cvRef = useRef();

  const descargarPDF = () => {
    const opciones = {
      margin: 0,
      filename: `HV_${datos.nombre.replace(/\s+/g, "_")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opciones).from(cvRef.current).save();
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Botón morado estilo píldora que combina con tu página */}
        <div className="container text-end mt-3">
          <button
            onClick={descargarPDF}
            style={{
              backgroundColor: "#634383",
              color: "#ffffff",
              border: "none",
              borderRadius: "50px",
              padding: "10px 24px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(99, 67, 131, 0.2)",
            }}
          >
            Descargar Hoja de Vida (PDF)
          </button>
        </div>

        <Perfil />
        <SobreMi />
        <Formacion />
        <Habilidades />
        <Contacto />
      </main>
      <footer className="foot">© 2026 {datos.nombre} · Ingeniería de Sistemas, UFPS Ocaña</footer>
      <BotonSubir />

      {/* Plantilla oculta que se convierte en el PDF de 1 sola hoja */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <PlantillaPDF ref={cvRef} />
      </div>
    </>
  );
}