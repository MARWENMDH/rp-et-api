import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

const Descuser=()=>{
 const [user,setUser]=useState({})
 const [loading,setLoading]=useState(true)
 const [error,setError]=useState(false)

   const {id}=useParams()
   useEffect(()=>{
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res)=>setUser(res.data))
    .then(()=>setLoading(false))
    .catch((errors)=>setError(true))

   },[])

    return(
        <>
        {user.email}
        
        
        
        
        </>
    )
}

export default Descuser
