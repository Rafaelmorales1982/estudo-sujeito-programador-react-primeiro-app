// Componente para exibir ofertas de forma padrão de utilizar props
export default function Oferta(props){
  return (
    <>
      <h2>{props.titulo} Valor: {props.valor}</h2>
      
      
      {/*Só redenriza na tela se tiver valor useState cupom */}
      {props.cupom && <p>Cupom = {props.cupom}</p>}
    </>
  )
}
