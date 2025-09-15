"use client";

import { useLayoutEffect, useRef } from "react";
import GradientButton from "../components/GradientButton";
import {gsap} from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

export default function Hero() {

   
    gsap.registerPlugin(ScrollTrigger);
    gsap.registerPlugin(SplitText);

    const heroRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

  useLayoutEffect(() => {
    if (!heroRef.current) return;
       ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.killTweensOf("*");

    
   
    
    function init() {
        
        
        const ctx = gsap.context(() => {

       
            
            // Set initial visibility for all gsap-hidden elements
            gsap.set(".gsap-hidden", { visibility: "visible" });
        

            ScrollTrigger.create({
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                pin: true,
                pinSpacing: false,
                scrub: 1
            });
            
            SplitText.create("h1", {
                type: "lines,words",
                mask: "lines",
                autoSplit: true,
                onSplit(self) {
                    gsap.from(self.words, {
                        y: 100,
                        autoAlpha: 0,
                        duration: 1,
                        stagger: 0.1,
                        ease: "back"
                    });
                }
            });
            
            SplitText.create("h2", {
                type: "lines,words",
                mask: "lines",
                autoSplit: true,
                onSplit(self) {
                    gsap.from(self.words, {
                        y: 100,
                        autoAlpha: 0,
                        duration: 1,
                        delay: 0.3,
                        stagger: 0.15,
                        ease: "back"
                    });
                }
            });

            gsap.from(".gradient-btn", {
                y: 50,
                autoAlpha: 0,
                duration: 1,
                delay: 1.25,
                ease: "back"
            });

            gsap.from(".star", {
                scale: 0,
                autoAlpha: 0,
                transformOrigin: "50% 50%",
                duration: 1,
                delay: 0.5,
                ease: "back",
                onComplete: () => {
                    gsap.to(".star", {
                        rotate: "+=360",
                        duration: 20,
                        ease: "linear",
                        repeat: -1
                    });
                }
            });
        }, heroRef);

        return () => ctx.revert();
    }


   requestAnimationFrame(() => {
        init();
});



}, [pathname]);

    return (
        <>
            <div 
            ref={heroRef}
            className="relative overflow-hidden pt-10 ">
                <div className="main-container h-screen flex flex-col lg:justify-center items-start lg:py-12 max-lg:pt-40">

                    <h1 className=" gsap-hidden text-3xl lg:text-[3.2vw] uppercase font-heading font-semibold">Faisal Ahmed</h1>
                    <h2 className="gsap-hidden text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight mt-3 mb-6">Full Stack <br /> <span className="text-stroke">Developer</span></h2>
                    <GradientButton text="Let's Connect" link="mailto:ahmadfaiz500@gmail.com"
                        classname="gradient-btn gsap-hidden" />
                </div>

                <div className=" star gsap-hidden absolute -z-10 top-90 lg:top-25 right-[-12%]    lg:right-[-1%]">
                    <svg className="h-[55vw]   lg:h-[43vw]" viewBox="0 0 629 609" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M316.079 273.117L222.598 2.14087L183.994 16.7162L293.419 283.044L42.5 131.5L10.5 179L281.983 305.092L1.78917 400.905L15.8862 438.243L290.599 326.915L158.769 587.394L196.437 602.966L313.534 336.429L407.01 607.408L445.615 592.833L337.357 327.047L600.708 450.332L618.269 413.068L347.615 304.452L627.343 207.386L613.711 171.296L339.004 282.636L470.82 22.5168L433.166 6.57957L316.079 273.117Z" stroke="url(#paint0_linear_5_5)" strokeWidth="2" />
                        <defs>
                            <linearGradient id="paint0_linear_5_5" x1="8.60731" y1="420.379" x2="621.001" y2="189.169" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#FF4D6D" />
                                <stop offset="0.25" stopColor="#BD3EB2" />
                                <stop offset="0.5" stopColor="#7B2FF7" />
                                <stop offset="0.75" stopColor="#2F86F7" />
                                <stop offset="1" stopColor="#2FF7ED" />
                            </linearGradient>
                        </defs>
                    </svg>

                </div>

            </div>
        </>
    );
}