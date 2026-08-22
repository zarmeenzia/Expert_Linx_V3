import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { cream:"#FBF7F2", cream2:"#F3ECE4", ink:"#2B2622", muted:"#756B62", plum:"#6E4B57", blush:"#F6D9D0", blue:"#DCE3EF", sand:"#D9C7B8" },
    boxShadow: { soft:"0 20px 70px rgba(43,38,34,.08)", card:"0 30px 100px rgba(43,38,34,.12)" }
  }},
  plugins:[]
}; export default config;