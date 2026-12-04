import { forwardRef } from "react";
import { datos } from "../datos";

const PlantillaPDF = forwardRef((props, ref) => {
  return (
    <div
      ref={ref}
      style={{
        width: "8.5in",
        minHeight: "10.8in",
        padding: "0.55in 0.65in",
        backgroundColor: "#ffffff",
        color: "#2d2a32",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Encabezado con tus datos reales */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderBottom: "2px solid #634383",
          paddingBottom: "18px",
          marginBottom: "20px",
          gap: "20px",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #f3e8ff, #d8b4fe)",
            color: "#634383",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "26px",
            fontWeight: "bold",
            flexShrink: 0,
          }}
        >
          LG
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#4c1d95" }}>
            {datos.nombre || "Lauri Yuliany Gamboa Carreño"}
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "14px", fontWeight: "600", color: "#634383" }}>
            Estudiante de Ingeniería de Sistemas · UFPS Ocaña
          </p>
          <p style={{ margin: "5px 0 0", fontSize: "11.5px", color: "#444" }}>
            Ocaña, Norte de Santander · Tel/WhatsApp: 313 466 3641
          </p>
          <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#444" }}>
            Correo: lygamboac@ufpso.edu.co · GitHub: github.com/lygamboac-tech
          </p>
        </div>
      </div>

      {/* Perfil Profesional */}
      <div style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            color: "#634383",
            borderBottom: "1px solid #e9d5ff",
            paddingBottom: "4px",
            marginBottom: "8px",
          }}
        >
          Perfil Profesional
        </h2>
        <p style={{ fontSize: "13px", lineHeight: "1.55", margin: 0, textAlign: "justify" }}>
          Estudiante de cuarto semestre de Ingeniería de Sistemas y egresada del Colegio José Eusebio Caro. 
          Aprendo rápido, cumplo lo que prometo y convierto ideas en páginas web claras y fáciles de usar. 
          Me caracterizo por ser responsable, constante y curiosa; disfruto trabajar en equipo y perseverar 
          ante los retos técnicos hasta dominarlos.
        </p>
      </div>

      {/* Formación Académica */}
      <div style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            color: "#634383",
            borderBottom: "1px solid #e9d5ff",
            paddingBottom: "4px",
            marginBottom: "10px",
          }}
        >
          Formación Académica
        </h2>

        <div style={{ marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}>
            <strong>Ingeniería de Sistemas</strong>
            <span style={{ color: "#634383", fontWeight: "600" }}>En curso (4.° semestre)</span>
          </div>
          <div style={{ fontSize: "12.5px", color: "#555" }}>
            Universidad Francisco de Paula Santander (UFPS) – Ocaña
          </div>
          <p style={{ fontSize: "12.5px", margin: "3px 0 0", color: "#444" }}>
            Programación, bases de datos y desarrollo web con React.
          </p>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13.5px" }}>
            <strong>Bachiller Académico</strong>
            <span style={{ color: "#634383", fontWeight: "600" }}>Egresada en 2024</span>
          </div>
          <div style={{ fontSize: "12.5px", color: "#555" }}>
            Colegio José Eusebio Caro
          </div>
          <p style={{ fontSize: "12.5px", margin: "3px 0 0", color: "#444" }}>
            Educación media completa.
          </p>
        </div>
      </div>

      {/* Habilidades */}
      <div style={{ display: "flex", gap: "24px" }}>
        <div style={{ flex: 1 }}>
          <h2
            style={{
              fontSize: "14px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "#634383",
              borderBottom: "1px solid #e9d5ff",
              paddingBottom: "4px",
              marginBottom: "10px",
            }}
          >
            Habilidades Técnicas
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git y GitHub"].map((skill) => (
              <span
                key={skill}
                style={{
                  backgroundColor: "#f3e8ff",
                  color: "#634383",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <h2
            style={{
              fontSize: "14px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "#634383",
              borderBottom: "1px solid #e9d5ff",
              paddingBottom: "4px",
              marginBottom: "10px",
            }}
          >
            Habilidades Personales
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {[
              "Responsabilidad",
              "Trabajo en equipo",
              "Aprendizaje rápido",
              "Comunicación",
              "Organización",
            ].map((skill) => (
              <span
                key={skill}
                style={{
                  backgroundColor: "#fce7f3",
                  color: "#831843",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default PlantillaPDF;