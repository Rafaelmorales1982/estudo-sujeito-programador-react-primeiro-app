// Destruturando props
export default function Oferta2({ titulo, valor, descricao, cupom }) {
  return (
    <>
      <h2>
        {titulo} Valor: {valor}
      </h2>
      <h3>Descrição:</h3>
      <p>{descricao}</p>

      {/*Só redenriza na tela se tiver valor useState cupom */}
      
      {cupom && <p>Cupom: {cupom}</p>}
    </>
  );
}
