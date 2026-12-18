import { ServiceCard } from "./features/bicycles/components/ServiceCard";
import { PromoCard } from "./features/bicycles/components/PromoCard";
import { useState } from "react";
import { BikeCard } from "./features/bicycles/components/BikeCard";
import { getBicycles } from "./features/bicycles/services/bicycles"

import imageCaldera from "./features/bicycles/images/caldera.jpg";
import imagePinar from "./features/bicycles/images/pinar.jpg"

export function Proyecto() {
  const bicicletas = getBicycles();
  return (
    <>
      <header id="inicio" className="grid grid-cols-[1fr-auto] items-center gap-x-4 bg-emerald-100 rounded-xl p-3 mt-5 text-emerald-900 border-emerald-500 border-l-2">
        <h3 className="text-2xl font-black">bicicleTASS</h3>
        <button type="button" aria-label="Menú del escaparate" className="rounded-lg border border-white px-3 py-2 sm:hidden">
          <span aria-hidden="true">☰</span>
        </button>

        <nav aria-label="Navegación del escaparate" className="col-span-2 sm:col-span-1">
          <ul id="bicicletas" className="mt-3 flex flex-col gap-4 sm:flex-1 sm:mt-0 sm:flex-row">
            <li className="underline"><a href="#inicio"></a>Inicio</li>
            <li className="underline"><a href="#bicicletas"></a>Bicicletas</li>
          </ul>
        </nav>
      </header>

      <ul id="bicicletas" className="mt-4 gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {bicicletas.map((bicycle) => (
          <li key={bicycle.id}>
            <BikeCard bicycle={bicycle}></BikeCard>
          </li>
        ))}
      </ul>








      <ServiceCard />
      <PromoCard />
    </>
  );
}
