import { useState } from "react"
import { useNavigate } from "react-router-dom"

function App() {

  const [inputfield,setinputfield]=useState({
      username:''
  })

  let navigate =useNavigate()

  const inputhandle=(event)=>{
    event.preventDefault()
    // console.log(inputfield.username);
    
    localStorage.setItem("username",JSON.stringify(inputfield.username))
    
    navigate('/Loginpage1')
  }

  const FormData=(event)=>{
    const {name,value}=event.target
    setinputfield(prevdata=>({
      ...prevdata,[name]:value
    }))
  }  


  return (
   <div>
     <center>
       <form onSubmit={inputhandle} >
        <input className="inputfield bg-white" type="text" name="username" value={inputfield.username} onChange={FormData} />
        <br />
        <button >Submit</button>
      </form>
     </center>
   </div>
  )
}

export default App
