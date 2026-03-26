
import './Cell.css';

export default function Cell ({ go, setGo, id, cells, setCells, Cell, winningMessage }) {

    const handleClick = (e) => {
        const notTaken = !cells[id];   //if empty return true    

        if(winningMessage){
            return
        }
        
        if(notTaken){
            if(go === "circle"){
            handleCellChange("circle");
            setGo("cross");
           }else if (go === "cross"){
            handleCellChange("cross");
            setGo("circle");
        }
        }

        

    }

    const handleCellChange = (cellToChange) => {
        let copyCells = [...cells];
        copyCells[id] = cellToChange;
        setCells(copyCells);
    }

    return <div className='square' onClick={handleClick}>
        <div className={Cell}>{Cell ? (Cell === "circle" ? "O" : "X"):""}</div>
    </div>
}

