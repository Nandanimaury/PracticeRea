function Hero() {
  return (
    <div>
        <h1 style={{backgroundColor:"pink", textAlign:"center", width: "500px", height : "100px", margin:"20px auto", fontSize:"20px", fontWeight:"bold" }}>I am Hero</h1>
    </div>
  )
}
export default Hero 

function Header(){

    return(
        <>
   <h1 style={{backgroundColor:"pink", textAlign:"center", width: "500px", height : "100px", margin:"20px auto", fontSize:"20px", fontWeight:"bold" }}>Hello React Ji</h1>
</>
    )
}




function Footer() {
  return (
    <div>
        <h1 style={{backgroundColor:"pink", textAlign:"center", width: "500px", height : "100px", margin:"20px auto", fontSize:"20px", fontWeight:"bold" }}>I am footer</h1>
    </div>
  )
}

export {Header as MyHead , Footer as MyFoot}