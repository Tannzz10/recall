import React from 'react'
import Footer from '../footer/footer'
import Header from '../header/Header'
import { Outlet } from 'react-router-dom'
function Outlet() {
  return (
    <>
        <Header />
        <Outlet />
        <Footer/>
    </>
  )
}

export default Outlet
