import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import AboutPage from "@/components/AboutSection";
import Services from "@/components/Services";
import Contact from "@/components/Contact-Us";

export default function Page(){


  return(

    <div>
    <Navbar/>
    <HeroSection/>
    <AboutPage/>
    <Services/>
    <Contact/>
    </div>
  )
}