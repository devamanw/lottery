import { useState } from 'react';
import './lottery.css';
import { genticket, sum } from './helper.js';
import Ticket from './Ticket.jsx';
import Button from './Button.jsx';

export default function Lottery({n,winCondition}) {
  let [ticket, setTicket] = useState(genticket(n));

  // Check if the ticket is winning
  let isWinning = winCondition(ticket);

  // Generate new random ticket
  let buyTicket = () => {
    setTicket(genticket(n));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>
      <div className="Ticket">
        <Ticket  ticket={ticket}/>
        <Button action={buyTicket}/>
    <h3 className={isWinning ? 'win-text' : 'lose-text'}></h3>
    {isWinning
        ? '🎉 Congratulations, You Won! 🎉😂'
          : '😔 Try Again -Better Luck next time'}
      </div>

    </div>
    // <div className="lottery-container">
    //   <h1 className="title">🎰 Lottery Game 🎰</h1>

    //   <div className="ticket">
    //     {/* {ticket.map((num, index) => (
    //       <span key={index} className="ticket-number">
    //         {num}
    //       </span>
    //     ))} */}
    //     <p></p>
    //   </div>

    //   <button className="generate-btn" onClick={buyTicket}>
    //     Buy New Ticket 🎟️
    //   </button>

    //   <h3 className={isWinning ? 'win-text' : 'lose-text'}>
    //     {isWinning
    //       ? '🎉 Congratulations, You Won! 🎉😂'
    //       : '😔 Try Again -Better Luck next time'}
    //   </h3>
    // </div>
  );
}
