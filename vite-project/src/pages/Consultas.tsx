import { useForm } from "react-hook-form";
import { getPets, saveConsulta } from "../services/storage";

const medico = { nome: "Dr. Silva", crmv: "12345" };

interface FormData {
  pet: string;
  data: string;
  horario: string;
}

export default function Consultas() {
  const pets = getPets();
  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    saveConsulta({ ...data, medico });
    alert("Consulta agendada!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Agendar Consulta</h2>

      <select {...register("pet")}>
        {pets.map((p: any, i: number) => (
          <option key={i} value={p.nome}>{p.nome}</option>
        ))}
      </select>

      <input type="date" {...register("data")} />
      <input type="time" {...register("horario")} />
      <br /><br />

      <button type="submit">Agendar</button>
    </form>
  );
}