import React from 'react'
import { Link } from 'react-router-dom'

export default function Menubar() {
    const menuLink = {
        textDecoration: "none",
        fontWeight: "bold",
        color:"White"
        
    }
  return (
    <>
      <div style={{
                display:"flex",padding:"15px",
                justifyContent:"center",
                gap:"20px",backgroundColor:"#ff0000ff"
                }}>
            <Link style={menuLink} to='/'>Home</Link>
            <Link style={menuLink} to='/about'>About</Link>
            <Link style={menuLink} to='/contact'>Contact</Link>
            <Link style={menuLink} to='/regiter'>Regiter</Link>
            <Link style={menuLink} to='/sau/dti'>DTI</Link>
            <Link style={menuLink} to='/sau/business/account'>Account</Link>
            <Link style={menuLink} to='/sau/business/marketing'>Marketing</Link>
      </div>
    </>
  )
}
