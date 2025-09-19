import React from 'react'
import "./App.css"
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Promo from './Promo';

function Timings() {
const[click,setClick]=useState(false);

  const colour=()=>{
    setClick(true);
  }
  return (
        <div>
        <Promo/>
    
        
        
        <div className='timing'>

          <div className='day'>
             <button onClick={colour}> 12<sup>th</sup> sep</button>
          </div>
          <div  className='day'>
           <button  onClick={colour}>13<sup>th</sup> sep</button>

          </div>
           <div  className='day'>
            <button  onClick={colour}>13<sup>th</sup> sep</button>

          </div>
          
             {click && 
             <div className='time'>

                     <div className='on'>
                     <Link to="/movies">10:00AM</Link>
                     </div>

                        <div className='on'>
                        <Link to="/movies">01:00AM</Link>
                        </div>

                         <div  className='on'>
                         <Link to="/movies">40:00AM</Link>
                       </div>
                         <div className='on'>
                         <Link to="/movies">07:00AM</Link>
                         </div>
                     




             </div>}
          
        </div>

        </div>
   
  )
}

export default Timings