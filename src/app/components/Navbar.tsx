"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Navbar() {

    const navRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    gsap.registerPlugin(ScrollTrigger);
        
    useEffect(() =>{
        if (!navRef.current) return;
        gsap.set(".gsap-hidden", { visibility: "visible" });
        gsap.from(navRef.current,{
            opacity: 0,
            y: -100,
            duration: 0.6

        })
        
    },[])

    
    const handleHomeClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setMenuOpen(false);
        
        if (pathname === "/") {
            // If already on home page, refresh it
            window.location.reload();
        } else {
            // If not on home page, navigate to it
            window.location.href = "/";
        }
    };

    const handleLogoClick = (e: React.MouseEvent) => {
        e.preventDefault();
        
        if (pathname === "/") {
            // If already on home page, refresh it
            window.location.reload();
        } else {
            // If not on home page, navigate to it
            window.location.href = "/";
        }
    };

   

    

    return (
        <>
        <nav 
        ref={navRef}
        className="fixed gsap-hidden top-0 left-0 w-full mix-blend-difference z-50">
            <div className="main-container py-6 flex  justify-between items-center">
                <Link href="#"
                onClick={handleLogoClick}>
                <Image src="/logo.png" width={100} height={100} alt="" className="h-20 w-auto"/>
                </Link>
                <div
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex flex-col gap-2 cursor-pointer">
                    <span className={`inline-block w-10 lg:w-12 h-0.5 bg-white duration-300 origin-center ${
                        menuOpen ? "rotate-45 translate-y-[4px]" : ""
                    }`}></span>
                    <span className={`inline-block w-10 lg:w-12 h-0.5 bg-white duration-300 origin-center ${
                        menuOpen ? "-rotate-45 translate-y-[4px]" : ""
                    }`}></span>
                </div>
            </div>

        </nav>

        {/* full scree menu */}

      
         <div 
         onClick={() => setMenuOpen(false)}
         className={`fixed z-40 inset-0 bg-black text-white flex flex-col items-center gap-8 justify-center text-3xl transition-transform duration-500  ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}>
            <Link href="#" onClick={handleHomeClick} className="menu-link">Home</Link>
            <Link href="/projects" className="menu-link">Projects</Link>
            <Link href="/contact" className="menu-link">Contact</Link>
        </div> 
     
        </>

        

        
    )
}

