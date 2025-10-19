import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/header/Header'
import { Routes, Route } from 'react-router-dom'
import { Chess } from './chess/Chess'
import { TicTacToe } from './tic-tac-toe/TicTacToe'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/chess" element={<Chess />} />
        <Route path="/tictactoe" element={<TicTacToe />} />
      </Routes>
    </>
  )
}

export default App
