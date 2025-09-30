import { useState } from "react";
import "./Lottery.css";
import { genTicket , sum } from "./genTicket";

export default function Lottery(){
    let [ticket , setTicket] = useState(genTicket(3));
    let isWinning = sum(ticket) >= 14 ;

    let buyTicket = () => {
        setTicket(genTicket(3));
    }

    return (
        <div>
            <h1>Lottery Game</h1>
            <h3> If sum of digits is greater than 14 You Won Rewards </h3>
            <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>  
            </div>
            <button onClick={buyTicket} className="ticketButton">Buy new Ticket</button>
            <h3>{isWinning && "Congratulation , you won"}</h3>
            <h3>{isWinning || "Try Again"}</h3>
        </div>
    );
}
