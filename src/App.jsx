import Nome from './Nome.jsx';
import Oferta from './Oferta.jsx';
import Oferta2 from './Oferta2.jsx';
import {useState} from 'react';

export default function App(){
  const [cupom, setCupom] = useState("PR10OFF");

function resgataCupom(){
  setCupom("CUPOM RESGATADO!");
}

  return (
    <>
      <div>
        <h1>Ofertas online!</h1>
        <Nome/>

        <h4>Cupom primeira compra é: {cupom}</h4>

      <button onClick={resgataCupom}>Resgatar Cupom</button>

        <hr />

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

