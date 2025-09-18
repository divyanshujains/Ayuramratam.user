import React from 'react'
import Home from './pages/Home'
import { Routes } from 'react-router-dom'
import { Route, Router } from 'react-router-dom'
import Detailscenter from './pages/Detailscenter'
import Bookapointment from './pages/Bookapointment'

const App = () => {
  return (
    <div>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/centerdetails' element={<Detailscenter />} />
      <Route path='/bookapointment' element={<Bookapointment />} />
     </Routes>
    </div>
  )
}

export default App
