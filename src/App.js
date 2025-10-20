
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './comp/Home';
import Listuser from './comp/Listuser';
import Navuser from './comp/Navuser';
import Descuser from './comp/Descuser';
import { useState } from "react"
import Routeprive from './comp/Routeprive';

function App() {
   const [auth,setAuth]=useState(false)
  return (
    <div >

      
      <Navuser auth={auth} setAuth={setAuth}/>
  <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/Listuser' element={<Routeprive auth={auth}><Listuser/></Routeprive> }></Route>
    <Route path='/Descuser/:id' element={<Routeprive auth={auth}><Descuser/></Routeprive>}></Route>
  </Routes>


      
      
     

    </div>
  );
}

export default App;
