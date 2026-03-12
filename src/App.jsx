import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const nome = "Irineu"
const logado = true

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Meu App React</h1>
     <p className='paragrafo'>Utilizando o vite!</p>

     <h3>{`Olá Meu nome é ${nome}`}</h3>

     <h2>Idade: {10+25}</h2>

     {logado ? <p>Você está logado!</p> : <p>Faça login para acessar o conteúdo</p>} 
    </>
  )
}

export default App
