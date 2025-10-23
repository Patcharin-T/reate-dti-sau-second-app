import React from 'react'

export default function Footer() {
    const Line = {
        marginTop:"200px",
        width:"80%"
    }
  return (
    <>  
    <div>
        <hr style={Line} />
        <h3 style={{display:"flex",justifyContent:"center",color:"black",textAlign:"center"}}>Created by Patcharin <br /> Copyright &copy; 2025 DTI-SAU</h3> 
    </div>
    </>
  )
}
