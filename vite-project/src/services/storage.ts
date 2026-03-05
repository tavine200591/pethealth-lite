export interface Pet {
  nome: string;
}

export interface Consulta {
  pet: string;
  data: string;
  horario: string;
  medico: {
    nome: string;
    crmv: string;
  };
}

export function getPets(): Pet[] {
  const pets = localStorage.getItem("pets");
  return pets ? JSON.parse(pets) : [];
}

export function savePet(pet: Pet) {
  const pets = getPets();
  pets.push(pet);
  localStorage.setItem("pets", JSON.stringify(pets));
}

export function saveConsulta(consulta: Consulta) {
  const consultas = localStorage.getItem("consultas");
  const lista: Consulta[] = consultas ? JSON.parse(consultas) : [];

  lista.push(consulta);

  localStorage.setItem("consultas", JSON.stringify(lista));
}

export function getConsultas(): Consulta[] {
  const consultas = localStorage.getItem("consultas");
  return consultas ? JSON.parse(consultas) : [];
}