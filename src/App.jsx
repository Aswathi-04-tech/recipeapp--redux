import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import View from './pages/View'
import Fvrt from './pages/Fvrt'
import Pgnf from './pages/Pgnf'
import Header from './components/Header'

function App() {

  return (
    <>
    <Header/>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/:id/view' element={<View/>}></Route>
      <Route path='/fvrt' element={<Fvrt/>}></Route>
      <Route path='/*' element={<Pgnf/>}></Route>
     </Routes>
    </>
  )
}

export default App
