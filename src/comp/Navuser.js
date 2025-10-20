 
import { Link } from "react-router-dom"

const Navuser=({auth,setAuth})=>{

   

    return(
        <>
        <Link to='/'><li>Home</li></Link> 
        <br></br>


     

{auth?<>
    
    <button onClick={()=>setAuth(!auth)}>logout</button>
    <Link to='/Listuser'><li >Listuser</li></Link>
    </>
    :<button onClick={()=>setAuth(!auth)}>signin</button> }
        
        
           
        
        
        
        
        </>
    )
}

export default Navuser
