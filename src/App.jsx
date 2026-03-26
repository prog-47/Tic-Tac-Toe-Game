import { useState } from 'react'
import './App.css'

//import Components
import GameBoard from './Components/GameBoard/GameBoard'
import GameMsg from './Components/GameMsg/GameMsg'

export default function App() {


  return (
   <main>
    <div className='Gameboard'>
     <GameBoard />
     <GameMsg />
     <></>
    </div>  
   </main>
  )
}
