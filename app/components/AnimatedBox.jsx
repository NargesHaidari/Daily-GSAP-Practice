"use client";

import gsap from "gsap";
import { useEffect } from "react";

export default function Box() {
  
  useEffect(()=>{

    gsap.to(".box", {
      x: 900,
      duration: 1.5,
      repeat: -1,
      rotation: 360,
      yoyo: true,
      ease: "power1.inOut",
      stagger: {
        each: 0.2,
        from: "start"
      }
    })

  }, [])

    return (
        <div className="p-20">
         <div className="box w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box w-20 h-20 bg-green-300 rounded"></div>
        </div>
    );
}
