import { useState } from 'react';
import styles from './TicTacToe.module.css';
export function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    let [isNextX, setIsNextX] = useState(true);
    function handleClick(index) {
        // try {
            console.log(`Square ${index} clicked`);
            const newBoard = board.slice();
            if (newBoard[index] !== null) return; // prevent overwriting
            newBoard[index] = isNextX ? 'X' : 'O';
            setBoard(newBoard); 
            console.log(newBoard);
            setIsNextX(!isNextX);
            const winner = calculateWinner(newBoard);
            if (winner) {
                alert(`Player ${winner} wins!`);
                setBoard(Array(9).fill(null)); // reset board
            } 
            // throw new Error('Simulated error');
        // } catch (error) {
        //     console.error('An error occurred:', error);
        // }
    }
    function calculateWinner(board) {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    }
    return (
        <div>
            <h1>Tic Tac Toe</h1>
            <div className={styles.boardGrid}>
                {board.map((value, index) => { return(
                    <div key={index} className={styles.square} onClick={()=>handleClick(index)}>
                        {value}
                    </div>
                )})}
            </div>
        </div>
    );
}