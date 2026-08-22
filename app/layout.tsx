import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
export const metadata:Metadata={title:"ExpertLinx — Microsoft Licensing & Digital Transformation",description:"Microsoft licensing, Dynamics 365, Power Platform and Microsoft 365 solutions."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><div className="noise"/><SmoothScroll/>{children}</body></html>}