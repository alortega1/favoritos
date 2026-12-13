import React, { createContext, useContext, useState } from "react";
import { Lugar, NuevoLugarInput } from "../types/lugar";

interface LugaresContextData {
  lugares: Lugar[];
  agregarLugar: (nuevo: NuevoLugarInput) => void;
  eliminarLugar: (id: number) => void;
  obtenerLugarPorId: (id: number) => Lugar | undefined;
}

const LUGARES_INICIALES: Lugar[] = [
  {
    id: 1,
    nombre: "Cotopaxi",
    ciudad: "Latacunga",
    categoria: "Naturaleza",
    descripcion:
      "Volcán activo nevado rodeado por el Parque Nacional Cotopaxi, ideal para senderismo, avistamiento de fauna andina y fotografía de alta montaña.",
  },
  {
    id: 2,
    nombre: "Mitad del Mundo",
    ciudad: "Quito",
    categoria: "Cultura",
    descripcion:
      "Complejo turístico y monumento emblemático ubicado en la línea ecuatorial, con museos etnográficos y actividades culturales.",
  },
  {
    id: 3,
    nombre: "Baños de Agua Santa",
    ciudad: "Baños",
    categoria: "Aventura",
    descripcion:
      "Destino reconocido por sus cascadas como el Pailón del Diablo, aguas termales y deportes extremos como canopy y rafting.",
  },
];

const LugaresContext = createContext<LugaresContextData | undefined>(undefined);

export function LugaresProvider({ children }: { children: React.ReactNode }) {
  const [lugares, setLugares] = useState<Lugar[]>(LUGARES_INICIALES);

  const agregarLugar = (nuevo: NuevoLugarInput) => {
    const siguienteId =
      lugares.length > 0 ? Math.max(...lugares.map((l) => l.id)) + 1 : 1;

    const lugarCreado: Lugar = {
      id: siguienteId,
      ...nuevo,
    };

    setLugares((prev) => [lugarCreado, ...prev]);
  };

  const eliminarLugar = (id: number) => {
    setLugares((prev) => prev.filter((lugar) => lugar.id !== id));
  };

  const obtenerLugarPorId = (id: number): Lugar | undefined => {
    return lugares.find((lugar) => lugar.id === id);
  };

  return (
    <LugaresContext.Provider
      value={{ lugares, agregarLugar, eliminarLugar, obtenerLugarPorId }}
    >
      {children}
    </LugaresContext.Provider>
  );
}

export function useLugares(): LugaresContextData {
  const context = useContext(LugaresContext);
  if (!context) {
    throw new Error("useLugares debe utilizarse dentro de un LugaresProvider");
  }
  return context;
}
