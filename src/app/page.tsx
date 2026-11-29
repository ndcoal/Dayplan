"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { ArrowRight,Calculator,CalendarDays,CheckCircle2,Clock3,Command,FileText, Moon, Search, Sparkles,Sun,ArrowLeftRight,Percent } from "lucide-react";
import { tools } from "@/lib/tools";
const icons=[Calculator,Percent,CalendarDays,CalendarDays,ArrowLeftRight,FileText,Clock3];
export default function Home(){
 const [query,setQuery]=useState(""); const [dark,setDark]=useState(false);
 useEffect(()=>{const saved=localStorage.getItem("daywise-theme");const d=saved==="dark";setDark(d);document.documentElement.classList.toggle("dark",d)},[]);
 function theme(){const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next);localStorage.setItem("daywise-theme",next?"dark":"light")}
 const filtered=tools.filter(t=>(t.title+" "+t.description+" "+t.category).toLowerCase().includes(query.toLowerCase()));
 return <main className="shell">
  <header className="flex items-center justify-between gap-4 mb-12">
   <Link href="/" className="flex items-center gap-3"><span className="w-11 h-11 rounded-2xl bg-[var(--brand)] text-white grid place-items-center font-black text-xl">D</span><span><b className="text-xl tracking-tight">DayWise</b><span className="block text-xs muted">Make every day count</span></span></Link>
   <nav className="flex items-center gap-2"><a className="btn hidden sm:inline-flex" href="#tools">Explore tools</a><button className="btn" onClick={theme} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></nav>
  </header>
  <section className="grid lg:grid-cols-[1.25fr_.75fr] gap-8 items-center mb-12">
   <div><div className="inline-flex items-center gap-2 text-sm font-semibold mb-5 rounded-full px-3 py-2" style={{background:"color-mix(in srgb,var(--accent) 13%,transparent)",color:"var(--brand)"}}><Sparkles size={15}/> A little more organised, every day</div>
    <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] max-w-2xl">Your everyday tools.<br/><span style={{color:"var(--accent)"}}>All in one place.</span></h1>
    <p className="muted text-lg leading-8 max-w-xl mt-5">Calculate, convert, plan and stay focused with simple tools that are ready whenever you need them. No account required.</p>
    <a href="#tools" className="btn btn-primary mt-7">Explore DayWise <ArrowRight size={17}/></a>
   </div>
   <div className="panel p-6 sm:p-8 relative overflow-hidden"><div className="flex items-center justify-between mb-7"><div><p className="text-sm muted">Your daily space</p><h2 className="text-2xl font-bold mt-1">A fresh start.</h2></div><span className="w-12 h-12 rounded-2xl grid place-items-center" style={{background:"color-mix(in srgb,var(--accent) 15%,transparent)",color:"var(--accent)"}}><Command/></span></div>
    <div className="space-y-3">{["Make a quick calculation","Organise today's priorities","Take a focused break"].map((s,i)=><div key={s} className="flex gap-3 items-center p-3 rounded-xl" style={{background:"var(--bg)"}}><CheckCircle2 size={19} style={{color:"var(--accent)"}}/><span className="text-sm font-medium">{s}</span></div>)}</div>
    <p className="text-xs muted mt-6">Small steps. Better days.</p>
   </div>
  </section>
  <section id="tools">
   <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5"><div><p className="text-sm font-semibold" style={{color:"var(--accent)"}}>THE TOOLBOX</p><h2 className="text-2xl font-bold mt-1">What do you need today?</h2><p className="muted mt-1">Useful tools for the little things that add up.</p></div>
    <label className="relative w-full sm:w-72"><Search className="absolute left-3 top-3 muted" size={18}/><input className="field pl-10" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tools…"/></label>
   </div>
   <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{filtered.map((tool)=>{const Icon=icons[tools.indexOf(tool)]||Calculator;return <Link key={tool.slug} href={"/tools/"+tool.slug} className="panel p-5 hover:-translate-y-1 transition-transform group"><div className="flex justify-between items-start"><span className="w-11 h-11 rounded-xl grid place-items-center" style={{background:"color-mix(in srgb,var(--accent) 13%,transparent)",color:"var(--accent)"}}><Icon size={21}/></span><ArrowRight size={18} className="muted group-hover:translate-x-1 transition-transform"/></div><p className="text-xs font-semibold mt-5" style={{color:"var(--accent)"}}>{tool.category}</p><h3 className="text-lg font-bold mt-1">{tool.title}</h3><p className="muted text-sm leading-6 mt-2">{tool.description}</p></Link>})}</div>
   {filtered.length===0&&<p className="muted py-10 text-center">No tools found. Try another search.</p>}
  </section>
  <footer className="mt-16 pt-6 border-t flex flex-col sm:flex-row gap-3 justify-between text-sm muted" style={{borderColor:"var(--line)"}}><span>© {new Date().getFullYear()} DayWise. Made for everyday life.</span><span>Simple by design · Private by default</span></footer>
 </main>
}