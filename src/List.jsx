import React from 'react'
import { Link } from 'react-router-dom'
import f1 from "./assets/aranmanai4.jpg"
import f2 from "./assets/blue star.jpeg"
import f3 from "./assets/garudan.jpg"
import f4 from "./assets/indian2.jpg"
import f5 from "./assets/kalvan.jpeg"
import f6 from "./assets/Yaavarum_Vallavare.jpg"
import f7 from "./assets/rasavathi.jpeg"
import f8 from "./assets/Weapon.avif"
import Cart from './Cart'
import Header from './Header'
import Promo from './Promo'


function List() {
  return (
    <div >
    <Header/>
    
   
    <div className='final'>
    <p className='sp'>Recommended movies</p>
    
    <div className='yes'>
        <Link className='links' to="/Cart" state={{title:"ARANMANI 4",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024", image:f1,about:"After his sister's suspicious death, a man decides to discover the hidden truth, setting off a chasm for chaos and terror."}}> <img className='images' src={f1}/>
        <p>Aranmanai 4</p></Link>
        <Link className='links'  to="/Cart" state={{title:"BLUE STAR",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024", image:f2,about:"This inspiring story, set between 1992-1998, uses cricket as a metaphor to show that unity can defeat even the most formidable enemy."}}><img className='images' src={f2}/>
        <p>Blue star</p></Link>

        <Link className='links'  to="/Cart" state={{title:"GARUDAN",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024", image:f3,about:"It follows Sokkan,trusted confidante of two childhood friends,whose loyalty is changed by a dynamic between betrayal & survival."}}><img className='images' src={f3}/>
        <p>Garudan</p></Link>
        <Link className='links'  to="/Cart" state={{title:"INDIAN 2",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024", image:f4,about:"The story opens with a group of friends posting videos about the corruption and inefficiencies of the Indian public service sector."}}><img className='images' src={f4}/>
        <p>Indian2</p></Link>
    </div>

        <div className='no'>
             <Link className='links'  to="/Cart" state={{title:"KALVAN",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024", image:f5,about:"The story revolves around two friends attempting to kill an adopted grand father in an accidental death by elephant to claim the compensation"}}><img className='images' src={f5}/>
             <p>Kalvan</p></Link>
            <Link className='links'  to="/Cart" state={{title:"YAAVAR",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024",  image:f6,about:"A man experiences a supernatural occurrence at his apartment; a soap opera being telecast exclusively on his TV, which shows the future."}}><img className='images' src={f6}/>  <p>Yaavar</p>
                </Link>
               <Link className='links'  to="/Cart" state={{title:"RASAVATHI",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024",  image:f7,about:"Plot. Rasavathi is a Tamil romantic action thriller that follows Sadhasiva Pandian, a reclusive Siddha doctor with a traumatic past, who finds solace"}}><img className='images' src={f7}/><p>rasavathi</p></Link>
               
               <Link className='links'  to="/Cart" state={{title:"WEAPON",dur:"2h 21m • Comedy , Thriller • UA • 9 Aug, 2024",   image:f8,about:"Story follows the teacher and a father searching for answers, uncovering deep, unsettling conspiracy. The movie is known for its structure."}}><img className='images' src={f8}/>
               <p>Weapon</p></Link>
        </div>
        </div>
    </div>
  )
}

export default List