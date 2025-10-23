import React from 'react'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Home from './views/Home'
import About from './views/About'
import Contact from './views/Contact'
import Register from './views/Register'
import Dti from './views/Dti'
import Account from './views/Account'
import Marketing from './views/Marketing'
import NotFound from './views/NotFound'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/regiter" element={<Register />} />
          <Route path="/sau/dti" element={<Dti />} />
          <Route path="/sau/business/account" element={<Account />} />
          <Route path="/sau/business/marketing" element={<Marketing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
