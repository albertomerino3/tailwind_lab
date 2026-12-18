import { formatPrice } from "../services/bicycles";
import type { Bicycle } from "../types/bicycle";
type BikeCardProps = {
    bicycle: Bicycle;
};
export function BikeCard({ bicycle }: BikeCardProps) {
    const estado = bicycle.available ? "Disponible" : "Agotada";
    const colorEstado = bicycle.available
        ? "text-emerald-800 dark:text-emerald-300"
        : "text-rose-800 dark:text-rose-300";
    return (
        <article className="h-full overflow-hidden rounded-xl border borderstone-200 bg-white shadow-sm dark:border-stone-700 dark:bg-stone-900">
            {bicycle.image && (
                <img src={bicycle.image} alt={bicycle.imageAlt ?? bicycle.name}
                    className="aspect-3/2 w-full object-cover" />
            )}
            <div className="p-4">
                <p className="text-sm font-semibold text-emerald-800 dark:textemerald-300">
                    {bicycle.category}
                </p>
                <h3 className="mt-1 text-xl font-bold text-stone-900 dark:textstone-100">
                    {bicycle.name}
                </h3>
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                    {bicycle.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-base font-semibold text-stone-900 dark:textstone-100">
                        {formatPrice(bicycle.price)}
                    </p>
                    <p className={`text-sm font-semibold ${colorEstado}`}>{estado}</p>
                </div>
                <button type="button" disabled={!bicycle.available}
                    className="mt-4 rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white enabled:hover:bg-emerald-900 focus-visible:outline-2 focusvisible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursornot-allowed disabled:bg-stone-200 disabled:text-stone-700 dark:bgemerald-700 dark:enabled:hover:bg-emerald-800 dark:focus-visible:outlineemerald-300 dark:disabled:bg-stone-700 dark:disabled:text-stone-200"
                >
                    {bicycle.available ? "Ver ficha" : "Agotada"}
                </button>
            </div>
        </article>
    );
}