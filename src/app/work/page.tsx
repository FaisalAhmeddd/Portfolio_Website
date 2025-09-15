"use client";
import Link from "next/link";
import GradientButton from "../components/GradientButton";
import Image from "next/image";
import projects from "../components/ProjectData";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";


export default function Work() {

    gsap.registerPlugin(ScrollTrigger);


    const workRef = useRef<HTMLDivElement>(null);
    const projectRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!projectRef.current || !workRef.current) return;

        const ctx = gsap.context(() => {
            const projectWidth = projectRef.current!.scrollWidth;
            const viewportWidth = window.innerWidth;
            const scrollDistance = projectWidth - viewportWidth;

            // Only create animation if there's content to scroll
            if (scrollDistance > 0) {
                gsap.to(projectRef.current, {
                    x: -scrollDistance,
                    ease: "linear", // Changed from "linear" to "none" for smoother performance
                    scrollTrigger: {
                        trigger: workRef.current,
                        start: "top top",
                        end: () => `+=${scrollDistance + viewportWidth}`, // Adjusted end calculation
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        onRefresh: () => {
                            // Recalculate on refresh
                            const newProjectWidth = projectRef.current!.scrollWidth;
                            const newScrollDistance = newProjectWidth - window.innerWidth;
                            return newScrollDistance > 0;
                        }
                    }
                });
            }
        }, workRef);


        return () => {
            ctx.revert();
        };
    }, [])
    return (
        <>
            <div
                ref={workRef}
                className="h-screen bg-white text-black py-24 lg:py-40">
                {/* title wrapper */}
                <div className="main-container pb-8 lg:pb-12 flex max-md:flex-col gap-6 justify-between items-start md:items-end">
                    <div className="max-w-xl">
                        <h3 className="mb-3">Selected Work</h3>
                        <p className="text-lg lg:text-xl">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero quae est tenetur quo, ab labore?</p>

                    </div>
                    <GradientButton text="Explore All" link="/projects" classname="btn-light" />
                </div>

                {/* project wrapper */}

                <div ref={projectRef}>
                    <div className="flex gap-4  lg:gap-8 ms-4 lg:ms-[40%] mt-6">
                        {projects.map((project) => (
                            <Link
                                key={project.id}
                                href={project.description}
                                className="relative rounded-2xl w-full min-w-[340px] lg:min-w-xl block overflow-hidden group"
                            >
                                <div className="aspect-[4/3] relative w-full h-auto overflow-hidden">  {/* Aspect ratio wrapper */}
                                    <Image
                                        src={project.image}
                                        alt={project.name}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <span className="absolute top-4 right-4 bg-black text-white uppercase leading-[1.4] font-heading px-5 py-1 rounded-full text-sm lg:text-lg ">
                                    {project.name}
                                </span>
                            </Link>

                        ))}



                    </div>
                </div>

            </div>
        </>
    )
}