// Dentro de ProjectList.jsx, cambia el return por este:
return (
  <section id="work" className="py-20">
    <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400 mb-20">Proyectos</h2>
    <div className="flex flex-col gap-40 md:gap-60">
      {PROJECTS.map((p) => (
        <div key={p.id} className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start group">
          <div className="md:col-span-4">
            <span className="text-xs font-mono text-gray-300 mb-4 block">{p.id}</span>
            <h3 className="text-4xl md:text-5xl font-normal tracking-tighter mb-4 group-hover:italic transition-all uppercase underline decoration-1 underline-offset-8">
              {p.title}
            </h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest">{p.tag}</p>
          </div>
          <div className="md:col-span-8 overflow-hidden bg-gray-50 aspect-video">
            <img 
              src={p.img} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
            />
          </div>
        </div>
      ))}
    </div>
  </section>
);