import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import AboutMe from './components/AboutMe'
import Skill from './components/Skill'
import Contact from './components/Contact'
import Education from './components/Education'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/aboutme'element={<AboutMe/>}> </Route>
        <Route path='/skill' element={<Skill/>}></Route>
        <Route path='/education'element={<Education/>}> </Route>
        <Route path='/contact'element={<Contact/>}> </Route>

      </Routes>
    </div>
  )
}

export default App