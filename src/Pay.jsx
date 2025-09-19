import React from 'react'
import look from "./assets/ppp.jpg"
import gpay from "./assets/gpay.jpg"
import Ppay from "./assets/phone.jpg"
import paypay from "./assets/paypal.jpg"
import { Link } from 'react-router-dom'
import { useState } from 'react'
import qrs from "./assets/qr.jpg"

function Pay() {
    const[clicks,setClicks]=useState(false)

    const give=()=>{
        setClicks(true)
    }
  return (
    <div>
         <img style={{
            marginLeft:"500px",
            marginTop:"40px",
            
         }} src={look} />



         <p style={{marginLeft:"480px",fontSize:"25px",marginTop:"40px"}}>choose payment method
         </p>

        <div className='payment'>

         
        <button onClick={give}><img src={paypay}/></button>
        <button onClick={give}><img src={gpay}/></button>
        <button onClick={give}><img src={Ppay}/></button>
           

       
         </div>
          {clicks && <img className='qr' src={qrs}/>}
    </div>
  )
}

export default Pay