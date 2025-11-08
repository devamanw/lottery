import { useState } from 'react'
import './App.css'
import Lottery from './lottery.jsx'
import {sum} from './helper.js'
function App() {
   let winCondition=(ticket)=>{
     return  ticket.every((num)=>num===ticket[0]);
    //  sum(ticket)===15
    }
  return (
    
    <>
      <div>
        <Lottery n={3} winnigSum={15} winCondition={winCondition}/>
        </div>
    </>
  )
}

export default App
