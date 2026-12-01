export default function App(){
  return (
    <>
      <div>
        <h1>Primeiro projeto!</h1>
        <h2>Olá mundo!</h2>
        <Nome/>
        
        <Oferta titulo="Tenis Nike Air Max - 50% OFF" valor="R$1.500"/>
        <hr />
        <Oferta titulo="Meia Adidas 5 unidades - 10% OFF" valor="R$20"/>
        <hr />
        <Oferta2 
        titulo="Camiseta Polo - 30% OFF" 
        valor="R$80" 
        descricao="Camiseta de algodão, perfeita para o dia a dia"/>

      </div>
    </>
  )

}

export function Nome(){
  return (
    <>
    <h2>Olá Sujeito Programador seja bem vindo Rafael</h2>
    </>
  )
}
// Componente para exibir ofertas de forma padrão de utilizar props
export function Oferta(props){
  return (
    <>
      <h2>{props.titulo} Valor: {props.valor}</h2>
    </>
  )
}
// Destruturando props
export function Oferta2({titulo, valor, descricao}){
  return (
    <>
      <h2>{titulo} Valor: {valor}</h2>  
      <h3>Descrição:</h3>
      <p>{descricao}</p>
  </>
  )
} 