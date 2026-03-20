import { useState } from 'react'
import './app.css'
import { Header } from './components/Header'
import { Route, Routes } from 'react-router-dom'
import { Inicio } from './components/Inicio'
import { Conteudo } from './components/Conteudo'
import { Sobre } from './components/Sobre'

export function App() {

  return (
    <>
      <Header />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/conteudo" element={<Conteudo />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </div>
    </>
  )
}
