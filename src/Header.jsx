import React from 'react'
import logos from "./assets/logo.png"
import { Link } from 'react-router-dom'
import { useState } from 'react'
import Promo from './Promo'
function Header() {
    const[search,setSearch]=useState("")

    const handle=()=>{
        if(search!=="aranmanai4"&& search!=="blue star"&& search!=="indian2"&& search!=="garudan" && search!=="kalvan"&& search!=="rasavathi" && search!=="yaavar"&&search!=="weapon")
        {
            alert("movie is not available")
        }
    }

  return (
    <div >
        <img style={{marginLeft:"30px",height:"100px"}} src={logos}/>
        <p style={{marginLeft:"960px",fontSize:"20px",position:"relative",bottom:"75px"}}> <i class="fa-solid fa-location-dot"></i> coimbatore</p>
        <Link to="/first"> <p  style={{marginLeft:"1150px",fontSize:"39px",position:"relative",bottom:"108px"}}><i class="fa-solid fa-user"></i></p></Link>
        <input style={{marginLeft:"360px",padding:"5px",paddingRight:"320px", position:"relative",bottom:"135px"}} placeholder=' Search for Movies'
            value={search} onChange={(e)=>setSearch(e.target.value)}
        />
        {search && (
        <button  className='ss' onClick={handle}>{search}
        </button>)}
        <Promo/>
    </div>
  )
}

export default Header