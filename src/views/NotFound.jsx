import React from 'react'
import Menubar from './../Components/Menubar'
import Footer from '../Components/Footer'
export default function NotFound() {
  return (
    <>
    <Menubar/>
        <h1 style={{
            color:"#ff0000",
            textAlign:"center",
            marginTop:"50px"
        }}>ไม่พบหน้าที่คุณต้องการ 
        <br />
        กรุณาตรวจสอบ URL อีกครั้ง
        </h1> 
        <Footer/>
    </>
  )
}
