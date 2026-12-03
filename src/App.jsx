import Nome from './Nome.jsx';
import Oferta from './Oferta.jsx';
import Oferta2 from './Oferta2.jsx';
import {useState} from 'react';

export default function App(){
  const [cupom, setCupom] = useState("CupomPR10");
  const [user, setUser] = useState("Visitante");

  function usuario(){
    setUser("Rafael Morales");
  }

function resgataCupom(){
  setCupom("CUPOM RESGATADO!");
}

let idade = 18;

  return (
    <>
      <div>
        <h1>Ofertas online!</h1>
        <Nome usuario={user}/>

        {/*Só redenriza na tela se tiver valor useState cupom */}
        {cupom && <h4>Cupom primeira compra é: {cupom}</h4>}

      <button onClick={resgataCupom}>Resgatar Cupom</button>
      <button onClick={usuario}>Acessar 1</button>
      <button onClick={() => setUser("Elaine") }>Acessar 2</button>


        <hr />

        <Oferta titulo="Tenis Nike Air Max - 50% OFF" valor="R$1.500" cupom={cupom}/>

        <hr />

        <Oferta titulo="Meia Adidas 5 unidades - 10% OFF" valor="R$20" cupom={cupom}/>

        <hr />
        <Oferta2 
        titulo="Camiseta Polo - 30% OFF" 
        valor="R$80" 
        descricao="Camiseta de algodão, perfeita para o dia a dia"
        cupom={cupom}/>

        <hr />
        
      {/*Só redenriza na tela se tiver valor useState cupom */}
      {/*Utilizando operador ternário */}
      {cupom === "CupomPR10" ? (
        <strong>Cupom primeira compra : {cupom}</strong>
      ) : (
      <strong>Cupom disponível: {cupom}</strong>
      )}

      {idade >= 18 ? (
        <p>Maior de idade</p>
        ):(
          <p>Menor de idade</p>
        )}

      </div>
    </>
  )

}

