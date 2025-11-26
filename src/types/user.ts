export interface User {
  id: string;
  name: string;
  role: "admin" | "professor" | "aluno";
}
