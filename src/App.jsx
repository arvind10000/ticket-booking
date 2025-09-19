import React from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Movies from './Movies'
import First from './first'
import List from './List'
import Cart from './Cart'
import Header from './Header'
import Timings from './Timings'
import Promo from './Promo'
import Pay from './Pay'


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/First" element={<First/>}/>
          <Route  path="/movies" element={<Movies/>}/>
          <Route path="/list" element={<List/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/header" element={<Header/>}/>
          <Route path="/timings" element={<Timings/>}/>
          <Route path="/promo" element={<Promo/>}/>
          <Route path="/pay" element={<Pay/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App