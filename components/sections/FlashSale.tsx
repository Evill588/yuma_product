import React from "react";
import { Container, Section } from "../ui/section";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Heart } from "lucide-react";
import { flashSaleProducts } from "@/data/constantes";
import ImageCust from "../ui/image";

const FlashSale = () => {
  return (
    <Section id="flash-sale" className="py-10">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">
              Vente flash
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">
              Stock limité pour les meilleures ventes
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-full bg-slate-900 px-5 py-3 text-white shadow-sm">
            <span className="text-xs uppercase tracking-[0.35em] text-slate-300">
              Se termine dans
            </span>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span className="rounded-2xl bg-slate-800 px-3 py-2">08</span>
              <span className="rounded-2xl bg-slate-800 px-3 py-2">17</span>
              <span className="rounded-2xl bg-slate-800 px-3 py-2">56</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 xl:grid-cols-4">
          {flashSaleProducts.map((product) => (
            <Card
              key={product.title}
              className="rounded-4xl border border-slate-200 p-0 shadow-none"
            >
              <div className="relative overflow-hidden rounded-t-[1.75rem] bg-slate-100 p-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-4 text-slate-600 hover:bg-white"
                >
                  <Heart className="z-50" />
                </Button>
                <ImageCust
                  src={product.image}
                  rounded="rounded-3xl"
                  className="h-48 rounded-3xl bg-gray-500"
                />
              </div>
              <div className="space-y-3 px-5 pb-5 pt-4">
                <p className="font-semibold text-slate-900">{product.title}</p>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-slate-900">
                    {product.price}
                  </span>
                  <span className="text-sm text-slate-500 line-through">
                    {product.oldPrice}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`w-[${product.progress}%] h-full rounded-full bg-primary`}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {product.progress}/10 Vente
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default FlashSale;
