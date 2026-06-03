import { useState } from 'react'
import './App.css'
import axios from "axios"
import { useEffect } from 'react'
function App(){
  const [User, setUser] = useState([])

  async function fetchdata(){

    const response=await  axios.get("/api/emp")

    setUser(response.data)
   
    
  }

  useEffect(() => {
    fetchdata()
  }, [])
  

  return (
  <>
      <h1>Employees of Amazon</h1> 
      <ul>{
        User.map(user=>{
         return(
          <div key={user.id}>
          <li>{user.name}</li> <p>post {user.post}</p> 
          <br/>
          </div>
         )
        })}</ul>
  </>
  )
}

export default App
