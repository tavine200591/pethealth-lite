import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { savePet } from "../services/storage";

const schema = z.object({
  nome: z.string().min(2, "Nome obrigatório"),
  especie: z.string().min(2),
  tutor: z.string().min(3),
});

type FormData = z.infer<typeof schema>;

export default function Pets() {
  const { register, handleSubmit, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    savePet(data);
    alert("Pet cadastrado!");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Cadastrar Pet</h2>
      <input {...register("nome")} placeholder="Nome" />
      <input {...register("especie")} placeholder="Espécie" />
      <input {...register("tutor")} placeholder="Tutor" />
      <br /><br />
      <button type="submit">Salvar</button>
    </form>
  );
}