import { useState } from 'react'
import './App.css'
import Layout from './pages/Layout'
import {Route,Routes} from "react-router-dom"
import Home from './pages/Home'
import AI from './pages/AI'
import Gadget from './pages/Gadget'
import Phone from './pages/Phone'
import Software from './pages/Software'
import Inventions from './pages/Inventions'
import Cyber from './pages/Cyber'
import ComputerGames from './pages/ComputerGames'
import LatestNews from './pages/LatestNews'
import Other from './pages/Other'
function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='AI' element={<AI/>}/>
          <Route path='Gadget' element={<Gadget/>}/>
          <Route path='Phone' element={<Phone/>}/>
          <Route path='Software' element={<Software/>}/>
          <Route path='invention' element={<Inventions/>}/>
          <Route path='CyberSecurity' element={<Cyber/>}/>
          <Route path='ComputerGames' element={<ComputerGames/>}/>
          <Route path='LatestNews' element={<LatestNews/>}/>
          <Route path='Other' element={<Other/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
