import React from 'react'
import Home from './pages/Home'
// import {BrowserRoutes,Routes, Route} from "react-router-dom"
import {BrowserRouter, Routes,Route} from "react-router-dom"
import Layout from './pages/Layout/Layout'
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route path="/home" element={<Home/>}/>
      </Route>
      </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
