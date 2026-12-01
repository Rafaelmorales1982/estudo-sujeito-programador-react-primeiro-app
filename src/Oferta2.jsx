// Destruturando props
export default function Oferta2({ titulo, valor, descricao }) {
  return (
    <>
      <h2>
        {titulo} Valor: {valor}
      </h2>
      <h3>Descrição:</h3>
      <p>{descricao}</p>
    </>
  );
}
