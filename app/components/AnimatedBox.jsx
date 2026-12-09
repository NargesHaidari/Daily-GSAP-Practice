"use client";

import gsap from "gsap";
import { useEffect } from "react";

export default function Box() {

  useEffect(()=>{

    const tl = gsap.timeline();

    tl.to(".box1", {
      x: 200,
      duration: 1,
    });

    tl.to(".box2", {
      x: 200,
      duration: 1,
    });

    tl.to(".box3", {
      x: 200,
      duration: 1,
    });

  }, [])

    return (
        <div className="p-20">
         <div className="box1 w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box2 w-20 h-20 bg-green-300 rounded mb-3"></div>
         <div className="box3 w-20 h-20 bg-green-300 rounded mb-3"></div>
        </div>
    );
}
