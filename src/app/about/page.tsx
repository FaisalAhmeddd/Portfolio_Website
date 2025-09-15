"use client";

import {gsap} from "gsap";
import { useEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";

export default function About() {

    const aboutRef = useRef(null);
    useEffect(() =>{
        SplitText.create(".about-text",{
            type:"lines,chars,words",
            onSplit(self){
                gsap.set(self.chars,{
                    opacity: 0.25,
                });
                gsap.to(self.chars,{
                    opacity: 1,
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: "top 70%",
                        end: "center center",
                        scrub: 1

                    }
                })
            }
        })
    })

    return (
        <>
            <div
            ref={aboutRef}
            className="relative h-screen z-20 bg-white rounded-tl-[60px] rounded-tr-[60px] ">
                <div className="about-text main-container py-4 lg:py-12 h-full flex justify-center items-center font-heading text-black text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.25]">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magnam molestias fugiat praesentium dolores autem laborum fuga nesciunt numquam tempora magni explicabo placeat dolorem quidem ut voluptatibus sit ab id, beatae, quae odio provident voluptas ipsa! Magni excepturi, molestias modi porro, fugiat voluptate, minima architecto reiciendis vel provident sequi perferendis suscipit?
                </div>

            </div>
        </>
    )
}