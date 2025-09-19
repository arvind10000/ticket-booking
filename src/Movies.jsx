import React, { useState } from 'react';
import "./App.css";
import Promo from './Promo';
import { Link } from 'react-router-dom';

function Movies() {
  let seat = [], seat2 = [], seat3 = [];
  for(let i=1;i<=32;i++) seat.push(i);
  for(let i=33;i<=128;i++) seat2.push(i);
  for(let i=129;i<=160;i++) seat3.push(i);

  const [clickedSeatsA, setClickedSeatsA] = useState(Array(seat.length).fill(false));
  const [clickedSeatsB, setClickedSeatsB] = useState(Array(seat2.length).fill(false));
  const [clickedSeatsC, setClickedSeatsC] = useState(Array(seat3.length).fill(false));

  const selectedSeats = [
    ...seat.filter((_, i) => clickedSeatsA[i]),
    ...seat2.filter((_, i) => clickedSeatsB[i]),
    ...seat3.filter((_, i) => clickedSeatsC[i])
  ];

  const pricePerSeat = 120;
  const totalAmount = selectedSeats.length * pricePerSeat;

  return (
    <div>
      <Promo/>
      <button style={{marginLeft:"380px",padding:"30px",paddingRight:"200px",marginTop:"20px",paddingLeft:"200px"}}>screen</button>
      <div className='whole'>
        <div className='a'>
          {seat.map((s,i)=>(
            <button
              className='seats'
              key={s}
              style={{padding:"3px",width:"29px",height:"30px",backgroundColor:clickedSeatsA[i]?"red":"pink"}}
              onClick={()=>{ const n=[...clickedSeatsA]; n[i]=!n[i]; setClickedSeatsA(n); }}
            >{s}</button>
          ))}
          
        </div>
        <br/>
        <div className='b'>
          {seat2.map((s,i)=>(
            <button
              className='seats1'
              key={s}
              onClick={()=>{ const n=[...clickedSeatsB]; n[i]=!n[i]; setClickedSeatsB(n); }}
              style={{padding:"3px",width:"29px",height:"30px",backgroundColor:clickedSeatsB[i]?"red":"pink"}}
            >{s}</button>
          ))}
        </div>
        <div className='c'>
          {seat3.map((s,i)=>(
            <button
              className='seats1'
              key={s}
              onClick={()=>{ const n=[...clickedSeatsC]; n[i]=!n[i]; setClickedSeatsC(n); }}
              style={{padding:"3px",width:"29px",height:"30px",backgroundColor:clickedSeatsC[i]?"red":"pink"}}
            >{s}</button>
          ))}
          <p className='price'>ELITE - 120</p>
        </div>
      </div>
      <div className='btn2'> 
        <button style={{background:"red",width:"20px",height:"20px"}}></button> <p> filled</p>
        <button style={{background:"pink",width:"20px",height:"20px"}}></button> <p> available</p>
      </div>
      <div className="summary" style={{marginTop:"20px",textAlign:"center"}}>
        <h3>Selected Seats: {selectedSeats.length}</h3>
        <p>{selectedSeats.length > 0 ? selectedSeats.join(", ") : "No seats selected"}</p>
        {selectedSeats.length > 0 && <p className='ok'> <b>Total Amount: ₹{totalAmount}</b></p>}
        <Link className='btn5' to="/Pay">proceed to pay</Link>
      </div>
    </div>
  )
}

export default Movies;
