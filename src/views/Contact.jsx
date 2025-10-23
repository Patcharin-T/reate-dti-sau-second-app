import './../App.css'
import Menubar from './../Components/Menubar'
import Welcome from '../Components/Welcome'
import Footer from '../Components/Footer'
export default function Contact() {
  const dti_center = {
    textAlign: "center",
    color: "#0d00ff"
  }
  return (
    <>
    <Menubar/>
    <Welcome/>
      <h1 style={{color:"red",textAlign:"center"}}>Hello....Patcharin </h1>
      <h1 style={dti_center}>Hi......Patcharin</h1>
      <hr />
      <p style={dti_center}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste a enim optio consequatur in ab error, tenetur nam quod est.
      </p>
      <hr />
      <p style={dti_center}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur quas cumque delectus inventore perferendis illo dicta provident dolore veniam tempora!</p>
      <Footer/>
    </>
  )
}


