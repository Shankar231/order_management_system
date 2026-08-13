import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import './App.css'
import MenuPage from './pages/Menus'
import CartPage from './pages/Cart'
import OrderStatus from './pages/OrderStatus'
import Login from './pages/Login'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-status" element={<OrderStatus />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
