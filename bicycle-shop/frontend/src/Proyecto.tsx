import { ServiceCard } from "./features/bicycles/components/ServiceCard";
import { PromoCard } from "./features/bicycles/components/PromoCard";

import imageAljibe from "./features/bicycles/images/aljibe.jpg";
import imageCaldera from "./features/bicycles/images/caldera.jpg";
import imagePinar from "./features/bicycles/images/pinar.jpg"

export function Proyecto() {
  return (
    <>
    {/* CELESTE 
      <header className="rounded-xl bg-emerald-800 p-6 text-white">
        <h3 className="text-xl font-bold">mamagerl</h3>
      </header>
    
    */}

    {/*     alberto     */}
      <header className="bg-emerald-100 rounded-xl p-3 mt-5 text-emerald-900 border-emerald-500 border-l-2">
        <h3 className="text-2xl font-black">bicicleTASS</h3>
      </header>

      <ul className="grid grid-cols-2 gap-4">
        <li>
          <article className="mt-6 max-w-sm bg-white border border-stone-200 rounded-xl shadow-lg overflow-hidden">
            <div className="p-4">
              <p className="text-sm font-semibold text-emerald-800">Urbana</p>
              <h3 className="text-xl font-bold text-gray-700 mt-1">Aljibe City</h3>
              <p className="text-sm text-gray-900 mt-2">Postura cómoda y guardabarros para tus desplazamientos diarios.</p>
              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <p className="text-base text-gray-800 ">549 €</p>
                <p className="text-emerald-800">Disponible</p>
              </div>

            </div>
            <img src={imageAljibe} alt="fotografía del modelo aljibe" className="w-full aspect-3/2 object-cover " />
          </article>
        </li>

        <li>
          <article className="mt-6 max-w-sm bg-white border border-stone-200 rounded-xl shadow-lg overflow-hidden">
            <div className="p-4">
              <p className="text-sm font-semibold text-emerald-800">Gravel</p>
              <h3 className="text-xl font-bold text-gray-700 mt-1">Caldera Gravel</h3>
              <p className="text-sm text-gray-900 mt-2">Cubiertas mixtas para alternar asfalto y pistas de tierra.</p>
              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <p className="text-base text-gray-800 ">898 €</p>
                <p className="text-emerald-800">Disponible</p>
              </div>
            </div>
          <img src={imageCaldera} alt="fotografía del modelo caldera" className="w-full aspect-3/2 object-cover " />
          </article>
        </li>

        <li>
          <article className="mt-6 max-w-sm bg-white border border-stone-200 rounded-xl shadow-lg overflow-hidden">
            <div className="p-4">
              <p className="text-sm font-semibold text-emerald-800">Montaña</p>
              <h3 className="text-xl font-bold text-gray-700 mt-1">Pinar Trail</h3>
              <p className="text-sm text-gray-900 mt-2">Suspensión delantera para rutas con terreno irregular.</p>
              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <p className="text-base text-gray-800 ">221 €</p>
                <p className="text-rose-800">Agotada</p>
              </div>
            </div>
            <img src={imagePinar} alt="fotografía del modelo pinar" className="w-full aspect-3/2 object-cover " />
          </article>
        </li>
      </ul>








      <ServiceCard />
      <PromoCard />
    </>
  );
}
