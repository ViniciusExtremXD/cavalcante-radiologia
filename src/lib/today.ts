import { useEffect, useState } from "react";

/*
 * Dia da semana no horário de Brasília (0 = domingo), para destacar o horário de "hoje".
 * Só é calculado no navegador, depois de montar: o HTML pré-renderizado sai sem "hoje" (não depende do dia do build).
 */
export function useToday(): number | null {
  const [day, setDay] = useState<number | null>(null);
  useEffect(() => {
    try {
      const name = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/Sao_Paulo" }).format(new Date());
      const index = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(name);
      setDay(index >= 0 ? index : new Date().getDay());
    } catch {
      setDay(new Date().getDay());
    }
  }, []);
  return day;
}
