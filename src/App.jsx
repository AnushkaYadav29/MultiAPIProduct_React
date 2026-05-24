import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Products from './pages/Products'
import Receipes from './pages/Receipes'

import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Products />}
        />

        <Route
          path="/recipes"
          element={<Receipes />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App