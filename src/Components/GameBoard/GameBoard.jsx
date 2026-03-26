import './GameBoard.css'
import { useEffect, useState } from 'react';

import Cell from'../Cells/Cell.jsx'

const winningCombos = [
    //horizontal
    [0,1,2],
    [3,4,5],
    [6,7,8],

    //vertical
    [0,3,6],
    [1,4,7],
    [2,5,8],

    //curve
    [0,4,8],
    [2,4,6]
]

function GameBoard(){
    const [cells,setCells] = useState(["","","","","","","","",""])
    const [go, setGo] = useState("circle");
    const [winningMessage, setWinningMessage]  = useState("");

    useEffect(() => {
        winningCombos.forEach((combo) => {
            const circleWins = combo.every((cell) => cells[cell] === "circle");
            const crossWins = combo.every((cell) => cells[cell] === "cross");

            if(circleWins){
                setWinningMessage("Circle Wins");

            }else if(crossWins){
                setWinningMessage("Cross Wins");
            }
        })

    },[cells])

    useEffect(() => {
        if(cells.every((cell) => cell!== "") && !winningMessage){
            setWinningMessage("draw!");
        }
    },[cells, winningMessage]);

    return(
       <div className="container">
        <div className="gameboard">
            {cells.map((cell,index) => {
                return <Cell 
                            id={index} 
                            go={go} 
                            setGo={setGo} 
                            key={index} 
                            cells={cells} 
                            setCells={setCells} 
                            Cell={cell}
                            winningMessage={winningMessage}
                        />
            })}
        </div>
        <div>{winningMessage}</div>
        {!winningMessage && <div>{`its now ${go} turn!`}</div>}
        
       </div>
    )
}

export default GameBoard;