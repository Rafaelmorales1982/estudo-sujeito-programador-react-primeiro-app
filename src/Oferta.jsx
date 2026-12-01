// Componente para exibir ofertas de forma padrão de utilizar props
export default function Oferta(props){
  return (
    <>
      <h2>{props.titulo} Valor: {props.valor}</h2>
    </>
  )
}
