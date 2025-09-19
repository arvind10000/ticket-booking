import React from "react";

import promo1 from "./assets/p2.jpg"
import promo2 from "./assets/p1.jpg"
import promo3 from "./assets/p3.jpg"
import promo4 from "./assets/p4.jpg"
import promo5 from "./assets/p5.jpg"
import promo6 from "./assets/p6.jpg"
import promo7 from "./assets/p7.jpg"

function Promo() {
  return (
    <div className="slider">
      <div className="slides">
        <img src={promo1} alt="promo-1" />
        <img src={promo2} alt="promo-2" />
        <img src={promo3} alt="promo-3" />
         <img src={promo4} alt="promo-1" />
        <img src={promo5} alt="promo-2" />
        <img src={promo6} alt="promo-3" />
        <img src={promo7} alt="promo-2" />

      </div>
    </div>
  );
}

export default Promo;
