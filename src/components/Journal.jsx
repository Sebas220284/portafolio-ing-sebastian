export default function Journal() {
  const posts = [
    { date: "Marzo 2026", title: "La muerte del diseño artificial", cat: "Opinión" },
    { date: "Enero 2026", title: "Optimización de Sockets en tiempo real", cat: "Tech" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300 mb-20">Journal / Pensamientos</h2>
      <div className="divide-y divide-gray-100 border-t border-gray-100">
        {posts.map((post, i) => (
          <div key={i} className="py-12 flex flex-col md:flex-row md:justify-between md:items-center group cursor-pointer">
            <div className="flex flex-col md:flex-row md:gap-20 md:items-center gap-4">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{post.date}</span>
              <h4 className="text-3xl md:text-4xl font-light group-hover:italic group-hover:translate-x-4 transition-all duration-500 tracking-tighter">
                {post.title}
              </h4>
            </div>
            <span className="text-[9px] uppercase tracking-[0.2em] px-4 py-2 border border-gray-100 rounded-full mt-6 md:mt-0 w-fit">
              {post.cat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}