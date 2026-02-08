import { Nota } from "./Nota";

type ListaNotasProps = {
  notas: string[];
  borrarNota: (index: number) => void;
};

export const ListaNotas = ({ notas, borrarNota }: ListaNotasProps) => {
  return (
    <div className="lista-notas">
      {notas.map((nota, index) => (
        <Nota
          key={index}
          texto={nota}
          borrarNota={() => borrarNota(index)}
        />
      ))}
    </div>
  );
};
