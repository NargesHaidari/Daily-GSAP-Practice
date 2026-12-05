
"use client";

import gsap from "gsap";
import { useEffect } from "react";

export default function Box() {
  useEffect(()=>{

    gsap.to(".box1", {x: 200, duration: 1})

    const ctx = gsap.context(()=>{
        gsap.from(".box2", {x: 200, duration: 1})
    })

    gsap.fromTo(
        ".box3",
        {
            x: 800,
            opacity: 0,
        },
        {
            x: 0,
            opacity: 1,
            duration: 1,
        }
    );

    gsap.set(".box4", { x: 200, opacity: 0});
    gsap.to(".box4", {x: 0, duration: 1, opacity: 1})

    return ()=> ctx.revert()

  }, [])

    return (
        <div>
            <div className="box1 inline-flex bg-green-100">Hello GSAP</div><br />
            <div className="box2 inline-flex bg-blue-100">Hello GSAP</div><br />
            <div className="box3 inline-flex bg-red-100">Hello GSAP</div><br />
            <div className="box4 inline-flex bg-orange-100">Hello GSAP</div>
        </div>
    );
}
