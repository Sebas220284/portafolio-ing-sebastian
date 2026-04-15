import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Globe, Terminal, X, ChevronRight } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const Navbar = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-[100] px-6 md:px-12 py-6 flex justify-between items-center bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-black flex items-center justify-center rounded-full">
          <span className="text-white font-bold text-sm">S</span>
        </div>
        <div className="flex flex-col text-black">
          <span className="font-bold text-sm tracking-tighter">SEBASTIÁN</span>
          <span className="text-[10px] text-blue-700 font-mono leading-none tracking-[0.1em]">Ingeniero de Software</span>
        </div>
      </div>
      <div className="hidden md:flex gap-10 text-[11px] font-bold tracking-[0.2em] uppercase text-gray-800">
        <a href="#work" className="hover:text-blue-700 transition">Proyectos</a>
        <a href="#cyber" className="hover:text-blue-700 transition text-red-600">Seguridad</a>
        <a href="#contact" className="hover:text-blue-700 transition">Contacto</a>
      </div>
      <div className="text-right font-mono text-[11px] leading-tight text-gray-500">
        {time} <br /> TGZ, MX
      </div>
    </nav>
  );
};

const ProjectList = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    { 
      id: "01", 
      title: "CyberGuard OS", 
      tag: "Rust / Kernel Security", 
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000", 
      size: "md:col-span-7",
      details: "Desarrollo de un micro-kernel seguro basado en Rust para sistemas embebidos. Implementación de aislamiento de memoria y protección contra desbordamiento de búfer a nivel de hardware."
    },
    { 
      id: "02", 
      title: "Neuronas IA", 
      tag: "Blockchain / Fintech", 
      img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000", 
      size: "md:col-span-5",
      details: "Ingenieria  distribuida que utiliza IA para detectar fraudes en tiempo real. Optimización de nodos para procesar +10,000 transacciones por segundo."
    },
    { 
      id: "03", 
      title: "CRM GOBERNAMENTALES", 
      tag: "  react/ GraphQL,Node.js", 
      img: "/orm.png", 
      size: "md:col-span-4",
      details: "ORM pars sistemas de gobiernos para la programacion de actividades de años mediante estrucuras solidad para la administracion de dependencias y programas activos."
    },
    { 
      id: "04", 
      title: "TuxMapas", 
      tag: "Threat React / Node.js y websockets", 
      img: "/image.png", 
      size: "md:col-span-4",
      details: "Sistema para la localizacion de rutas disponibles en la cuidad para mejorar el transporte publico, utiliza sockets para la localizacion en tiempo real y reportes reales."
    },
    { 
      id: "05", 
      title: "CloudSec Auditor", 
      tag: "AWS / Serverless", 
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000", 
      size: "md:col-span-4",
      details: "Herramienta automatizada de cumplimiento para infraestructuras en la nube. Escanea configuraciones de AWS en busca de vulnerabilidades bajo estándares ISO 27001."
    },
  ];

  return (
    <section id="work" className="py-32 px-6 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.5em] text-gray-400 mb-20 text-black">Proyectos Destacados</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {projects.map((p) => (
            <motion.div 
              key={p.id} 
              className={`group ${p.size} flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer`}
              onClick={() => setSelectedProject(p)}
            >
              <div className="aspect-[16/10] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={p.img} className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" alt={p.title} />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4 text-black">
                  <span className="text-blue-700 font-mono text-[10px] tracking-widest uppercase">{p.tag}</span>
                  <span className="text-gray-300 font-mono text-xs">{p.id}</span>
                </div>
                <h3 className="text-3xl font-light tracking-tighter text-black group-hover:italic transition-all">{p.title}</h3>
                <button className="flex items-center gap-2 text-xs text-gray-800 border-b border-gray-200 pb-1.5 w-fit mt-6 hover:border-black transition text-black">
                  Ver Detalles
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition z-10 text-black"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img src={selectedProject.img} className="w-full h-full object-cover" alt={selectedProject.title} />
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <span className="text-blue-700 font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block">{selectedProject.tag}</span>
                  <h3 className="text-4xl font-medium tracking-tighter mb-6 text-black">{selectedProject.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                    {selectedProject.details}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-black">
                      <ChevronRight size={14} className="text-blue-600" /> Tecnologías: React, Node, AWS
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-black">
                      <ChevronRight size={14} className="text-blue-600" /> Rol: Lead Software Engineer
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center pt-32 pb-20 px-6">
    <div className="max-w-7xl mx-auto text-black text-left">
      <div className="inline-block px-4 py-1.5 border border-gray-200 rounded-full mb-10 bg-gray-50">
        <span className="text-[11px] font-mono tracking-widest uppercase flex items-center gap-2.5 text-gray-700">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
          Disponible para Consultoría Internacional
        </span>
      </div>
      <h1 className="text-[11vw] md:text-[8.5vw] font-medium leading-[0.85] tracking-tighter mb-14">
        Arquitecto de <br />
        <span className="text-gray-400">Software.</span> <br />
        <span className="italic font-light">& Consultor de Seguridad.</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-gray-100 pt-12">
        <p className="md:col-span-8 text-2xl md:text-3xl font-light text-gray-700 leading-tight">
          Especializado en el desarrollo de sistemas escalables y la fortificación de infraestructura digital crítica.
        </p>
      </div>
    </div>
  </section>
);

const CyberSection = () => {
  const securityServices = [
    { title: "Penetration Testing", icon: <Terminal size={22}/>, desc: "Identificación proactiva de fallos en aplicaciones web y  creacion de apliaciones web y moviles robustas para cualquier necesidad" },
    { title: "Cloud Security", icon: <Globe size={22}/>, desc: "Hardening de infraestructura en AWS, Azure y Google Cloud (GCP)." },
    { title: "Defensa Activa", icon: <ShieldCheck size={22}/>, desc: "Monitoreo, respuesta ante incidentes (SOC) e implementación de EDR y hacking etico" },
  ];

  return (
    <section id="cyber" className="py-32 bg-[#050505] text-white -mx-6 md:-mx-12 px-6 md:px-12 rounded-[2.5rem] md:rounded-[5rem] my-24">
      <div className="max-w-7xl mx-auto text-left">
        <h2 className="text-blue-500 font-mono text-[11px] uppercase tracking-[0.4em] mb-4">Ciberseguridad y creacion de aplicaciones web y moviles</h2>
        <h3 className="text-5xl md:text-7xl font-light tracking-tighter mb-20 text-white">Protección de Activos <br/> Digitales y creacion de ellos.</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {securityServices.map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:border-blue-500/50 transition-all group">
              <div className="text-blue-500 mb-8">{s.icon}</div>
              <h4 className="text-2xl font-medium mb-5 text-white">{s.title}</h4>
              <p className="text-gray-400 text-base font-light">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const whatsappUrl = `https://wa.me/529615600952?text=Hola Sebastian, me interesa una consultoria.`;
  return (
    <section id="contact" className="py-40 px-6 border-t border-gray-100 text-black">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.5em] text-gray-300 mb-14"></h2>
        <a href={whatsappUrl} className="group relative inline-block text-black">
          <span className="text-5xl md:text-[8vw] font-medium tracking-tighter transition-all hover:text-blue-700 leading-none">
            hello@sebastian.dev
          </span>
          <div className="h-1.5 bg-black w-0 group-hover:w-full transition-all duration-700 mx-auto mt-2"></div>
        </a>
        <div className="mt-24 flex gap-10 font-mono text-[11px] uppercase tracking-[0.3em] text-gray-600">
          <a href="https://mx.linkedin.com/in/sebastian-vazquez-204a53267" className="flex items-center gap-2 hover:text-black transition-colors"><LinkedinIcon /> LinkedIn</a>
          <a href="https://github.com/Sebas220284" className="flex items-center gap-2 hover:text-black transition-colors"><GithubIcon /> GitHub</a>
<a href="/SebastianVazquez_CV.pdf" download="CV_Sebastian_Ingeniero" className="...">
  Currículum
</a>       </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="bg-white text-black min-h-screen selection:bg-blue-600 selection:text-white overflow-x-hidden font-sans antialiased">
      <Navbar />
      <main className="max-w-[1500px] mx-auto">
        <Hero />
        <ProjectList />
        <CyberSection />
        <Contact />
      </main>
      <footer className="py-14 border-t border-gray-100 flex justify-between px-12 text-[10px] font-mono text-gray-400 uppercase tracking-[0.3em] bg-gray-50/50">
        <span>Conexión Encriptada 256-bit AES</span>
        <span>© 2026 Sebastián</span>
      </footer>
    </div>
  );
}