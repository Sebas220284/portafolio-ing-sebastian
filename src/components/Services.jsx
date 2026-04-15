export default function Services() {
  const items = [
    { title: "Desarrollo Frontend", desc: "Interfaces reactivas, rápidas y accesibles utilizando React y Next.js." },
    { title: "Arquitectura Backend", desc: "Sistemas escalables con Node.js, bases de datos SQL/NoSQL y APIs seguras." },
    { title: "Diseño de Producto", desc: "Prototipado de alta fidelidad enfocado en la simplicidad y la usabilidad." }
  ];

  return (
    <section className="bg-[#0a0a0a] text-white py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-600 mb-20 text-center md:text-left">Capacidades</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
          {items.map((s, i) => (
            <div key={i} className="border-t border-white/10 pt-10 group">
              <span className="text-[10px] font-mono text-gray-500 group-hover:text-white transition-colors">0{i+1}</span>
              <h4 className="text-3xl font-light mt-6 mb-8 tracking-tight">{s.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}