
import React from 'react'
import {  Routes,Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './Page/Home'
import About from './Page/About'
import Courses from './Page/Courses'
import Services from './Page/Services'
import Contact from './Page/Contact'

export const Routers = () => {
  return (
   <Routes>

     <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/courses' element={<Courses/>}/>
      <Route path='/services' element={<Services/>}/>
       <Route path='/contact' element={<Contact/>}/>

     
     </Route>


   </Routes>

  )
}

export default Routers
