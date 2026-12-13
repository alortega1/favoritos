export interface Lugar {
  id: number;
  nombre: string;
  ciudad: string;
  categoria: string;
  descripcion: string;
}

export type NuevoLugarInput = Omit<Lugar, "id">;
