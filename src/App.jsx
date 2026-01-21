import React from 'react'
import {  Link, Route, Routes } from 'react-router'
import Home from "./pages/Home"
import Agency from "./pages/Agency"
import Project from "./pages/Project"

function App() {
  return (
    <div>
      <Link to="/">Home</Link>
      <Link to="/about">Agency</Link>
      <Link to="/project">Project</Link>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path="/about" element={<Agency/>}/>
        <Route path='/project' element={<Project/>} />
      </Routes>
    </div>
  )
}

export default App