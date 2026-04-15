import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-[100] mix-blend-difference text-white px-6 md:px-12 py-8 flex justify-between items-center uppercase tracking-tighter">
      <div className="flex flex-col">
        <span className="font-bold text-xl leading-none">SEBASTIÁN</span>
        <span className="text-[10px] tracking-[0.2em] opacity-70 mt-1">Software Engineer</span>
      </div>
      <div className="hidden md:flex gap-12 text-[11px] font-medium tracking-widest">
        <a href="#work" className="hover:opacity-50 transition-opacity">Proyectos</a>
        <a href="#services" className="hover:opacity-50 transition-opacity">Servicios</a>
        <a href="#journal" className="hover:opacity-50 transition-opacity">Journal</a>
        <a href="#contact" className="hover:opacity-50 transition-opacity">Contacto</a>
      </div>
      <div className="text-right font-mono text-[10px] leading-tight">
        {time} <br /> CDMX, MX
      </div>
    </nav>
  );
}