import { useNavigate } from "react-router-dom"
function HomeButton(){

  const navigate= useNavigate()


  return(
    <>
    <div>
    <button onClick={()=>navigate("/")}>Go to Home</button>
    <button style={{marginLeft:"20px"}} onClick={()=>navigate("/useState")}>useState</button>
    <button style={{marginLeft:"20px"}} onClick={()=>navigate("/context")}>Context</button>
    <button style={{marginLeft:"20px"}} onClick={()=>navigate("/redux")}>Reudx</button>
    <button style={{marginLeft:"20px"}} onClick={()=>navigate("/rtk")}>RTK</button>
    </div>
    </>
  )
} 
export default HomeButton;