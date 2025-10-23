import React from 'react'
import Menubar from './../Components/Menubar'
import Welcome from './../Components/Welcome'
import Footer from '../Components/Footer'

export default function Home() {
  return (
    <>
    <Menubar/>
    <Welcome/>
      <h1>Home Page</h1>
      <Footer/>
    </>
  )
}
