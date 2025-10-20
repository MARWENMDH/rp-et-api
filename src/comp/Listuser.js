import axios from "axios"
import { useEffect, useState } from "react"
import Carduser from "./Carduser"

const Listuser = () => {

    var [user, setUser] = useState([])
    var [error, setError] = useState(false)
    var [loading,setLoading]=useState(true)

    useEffect  (() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                 setUser(res.data)
                 console.log(res)})
            .then(()=>{
                 setLoading(false)
                 
            })

            .catch((errors) => {
                setError(true)
                console.log(errors)})
          
       

    }, [])


    return (
        <div>
            {
            loading && error===false ? 'zid osbor': loading===false? user.map((el) => <Carduser key={el.id} el={el} />): 'error'}




        </div>
    )
}

export default Listuser