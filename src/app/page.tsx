export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-stone-100 via-amber-50 to-stone-100">
      <header className="px-6 md:px-12 pt-8 md:pt-10">
        <div className="flex items-center gap-2 text-stone-800">
          <span className="text-2xl md:text-3xl" aria-hidden="true">
            ☕
          </span>
          <span className="text-lg md:text-xl font-semibold tracking-tight">
            Café Tierra
          </span>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-4xl w-full">
          <p className="inline-block text-xs md:text-sm font-medium uppercase tracking-widest text-amber-900/80 bg-amber-100/70 border border-amber-200 rounded-full px-3 py-1 mb-6">
            Suscripción mensual para oficinas
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-stone-900 leading-tight">
            Café orgánico premium para tu oficina,
            <span className="text-amber-800"> entregado cada mes.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-stone-600 max-w-2xl leading-relaxed">
            Granos 100% mexicanos, tostados de forma artesanal y enviados
            fresquecitos cada mes directo a tu empresa. Sin contratos forzosos,
            sin compromisos raros: solo café bueno que sí se nota en la junta
            de la mañana.
          </p>

          <ul className="mt-8 grid gap-3 md:grid-cols-3 text-stone-700">
            <li className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-2xl border border-stone-200/70 px-4 py-3">
              <span className="text-amber-800 text-xl leading-none" aria-hidden="true">
                ●
              </span>
              <span className="text-sm md:text-base">
                <strong className="text-stone-900">100% orgánico mexicano</strong>{" "}
                — de fincas pequeñas en Chiapas, Veracruz y Oaxaca.
              </span>
            </li>
            <li className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-2xl border border-stone-200/70 px-4 py-3">
              <span className="text-amber-800 text-xl leading-none" aria-hidden="true">
                ●
              </span>
              <span className="text-sm md:text-base">
                <strong className="text-stone-900">Entrega mensual</strong> sin
                contratos forzosos. Pausas o cancelas cuando quieras.
              </span>
            </li>
            <li className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-2xl border border-stone-200/70 px-4 py-3">
              <span className="text-amber-800 text-xl leading-none" aria-hidden="true">
                ●
              </span>
              <span className="text-sm md:text-base">
                <strong className="text-stone-900">Asesoría para tu equipo</strong>{" "}
                — te ayudamos a elegir tueste, molienda y método.
              </span>
            </li>
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            {/* TODO: reemplazar con URL real de Calendly */}
            <a
              href="https://calendly.com/cafe-tierra/cata"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-amber-800 text-white font-semibold text-base md:text-lg shadow-lg shadow-amber-900/20 transition hover:bg-amber-700 hover:scale-105 hover:shadow-amber-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50"
            >
              Agenda una cata gratis
            </a>
            <p className="text-stone-600 text-sm md:text-base">
              o escríbenos a{" "}
              <a
                href="mailto:hola@cafetierra.mx"
                className="text-amber-900 font-medium underline decoration-amber-700/40 underline-offset-4 hover:decoration-amber-700 transition"
              >
                hola@cafetierra.mx
              </a>
            </p>
          </div>

          <p className="mt-16 text-sm text-stone-500">
            Hecho con cariño en México 🇲🇽
          </p>
        </div>
      </section>
    </main>
  );
}
