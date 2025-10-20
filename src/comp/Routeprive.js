import { useNavigate } from "react-router-dom"

const Routeprive=({children,auth})=>{
    const navigate=useNavigate()
    return(
        <>
        
        {auth ? children : navigate('/')}
        
        </>
    )
}

export default Routeprive