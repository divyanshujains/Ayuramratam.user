import React from 'react'
import Home from './pages/Home'
import { Routes } from 'react-router-dom'
import { Route, Router } from 'react-router-dom'
import Detailscenter from './pages/Detailscenter'
import Bookapointment from './pages/Bookapointment'
import Aiquiz from './pages/Aiquiz'
import Therapies from './pages/Therapies'
import Yogavideo from './pages/Yogavideo'
import HeroSection from './pages/HeroSection'


const App = () => {
  return (
    <div>
     <Routes>
        <Route path='/' element={<HeroSection />} />
      <Route path='/home' element={<Home />} />
      <Route path='/centerdetails' element={<Detailscenter />} />
      <Route path='/bookapointment' element={<Bookapointment />} />
      <Route path='/Ai' element={<Aiquiz />} />
      <Route path='/usertherapies' element={<Therapies />} />
          <Route path='/yogavideos' element={<Yogavideo />} />
     </Routes>
    </div>
  )
}

export default App
