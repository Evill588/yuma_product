import { stores } from "@/data/constantes";
import { Container, Section } from "../ui/section";
import Image from "next/image";

const Stores = () => {
  return (
    <Section id="stores" className="py-10">
      <Container>
        <h2 className="text-3xl font-semibold text-slate-900">
          Boutiques les plus vendues
        </h2>
        <div className="mt-8 grid gap-5 xl:grid-cols-[1.2fr_1fr]">
          <div className="rounded-4xl bg-slate-900 p-10 text-white shadow-xl shadow-slate-200/20">
            <div className="relative mb-8 flex h-64 items-center justify-center rounded-4xl bg-slate-800">
              <Image
                src="/image/baner.jpg"
                fill
                alt="baner"
                className="rounded-4xl opacity-70"
              />
              <div className="absolute text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-900">
                  Yuma Mall
                </p>
                <h3 className="mt-4 text-4xl font-semibold">
                  Achetez, explorez, profitez et vivez la magie du centre
                  commercial !
                </h3>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-300">
              Découvrez des vitrines sélectionnées, des offres phares et des
              sélections premium de nos boutiques les plus vendues.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {stores.map((store) => (
              <div
                key={store.name}
                className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {store.name}
                    </p>
                    <p className="text-sm text-slate-500">{store.tagline}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <span>{store.name.charAt(0)}</span>
                  </div>
                </div>
                <div className="relative h-40 rounded-3xl border border-slate-200 bg-slate-50 text-slate-700">
                  <Image
                    src={store.image}
                    fill
                    alt="bg_mall"
                    className="rounded-3xl"
                  />
                  <div className="absolute flex flex-wrap gap-3 p-4 text-sm">
                    {store.products.map((price) => (
                      <span
                        key={price}
                        className="rounded-full bg-white px-3 py-2 shadow-sm"
                      >
                        {price}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Stores;
