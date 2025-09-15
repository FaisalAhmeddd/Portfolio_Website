import About from "./about/page";
import CTA from "./components/CTA";
import "./globals.css";
import Hero from "./hero/page";
import Marquee from "./marquee/page";
import Services from "./services/page";
import Work from "./work/page";

export default function Home() {
  return (
   <div>
    
    <Hero/>
    <About/>
    <Services/>
    <Work/>
    <Marquee/>
    <CTA/>
  
    
   </div>
  )
}
