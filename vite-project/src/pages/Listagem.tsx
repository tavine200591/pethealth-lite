import { getPets } from "../services/storage";

export default function Listagem() {
  const pets = getPets();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Lista de Pacientes</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {pets.map((p: any, i: number) => (
          <li key={i}>
            {p.nome} - {p.especie} - Tutor: {p.tutor}
          </li>
        ))}
      </ul>
    </div>
  );
}