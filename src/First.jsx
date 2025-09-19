import React from 'react'
import look from  "./assets/look.webp"
import "./App.css"
import List from './List'
import { Link } from 'react-router-dom'
import { useState } from 'react'
  

function first() {
    const [name,setName]=useState("")
    const [pass,setPass]=useState("")

    const submit=(e)=>{
        
       
        
    if (name==="" || pass==="")
    {
        e.preventDefault() 
        alert("please fill the details")
    }
    }

  return (
    <div>
        <div style={{backgroundImage:`url(${look})`,height:"575px",width:"1270px"}}> 
        <div className='inner'>
            <p><b>movie tickets</b></p>

            <p1 className="one">user name</p1><br/>
            <input className='three' value={name} onChange={e=>setName(e.target.value)} /><br/>
            <p1 className="two">password</p1><br/>
            <input className='four'  value={pass} onChange={e=>setPass(e.target.value)}/>

            <Link className='btn' to="/List" onClick={(e) => submit(e)}>login</Link>
            

        </div>
        </div>


       
            
        
    </div>
  )
}

export default first