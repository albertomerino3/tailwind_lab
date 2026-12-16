export function PromoCard() {
    return(
        <article className="max-w-md mt-6 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 rounded-xl p-5">
            <header className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-emerald-950 dark:text-emerald-100">
                    Envío gratuito 24/48h
                </h3>
                <button className="rounded-full bg-emerald-800 px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-emerald-600">ACTIVO</button>
            </header>

            <p className="mt-2 text-sm text-emerald-900 dark:text-emerald-300">
                En todos los pedidos de bicicletas superiores a 500€ en península y Baleares.
            </p>

            <a href="#bicicletas" className="mt-4 inline-block text-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-white">
                Ver bicicletas disponibles →
            </a>
        </article>
    );
}