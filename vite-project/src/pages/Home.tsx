import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Bem-vindo ao Pet Health Lite 🐾</h1>
      <p>Sistema simplificado de gestão veterinária</p>

      <div style={{ marginTop: "40px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <button onClick={() => navigate("/pets")}>Cadastrar Pet</button>
        <button onClick={() => navigate("/consultas")}>Agendar Consulta</button>
        <button onClick={() => navigate("/listagem")}>Ver Pacientes</button>
      </div>
    </div>
  );
}