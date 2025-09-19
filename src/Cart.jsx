import React from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Cart() {
    const { state } = useLocation()
  return (
    <div>
        <div className='cart'>
        
        <h1>{state.title}</h1>
        <img src={state.image}/>
        <p>{state.about}</p>
        <h3>{state.dur}</h3>
        
            
        </div>
        <Link className='book' to="/timings">BOOK TICKETS</Link>
    </div>
  )
}

export default Cart