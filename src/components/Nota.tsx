type NotaProps = {
  texto: string;
  borrarNota: () => void;
};

export const Nota = ({ texto, borrarNota }: NotaProps) => {
  return (
    <div className="nota">
      <p>{texto}</p>
      <button className="btn-borrar" onClick={borrarNota}>
        Borrar
      </button>
    </div>
  );
};
