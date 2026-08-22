"use client";
import {motion,useScroll,useTransform} from "framer-motion";
import {ArrowUpRight,Menu} from "lucide-react";
export default function Navbar(){
 const {scrollY}=useScroll(); const width=useTransform(scrollY,[0,80],["100%","94%"]);
 return <motion.header style={{width}} className="fixed left-1/2 top-3 z-50 -translate-x-1/2 max-w-6xl">
  <nav className="glass flex items-center justify-between rounded-full px-4 py-3 shadow-soft">
   <a href="#" className="px-2 text-lg font-black tracking-tight">Expert<span className="text-plum">Linx</span></a>
   <div className="hidden items-center gap-7 text-sm md:flex">
    {["Services","Journey","Why us","Pricing"].map((x)=><a key={x} href={"#"+x.toLowerCase().replace(" ","-")} className="transition-colors hover:text-plum">{x}</a>)}
   </div>
   <a href="#contact" className="hidden items-center gap-2 rounded-full bg-plum px-4 py-2 text-sm font-bold text-cream md:flex">Let's talk <ArrowUpRight size={15}/></a>
   <button className="rounded-full p-2 md:hidden"><Menu size={20}/></button>
  </nav>
 </motion.header>
}