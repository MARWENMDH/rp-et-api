import { Link } from "react-router-dom"

const Carduser=({el})=>{
    return(
        <div>


       <Link to={`/Descuser/${el.id}`}> {el.name}</Link>
        
        
        
        </div>
    )
}

export default Carduser