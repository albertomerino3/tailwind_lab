export function ServiceCard() {
  return (
    <article
      className="mt-6 flex flex-col gap-4 rounded-xl border
         border-stone-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-stone-700 dark:bg-stone-900"
    >
        {/* bloque izquierdo */}
      <div>
        <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
          Taller BikeStore
        </p>
        <h3 className="mt-1 text-xl font-bold text-stone-900 dark:text-stone-100">
          Revisión completa de primavera
        </h3>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
          Ajuste de frenos, transmisión y centrado de ruedas en 24h.
        </p>
      </div>

        {/* bloque derecho -- precio + boton */}
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <p className="text-lg font-bold text-stone-900 dark:text-stone-100">
          39 €
        </p>
        <button
          type="button"
          className="rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800 dark:focus-visible:outline-emerald-300"
        >
          Pedir cita
        </button>
      </div>
    </article>
  );
}
