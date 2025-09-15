"use client";

import GradientButton from "./GradientButton";
import {  useRef } from "react";
import {gsap} from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

export default function CTA() {

    gsap.registerPlugin(ScrollTrigger);

    const ctaRef = useRef(null);

    useEffect(() =>{
        gsap.from(ctaRef.current,{
            backgroundColor: "#FFF",
            color: "#000",
            scrollTrigger:{
                trigger: ctaRef.current,
                start: "center bottom",
                end: "60% bottom",
                scrub: 1
            }
        })
    })

    return (
        <div ref={ctaRef}>
            <div className="main-container py-20 lg:py-28 h-full flex flex-col gap-8 justify-center">
                <h4 className="max-w-6xl mx-auto text-2xl lg:text-5xl text-center leading-[1.25]">
  Freelance projects,collaborations and full-time oppurtinities.Lets connect.
</h4>
                <GradientButton text="Book a Call" link="" classname="self-center"/>
            </div>
        </div>
    )
}