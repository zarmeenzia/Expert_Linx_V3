"use client";
import {useEffect} from "react";
import Lenis from "lenis";
export default function SmoothScroll(){
 useEffect(()=>{const lenis=new Lenis({duration:1.15,smoothWheel:true});
 let frame=0; const raf=(t:number)=>{lenis.raf(t);frame=requestAnimationFrame(raf)}; frame=requestAnimationFrame(raf);
 return()=>{cancelAnimationFrame(frame);lenis.destroy()}},[]); return null;
}