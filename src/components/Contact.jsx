import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  // CONFIGURACIÓN DE TU WHATSAPP
  const phone = "521234567890"; // Reemplaza con tu número (Código de país + número sin espacios)
  const message = "Hola! Vi tu portafolio y me gustaría platicar contigo sobre un proyecto.";
  
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="px-6 py-32 max-w-7xl mx-auto border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300 mb-8">
            Contacto
          </h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-light tracking-tighter leading-none mb-10"
          >
            ¿Listo para empezar <br /> <span className="italic">algo nuevo?</span>
          </motion.h3>
          <p className="text-gray-500 text-lg max-w-md mb-12 font-light">
            Estoy disponible para proyectos freelance y colaboraciones a tiempo completo. 
            Hablemos sobre cómo puedo ayudarte a construir tu próxima idea.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* BOTÓN PRINCIPAL WHATSAPP */}
          <motion.a 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-black text-white p-8 rounded-2xl group transition-all hover:bg-green-600"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-full group-hover:bg-white/20">
                <MessageCircle size={32} />
              </div>
              <div>
                <p className="text-xs opacity-60 uppercase tracking-widest font-bold">Enviar mensaje</p>
                <p className="text-2xl font-medium">WhatsApp</p>
              </div>
            </div>
            <ArrowRight size={28} className="-rotate-45 group-hover:rotate-0 transition-transform" />
          </motion.a>

          {/* OPCIÓN SECUNDARIA EMAIL */}
          <a 
            href="mailto:tuemail@ejemplo.com" 
            className="flex items-center justify-between border border-gray-200 p-8 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-3 rounded-full">
                <span className="text-xl">✉️</span>
              </div>
              <div>
                <p className="text-xs opacity-60 uppercase tracking-widest font-bold">O por correo</p>
                <p className="text-2xl font-medium text-gray-700">tuemail@ejemplo.com</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}