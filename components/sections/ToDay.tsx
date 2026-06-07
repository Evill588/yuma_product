import React from "react";
import { Container, Section } from "../ui/section";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Heart, Star } from "lucide-react";
import { todaysProducts } from "@/data/constantes";
import ImageCust from "../ui/image";

const ToDay = () => {
  const selection = [
    "Meilleure vente",
    "Restez stylé",
    "Remise spéciale",
    "Boutique officielle",
    "Produit convoité",
  ];

  return (
    <Section id="today" className="py-10">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-semibold text-slate-900">
            Sélections du jour pour vous !
          </h2>
          <div className="flex flex-wrap gap-2">
            {selection.map((label) => (
              <Button
                key={label}
                variant="outline"
                size="sm"
                className="rounded-full px-4 text-sm"
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {todaysProducts.map((product) => (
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
                  className="h-40 rounded-3xl bg-slate-200"
                />
              </div>
              <div className="space-y-3 px-5 pb-5 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">
                    {product.title}
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    <Star className="h-3.5 w-3.5 text-yellow-500" />
                    4.9
                  </span>
                </div>
                <p className="text-sm text-slate-500">{product.subtitle}</p>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-slate-900">
                    {product.price}
                  </span>
                  {product.oldPrice ? (
                    <span className="text-sm text-slate-500 line-through">
                      {product.oldPrice}
                    </span>
                  ) : null}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ToDay;
